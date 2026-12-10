import { type KeyboardEvent, type MouseEvent, useState } from 'react';
import {
	ContextMenu,
	ListView,
	type ListViewMode,
	MenuItem,
	MenuSeparator,
	MessageBox,
	StatusBar,
	StatusBarField,
	styled,
} from 'retro-react';
import {
	ancestorsOf,
	childrenOf,
	type FsNode,
	type FsResult,
	getFolder,
	getNode,
	pathOf,
	ROOT_ID,
	sizeOf,
	uniqueName,
} from '../../fs/fileSystem';
import { useFileSystem } from '../../fs/FileSystemContext';
import { formatModified, formatSize, typeOf } from '../../fs/format';
import { DocumentIcon, FolderIcon } from '../../icons';
import { AboutDialog } from '../../shell/AboutDialog';
import { type AppProps, AppWindow } from '../../wm/AppWindow';
import { useWindowManager } from '../../wm/WindowManagerContext';
import { manifest } from '../manifest';
import type { FilesCommands } from './commands';
import { FilesMenubar } from './FilesMenubar';
import { FilesToolbar } from './FilesToolbar';
import { FolderTree } from './FolderTree';
import { PropertiesDialog } from './PropertiesDialog';
import { RenameDialog } from './RenameDialog';
import { type Sort, sortEntries, type SortKey } from './sortEntries';

type Dialog =
	| { type: 'rename' | 'remove' | 'properties'; id: string }
	| { type: 'error'; text: string }
	| { type: 'about' };

const Panes = styled.div`
	display: flex;
	flex: 1;
	min-height: 0;
	container-type: inline-size;
`;

const columns = [
	{ key: 'name', label: 'Name' },
	{ key: 'size', label: 'Size', width: 70 },
	{ key: 'type', label: 'Type', width: 100 },
	{ key: 'modified', label: 'Modified', width: 120 },
];

const fill = { display: 'flex', flex: 1, minWidth: 0 } as const;

export const Files = ({ win }: AppProps) => {
	const { fs, createFolder, createFile, remove } = useFileSystem();
	const { activeId, open, dispatch } = useWindowManager();

	// The folder may have been deleted from another window.
	const folderId = getFolder(fs, win.target)?.id ?? ROOT_ID;
	const [view, setView] = useState<ListViewMode>('details');
	const [sort, setSort] = useState<Sort>({
		key: 'name',
		direction: 'ascending',
	});
	const [selectedId, setSelectedId] = useState<string | null>(null);
	const [dialog, setDialog] = useState<Dialog | null>(null);
	const [expanded, setExpanded] = useState<ReadonlySet<string>>(
		() => new Set([ROOT_ID, ...ancestorsOf(fs, folderId)]),
	);

	const entries = sortEntries(fs, childrenOf(fs, folderId), sort);
	const selected = entries.find((entry) => entry.id === selectedId);
	const parentId = getNode(fs, folderId)?.parentId;
	const dialogNode =
		dialog && 'id' in dialog ? getNode(fs, dialog.id) : undefined;

	const navigate = (id: string) => {
		dispatch({ type: 'retarget', id: win.id, target: id });
		setSelectedId(null);
		// Keeps the folder visible in the tree.
		setExpanded((current) => new Set([...current, ...ancestorsOf(fs, id)]));
	};

	const openNode = (node: FsNode) =>
		node.kind === 'folder' ? navigate(node.id) : open('notes', node.id);

	/** Selects a new item and asks for its name, as Explorer did. */
	const created = (result: FsResult) => {
		if (result.ok) {
			setSelectedId(result.id);
			setDialog({ type: 'rename', id: result.id });
		} else {
			setDialog({ type: 'error', text: result.error });
		}
	};

	const commands: FilesCommands = {
		up: parentId ? () => navigate(parentId) : undefined,
		newFolder: () =>
			created(createFolder(folderId, uniqueName(fs, folderId, 'New Folder'))),
		newDocument: () =>
			created(
				createFile(
					folderId,
					uniqueName(fs, folderId, 'New Text Document.txt'),
					'',
				),
			),
		open: selected && (() => openNode(selected)),
		rename: selected && (() => setDialog({ type: 'rename', id: selected.id })),
		remove: selected && (() => setDialog({ type: 'remove', id: selected.id })),
		properties: () =>
			setDialog({ type: 'properties', id: selected?.id ?? folderId }),
		setView,
		close: () => dispatch({ type: 'close', id: win.id }),
		about: () => setDialog({ type: 'about' }),
	};

	const handleListKeyDown = (event: KeyboardEvent) => {
		const command = {
			Delete: commands.remove,
			F2: commands.rename,
			Backspace: commands.up,
		}[event.key];
		if (!command) return;
		event.preventDefault();
		command();
	};

	// ListView selects on left click only. A right click selects the item
	// under the pointer first, so the menu is about that item.
	const handleContextMenu = (event: MouseEvent<HTMLDivElement>) => {
		const item = (event.target as HTMLElement).closest('.listview-item');
		if (!item) {
			if (event.currentTarget.contains(event.target as Node)) {
				setSelectedId(null);
			}
			return;
		}
		const items = event.currentTarget.querySelectorAll('.listview-item');
		setSelectedId(entries[Array.from(items).indexOf(item)]?.id ?? null);
	};

	const handleSort = (key: string) =>
		setSort((current) => ({
			key: key as SortKey,
			direction:
				current.key === key && current.direction === 'ascending'
					? 'descending'
					: 'ascending',
		}));

	const closeDialog = () => setDialog(null);
	const iconSize = view === 'icons' ? 32 : 16;

	return (
		<AppWindow win={win}>
			<FilesMenubar
				commands={commands}
				view={view}
				active={activeId === win.id}
			/>
			<FilesToolbar commands={commands} view={view} />
			<Panes>
				<FolderTree
					currentId={folderId}
					expanded={expanded}
					onSelect={navigate}
					onToggle={(id, isOpen) =>
						setExpanded((current) => {
							const next = new Set(current);
							if (isOpen) next.add(id);
							else next.delete(id);
							return next;
						})
					}
				/>
				<ContextMenu
					menuLabel={selected ? selected.name : 'Folder'}
					onContextMenu={handleContextMenu}
					sx={fill}
					menu={
						selected ? (
							<>
								<MenuItem onClick={commands.open}>Open</MenuItem>
								<MenuSeparator />
								<MenuItem onClick={commands.rename}>Rename</MenuItem>
								<MenuItem onClick={commands.remove}>Delete</MenuItem>
								<MenuSeparator />
								<MenuItem onClick={commands.properties}>Properties</MenuItem>
							</>
						) : (
							<>
								<MenuItem onClick={commands.newFolder}>New Folder</MenuItem>
								<MenuItem onClick={commands.newDocument}>
									New Text Document
								</MenuItem>
								<MenuSeparator />
								<MenuItem onClick={commands.properties}>Properties</MenuItem>
							</>
						)
					}
				>
					<ListView
						data-autofocus
						aria-label={`Contents of ${pathOf(fs, folderId)}`}
						view={view}
						columns={columns}
						sortKey={sort.key}
						sortDirection={sort.direction}
						onSort={handleSort}
						items={entries.map((entry) => ({
							id: entry.id,
							label: entry.name,
							icon:
								entry.kind === 'folder' ? (
									<FolderIcon size={iconSize} />
								) : (
									<DocumentIcon size={iconSize} />
								),
							values: {
								size:
									entry.kind === 'file' ? formatSize(sizeOf(fs, entry.id)) : '',
								type: typeOf(entry),
								modified: formatModified(entry.modified),
							},
						}))}
						selectedIds={selected ? [selected.id] : []}
						onSelectionChange={(ids) => setSelectedId(ids[0] ?? null)}
						onOpen={(item) => {
							const node = getNode(fs, item.id);
							if (node) openNode(node);
						}}
						onKeyDown={handleListKeyDown}
						sx={fill}
					/>
				</ContextMenu>
			</Panes>
			<StatusBar sizeGrip>
				<StatusBarField grow>
					{selected ? selected.name : `${entries.length} object(s)`}
				</StatusBarField>
				<StatusBarField sx={{ width: 90 }}>
					{formatSize(sizeOf(fs, selected?.id ?? folderId))}
				</StatusBarField>
			</StatusBar>

			{dialog?.type === 'rename' && dialogNode && (
				<RenameDialog node={dialogNode} onClose={closeDialog} />
			)}
			{dialog?.type === 'properties' && dialogNode && (
				<PropertiesDialog node={dialogNode} onClose={closeDialog} />
			)}
			<MessageBox
				open={dialog?.type === 'remove' && dialogNode !== undefined}
				title="Confirm Delete"
				icon="question"
				buttons="yesNo"
				onAction={(answer) => {
					if (answer === 'yes' && dialogNode) remove(dialogNode.id);
				}}
				onClose={closeDialog}
			>
				{dialogNode?.kind === 'folder'
					? `Are you sure you want to delete the folder '${dialogNode.name}' and everything in it?`
					: `Are you sure you want to delete '${dialogNode?.name}'?`}{' '}
				There is no recycle bin.
			</MessageBox>
			<MessageBox
				open={dialog?.type === 'error'}
				title={manifest.files.name}
				icon="error"
				onClose={closeDialog}
			>
				{dialog?.type === 'error' && dialog.text}
			</MessageBox>
			<AboutDialog
				open={dialog?.type === 'about'}
				onClose={closeDialog}
				name={manifest.files.name}
				icon={manifest.files.icon}
			/>
		</AppWindow>
	);
};
