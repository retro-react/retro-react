import { type FormEvent, useState } from 'react';
import {
	Button,
	Input,
	ListView,
	MessageBox,
	Modal,
	styled,
} from 'retro-react';
import {
	childrenOf,
	type FileNode,
	getFolder,
	pathOf,
	ROOT_ID,
	validateName,
} from '../../fs/fileSystem';
import { useFileSystem } from '../../fs/FileSystemContext';
import { DocumentIcon, FolderIcon } from '../../icons';
import { useFocusOnOpen } from '../../shell/useFocusOnOpen';

const Form = styled.form`
	display: grid;
	gap: 8px;
	width: 380px;
	max-width: 100%;
`;

const Location = styled.div`
	display: flex;
	align-items: center;
	gap: 6px;

	span {
		flex: 1;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
`;

const Footer = styled.div`
	display: flex;
	justify-content: flex-end;
	gap: 6px;
`;

export interface FileChoice {
	folderId: string;
	name: string;
	/** The file with that name. Always set when opening. */
	file?: FileNode;
}

interface FileDialogProps {
	mode: 'open' | 'save';
	/** The folder shown first. */
	folderId?: string;
	/** The name filled in first. */
	name?: string;
	onChoose: (choice: FileChoice) => void;
	onClose: () => void;
}

type Message =
	{ type: 'error'; text: string } | { type: 'replace'; file: FileNode };

const sameName = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

/** The Open and Save As dialog: a folder browser with a file name field. */
export const FileDialog = ({
	mode,
	folderId: initialFolderId = ROOT_ID,
	name: initialName = '',
	onChoose,
	onClose,
}: FileDialogProps) => {
	const { fs } = useFileSystem();
	const [folderId, setFolderId] = useState(initialFolderId);
	const [name, setName] = useState(initialName);
	const [selectedIds, setSelectedIds] = useState<string[]>([]);
	const [message, setMessage] = useState<Message | null>(null);
	const nameRef = useFocusOnOpen<HTMLInputElement>();

	const folder = getFolder(fs, folderId) ?? getFolder(fs, ROOT_ID);
	if (!folder) return null;

	const entries = childrenOf(fs, folder.id);
	const isSave = mode === 'save';
	const action = isSave ? 'Save' : 'Open';

	const enter = (id: string) => {
		setFolderId(id);
		setSelectedIds([]);
	};

	const choose = (typed: string) => {
		const match = entries.find((entry) => sameName(entry.name, typed));
		if (match?.kind === 'folder') {
			enter(match.id);
			return;
		}
		if (match) {
			if (isSave) setMessage({ type: 'replace', file: match });
			else onChoose({ folderId: folder.id, name: match.name, file: match });
			return;
		}
		if (!isSave) {
			setMessage({ type: 'error', text: `Cannot find '${typed}'.` });
			return;
		}
		const error = validateName(fs, folder.id, typed);
		if (error) setMessage({ type: 'error', text: error });
		else onChoose({ folderId: folder.id, name: typed });
	};

	const submit = (event: FormEvent) => {
		event.preventDefault();
		const typed = name.trim();
		if (typed === '') return;
		// A new document without an extension is saved as a text file.
		choose(isSave && !typed.includes('.') ? `${typed}.txt` : typed);
	};

	return (
		<Modal open onClose={onClose} title={isSave ? 'Save As' : 'Open'}>
			<Form onSubmit={submit}>
				<Location>
					<span>
						{isSave ? 'Save in' : 'Look in'}: {pathOf(fs, folder.id)}
					</span>
					<Button
						type="button"
						size="small"
						disabled={folder.parentId === null}
						onClick={() => folder.parentId && enter(folder.parentId)}
					>
						Up
					</Button>
				</Location>
				<ListView
					aria-label={`Contents of ${folder.name}`}
					view="list"
					sx={{ height: 150 }}
					items={entries.map((entry) => ({
						id: entry.id,
						label: entry.name,
						icon:
							entry.kind === 'folder' ? (
								<FolderIcon size={16} />
							) : (
								<DocumentIcon size={16} />
							),
					}))}
					selectedIds={selectedIds}
					onSelectionChange={(ids) => {
						setSelectedIds(ids);
						const selected = entries.find((entry) => entry.id === ids[0]);
						if (selected?.kind === 'file') setName(selected.name);
					}}
					onOpen={(item) => {
						const entry = entries.find(({ id }) => id === item.id);
						if (entry) choose(entry.name);
					}}
				/>
				<Input
					ref={nameRef}
					label="File name:"
					value={name}
					onChange={(event) => setName(event.target.value)}
				/>
				<Footer>
					<Button type="submit">{action}</Button>
					<Button type="button" onClick={onClose}>
						Cancel
					</Button>
				</Footer>
			</Form>

			<MessageBox
				open={message?.type === 'error'}
				title={action}
				icon="error"
				onClose={() => setMessage(null)}
			>
				{message?.type === 'error' && message.text}
			</MessageBox>
			<MessageBox
				open={message?.type === 'replace'}
				title="Save As"
				icon="warning"
				buttons="yesNo"
				defaultButton="no"
				onAction={(answer) => {
					if (answer === 'yes' && message?.type === 'replace') {
						const { file } = message;
						onChoose({ folderId: folder.id, name: file.name, file });
					}
				}}
				onClose={() => setMessage(null)}
			>
				{message?.type === 'replace' &&
					`${message.file.name} already exists. Do you want to replace it?`}
			</MessageBox>
		</Modal>
	);
};
