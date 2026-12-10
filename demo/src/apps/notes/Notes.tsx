import { type KeyboardEvent, useRef, useState } from 'react';
import { MessageBox, StatusBar, StatusBarField, TextArea } from 'retro-react';
import { getFile, pathOf } from '../../fs/fileSystem';
import { useFileSystem } from '../../fs/FileSystemContext';
import { AboutDialog } from '../../shell/AboutDialog';
import { type AppProps, AppWindow } from '../../wm/AppWindow';
import { useWindowManager } from '../../wm/WindowManagerContext';
import { manifest } from '../manifest';
import { type FileChoice, FileDialog } from './FileDialog';
import { type NotesCommands, NotesMenubar } from './NotesMenubar';

/** What to do once unsaved changes have been saved or thrown away. */
type Next = 'close' | 'new' | 'open';

type Dialog =
	| { type: 'confirm'; next: Next }
	| { type: 'open' }
	| { type: 'saveAs'; next?: Next }
	| { type: 'error'; text: string }
	| { type: 'about' };

const fillWindow = {
	display: 'flex',
	flex: 1,
	minHeight: 0,
	'.textarea-input': { flex: 1, minWidth: 0 },
} as const;

export const Notes = ({ win }: AppProps) => {
	const { fs, write, createFile } = useFileSystem();
	const { activeId, dispatch } = useWindowManager();
	const file = getFile(fs, win.target);
	const [text, setText] = useState(file?.content ?? '');
	const [wrap, setWrap] = useState(true);
	const [dialog, setDialog] = useState<Dialog | null>(null);
	const editor = useRef<HTMLTextAreaElement>(null);

	const changed = text !== (file?.content ?? '');
	const documentName = file?.name ?? 'Untitled';

	const proceed = (next: Next | undefined) => {
		setDialog(next === 'open' ? { type: 'open' } : null);
		if (next === 'close') dispatch({ type: 'close', id: win.id });
		if (next === 'new') {
			dispatch({ type: 'retarget', id: win.id });
			setText('');
		}
	};

	/** Asks about unsaved changes first, then carries on. */
	const guard = (next: Next) =>
		changed ? setDialog({ type: 'confirm', next }) : proceed(next);

	const save = (next?: Next) => {
		if (!file) {
			setDialog({ type: 'saveAs', next });
			return;
		}
		write(file.id, text);
		proceed(next);
	};

	const saveAs = (
		{ folderId, name, file: existing }: FileChoice,
		next?: Next,
	) => {
		if (existing) {
			write(existing.id, text);
			dispatch({ type: 'retarget', id: win.id, target: existing.id });
		} else {
			const result = createFile(folderId, name, text);
			if (!result.ok) {
				setDialog({ type: 'error', text: result.error });
				return;
			}
			dispatch({ type: 'retarget', id: win.id, target: result.id });
		}
		proceed(next);
	};

	const openFile = ({ file: chosen }: FileChoice) => {
		if (!chosen) return;
		dispatch({ type: 'retarget', id: win.id, target: chosen.id });
		setText(chosen.content);
		setDialog(null);
	};

	/** Replaces the selected text and keeps the caret after the new text. */
	const replaceSelection = (replacement: string) => {
		const field = editor.current;
		if (!field) return;
		field.setRangeText(
			replacement,
			field.selectionStart,
			field.selectionEnd,
			'end',
		);
		setText(field.value);
	};

	const copy = () => {
		const field = editor.current;
		if (!field) return;
		const selection = field.value.slice(
			field.selectionStart,
			field.selectionEnd,
		);
		// Fails without clipboard permission. Ctrl+C still works then.
		void navigator.clipboard?.writeText(selection).catch(() => undefined);
	};

	// The menu bar takes focus back when an item is picked. Edit commands
	// hand it to the text afterwards so typing can carry on.
	const edit = (command: () => void) => () => {
		command();
		setTimeout(() => editor.current?.focus(), 0);
	};

	const commands: NotesCommands = {
		newDocument: () => guard('new'),
		open: () => guard('open'),
		save: () => save(),
		saveAs: () => setDialog({ type: 'saveAs' }),
		exit: () => guard('close'),
		cut: edit(() => {
			copy();
			replaceSelection('');
		}),
		copy: edit(copy),
		deleteSelection: edit(() => replaceSelection('')),
		selectAll: edit(() => editor.current?.select()),
		insertDateTime: edit(() =>
			replaceSelection(
				new Date().toLocaleString([], {
					dateStyle: 'short',
					timeStyle: 'short',
				}),
			),
		),
		toggleWrap: () => setWrap((current) => !current),
		about: () => setDialog({ type: 'about' }),
	};

	const handleKeyDown = (event: KeyboardEvent) => {
		if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
			event.preventDefault();
			save();
		}
	};

	const closeDialog = () => setDialog(null);

	return (
		<AppWindow
			win={win}
			onClose={() => guard('close')}
			onKeyDown={handleKeyDown}
		>
			<NotesMenubar
				commands={commands}
				wrap={wrap}
				active={activeId === win.id}
			/>
			<TextArea
				ref={editor}
				data-autofocus
				aria-label="Document text"
				resize="none"
				spellCheck={false}
				wrap={wrap ? 'soft' : 'off'}
				value={text}
				onChange={(event) => setText(event.target.value)}
				sx={fillWindow}
			/>
			<StatusBar sizeGrip>
				<StatusBarField grow>
					{file ? pathOf(fs, file.id) : 'Not saved yet'}
				</StatusBarField>
				<StatusBarField sx={{ width: 70 }}>
					{changed ? 'Modified' : ''}
				</StatusBarField>
				<StatusBarField sx={{ width: 100 }}>
					{text.length} characters
				</StatusBarField>
			</StatusBar>

			<MessageBox
				open={dialog?.type === 'confirm'}
				title={manifest.notes.name}
				icon="warning"
				buttons="yesNoCancel"
				onAction={(answer) => {
					if (dialog?.type !== 'confirm') return;
					if (answer === 'yes') save(dialog.next);
					if (answer === 'no') proceed(dialog.next);
				}}
				onClose={() =>
					// Yes and No have already moved on to the next dialog.
					setDialog((current) => (current?.type === 'confirm' ? null : current))
				}
			>
				The text in {documentName} has changed. Do you want to save the changes?
			</MessageBox>
			{(dialog?.type === 'open' || dialog?.type === 'saveAs') && (
				<FileDialog
					mode={dialog.type === 'open' ? 'open' : 'save'}
					folderId={file?.parentId ?? undefined}
					name={dialog.type === 'saveAs' ? documentName : ''}
					onChoose={(choice) =>
						dialog.type === 'open'
							? openFile(choice)
							: saveAs(choice, dialog.next)
					}
					onClose={closeDialog}
				/>
			)}
			<MessageBox
				open={dialog?.type === 'error'}
				title={manifest.notes.name}
				icon="error"
				onClose={closeDialog}
			>
				{dialog?.type === 'error' && dialog.text}
			</MessageBox>
			<AboutDialog
				open={dialog?.type === 'about'}
				onClose={closeDialog}
				name={manifest.notes.name}
				icon={manifest.notes.icon}
			/>
		</AppWindow>
	);
};
