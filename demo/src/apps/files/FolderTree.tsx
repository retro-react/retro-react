import { Tree, type TreeNodeData } from 'retro-react';
import {
	childrenOf,
	type FolderNode,
	getFolder,
	pathOf,
	ROOT_ID,
} from '../../fs/fileSystem';
import { useFileSystem } from '../../fs/FileSystemContext';

const CLOSED_FOLDER = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' shape-rendering='crispEdges'%3E%3Cpath d='M1.5 3.5h4l1 1h7v8h-12z' fill='%23ffff80' stroke='%23000'/%3E%3Cpath d='M2.5 11.5v-6h10' fill='none' stroke='%23fff'/%3E%3Cpath d='M3 11.5h9.5v-6' fill='none' stroke='%23808000'/%3E%3C/svg%3E")`;

const treeStyle = {
	flexShrink: 0,
	width: 170,
	overflow: 'auto',
	// Too little room for two panes: the list is the one to keep.
	'@container (max-width: 480px)': { display: 'none' },
	// Tree draws a node without children as a document. Every node here is a
	// folder, so those get the closed folder picture instead.
	'.tree-node:not([aria-expanded]) > .tree-node-label': {
		svg: { visibility: 'hidden' },
		'> span:nth-of-type(2)': {
			background: `${CLOSED_FOLDER} no-repeat center`,
		},
	},
} as const;

interface FolderTreeProps {
	/** The folder shown in the list. */
	currentId: string;
	/** Ids of the expanded folders. */
	expanded: ReadonlySet<string>;
	onSelect: (folderId: string) => void;
	onToggle: (folderId: string, expanded: boolean) => void;
}

/** The folders of the file system as a tree, without the files. */
export const FolderTree = ({
	currentId,
	expanded,
	onSelect,
	onToggle,
}: FolderTreeProps) => {
	const { fs } = useFileSystem();
	const root = getFolder(fs, ROOT_ID);
	if (!root) return null;

	// Tree tells nodes apart by label. Two folders with the same name in
	// different places get zero-width spaces appended until they differ.
	const idByLabel = new Map<string, string>();
	const labelById = new Map<string, string>();

	const toNode = (folder: FolderNode): TreeNodeData => {
		let label = folder.parentId === null ? pathOf(fs, folder.id) : folder.name;
		while (idByLabel.has(label)) label += '\u200B';
		idByLabel.set(label, folder.id);
		labelById.set(folder.id, label);

		return {
			label,
			children: childrenOf(fs, folder.id)
				.filter((child) => child.kind === 'folder')
				.map(toNode),
		};
	};
	const data = [toNode(root)];

	const withId = (label: string, then: (id: string) => void) => {
		const id = idByLabel.get(label);
		if (id) then(id);
	};

	return (
		<Tree
			aria-label="Folders"
			data={data}
			selectedNode={labelById.get(currentId)}
			expandedNodes={[...expanded].flatMap((id) => labelById.get(id) ?? [])}
			onNodeSelect={(label) => withId(label, onSelect)}
			onNodeToggle={(label, open) => withId(label, (id) => onToggle(id, open))}
			sx={treeStyle}
		/>
	);
};
