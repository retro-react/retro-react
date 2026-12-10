// An in-memory file system kept as a flat map of nodes. Every function here
// is pure: it takes a file system and returns a new one.

export const ROOT_ID = 'root';
const ROOT_NAME = 'C:';
const SEPARATOR = '\\';
const FORBIDDEN = /[\\/:*?"<>|]/;

interface NodeBase {
	id: string;
	name: string;
	/** `null` for the root folder only. */
	parentId: string | null;
	/** Milliseconds since the epoch. */
	modified: number;
}

export interface FolderNode extends NodeBase {
	kind: 'folder';
}

export interface FileNode extends NodeBase {
	kind: 'file';
	content: string;
}

export type FsNode = FolderNode | FileNode;

export interface FileSystem {
	nodes: Record<string, FsNode>;
	nextId: number;
}

export type FsResult =
	{ ok: true; fs: FileSystem; id: string } | { ok: false; error: string };

export const emptyFileSystem = (now: number): FileSystem => ({
	nodes: {
		[ROOT_ID]: {
			id: ROOT_ID,
			kind: 'folder',
			name: ROOT_NAME,
			parentId: null,
			modified: now,
		},
	},
	nextId: 1,
});

export const getNode = (fs: FileSystem, id: string): FsNode | undefined =>
	fs.nodes[id];

export const getFile = (
	fs: FileSystem,
	id: string | undefined,
): FileNode | undefined => {
	const node = id === undefined ? undefined : fs.nodes[id];
	return node?.kind === 'file' ? node : undefined;
};

export const getFolder = (
	fs: FileSystem,
	id: string | undefined,
): FolderNode | undefined => {
	const node = id === undefined ? undefined : fs.nodes[id];
	return node?.kind === 'folder' ? node : undefined;
};

const byKindThenName = (a: FsNode, b: FsNode) =>
	a.kind === b.kind
		? a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })
		: a.kind === 'folder'
			? -1
			: 1;

/** The contents of a folder: folders first, then files, each by name. */
export const childrenOf = (fs: FileSystem, folderId: string): FsNode[] =>
	Object.values(fs.nodes)
		.filter((node) => node.parentId === folderId)
		.sort(byKindThenName);

/** Everything below a folder, at any depth. */
export const descendantsOf = (fs: FileSystem, folderId: string): FsNode[] =>
	childrenOf(fs, folderId).flatMap((child) => [
		child,
		...descendantsOf(fs, child.id),
	]);

/** Characters in a file, or in every file below a folder. */
export const sizeOf = (fs: FileSystem, id: string): number => {
	const node = fs.nodes[id];
	if (!node) return 0;
	if (node.kind === 'file') return node.content.length;
	return childrenOf(fs, id).reduce(
		(total, child) => total + sizeOf(fs, child.id),
		0,
	);
};

/** The full path of a node, for example `C:\Documents\Read me.txt`. */
export const pathOf = (fs: FileSystem, id: string): string => {
	const names: string[] = [];
	for (
		let node = getNode(fs, id);
		node;
		node = node.parentId === null ? undefined : getNode(fs, node.parentId)
	) {
		names.unshift(node.name);
	}
	return names.length === 1 ? names[0] + SEPARATOR : names.join(SEPARATOR);
};

/** Ids of the folders that contain a node, from the root down. */
export const ancestorsOf = (fs: FileSystem, id: string): string[] => {
	const ids: string[] = [];
	for (
		let parentId = fs.nodes[id]?.parentId;
		parentId;
		parentId = fs.nodes[parentId]?.parentId
	) {
		ids.unshift(parentId);
	}
	return ids;
};

const sameName = (a: string, b: string) =>
	a.localeCompare(b, undefined, { sensitivity: 'base' }) === 0;

/** Finds a node by path. Names are not case sensitive and `/` works as well. */
export const resolvePath = (
	fs: FileSystem,
	path: string,
): FsNode | undefined => {
	const [drive, ...names] = path
		.trim()
		.split(/[\\/]/)
		.filter((part) => part !== '');
	if (drive === undefined || !sameName(drive, ROOT_NAME)) return undefined;

	let node: FsNode | undefined = fs.nodes[ROOT_ID];
	for (const name of names) {
		const parentId: string | undefined = node?.id;
		node = Object.values(fs.nodes).find(
			(candidate) =>
				candidate.parentId === parentId && sameName(candidate.name, name),
		);
		if (!node) return undefined;
	}
	return node;
};

/** Returns why `name` cannot be used in a folder, or `null` if it can. */
export const validateName = (
	fs: FileSystem,
	parentId: string,
	name: string,
	/** A node that may keep the name it already has. */
	ignoreId?: string,
): string | null => {
	if (name === '') return 'You must type a name.';
	if (FORBIDDEN.test(name)) {
		return 'A name cannot contain any of these characters: \\ / : * ? " < > |';
	}
	const taken = childrenOf(fs, parentId).some(
		(child) => child.id !== ignoreId && sameName(child.name, name),
	);
	return taken ? `This folder already contains an item named '${name}'.` : null;
};

/** `base`, or `base (2)`, `base (3)` and so on if the name is taken. */
export const uniqueName = (
	fs: FileSystem,
	parentId: string,
	base: string,
): string => {
	const dot = base.lastIndexOf('.');
	const stem = dot > 0 ? base.slice(0, dot) : base;
	const extension = dot > 0 ? base.slice(dot) : '';
	let name = base;
	for (let n = 2; validateName(fs, parentId, name) !== null; n++) {
		name = `${stem} (${n})${extension}`;
	}
	return name;
};

const create = (
	fs: FileSystem,
	parentId: string,
	rawName: string,
	now: number,
	build: (base: NodeBase) => FsNode,
): FsResult => {
	if (fs.nodes[parentId]?.kind !== 'folder') {
		return { ok: false, error: 'The folder no longer exists.' };
	}
	const name = rawName.trim();
	const error = validateName(fs, parentId, name);
	if (error) return { ok: false, error };

	const id = `n${fs.nextId}`;
	return {
		ok: true,
		id,
		fs: {
			nodes: {
				...fs.nodes,
				[id]: build({ id, name, parentId, modified: now }),
			},
			nextId: fs.nextId + 1,
		},
	};
};

export const createFolder = (
	fs: FileSystem,
	parentId: string,
	name: string,
	now: number,
): FsResult =>
	create(fs, parentId, name, now, (base) => ({ ...base, kind: 'folder' }));

export const createFile = (
	fs: FileSystem,
	parentId: string,
	name: string,
	content: string,
	now: number,
): FsResult =>
	create(fs, parentId, name, now, (base) => ({
		...base,
		kind: 'file',
		content,
	}));

export const renameNode = (
	fs: FileSystem,
	id: string,
	rawName: string,
	now: number,
): FsResult => {
	const node = fs.nodes[id];
	if (!node || node.parentId === null) {
		return { ok: false, error: 'This item cannot be renamed.' };
	}
	const name = rawName.trim();
	const error = validateName(fs, node.parentId, name, id);
	if (error) return { ok: false, error };

	return {
		ok: true,
		id,
		fs: {
			...fs,
			nodes: { ...fs.nodes, [id]: { ...node, name, modified: now } },
		},
	};
};

export const writeFile = (
	fs: FileSystem,
	id: string,
	content: string,
	now: number,
): FileSystem => {
	const node = fs.nodes[id];
	if (node?.kind !== 'file') return fs;
	return {
		...fs,
		nodes: { ...fs.nodes, [id]: { ...node, content, modified: now } },
	};
};

/** Removes a node and everything below it. The root folder stays. */
export const removeNode = (fs: FileSystem, id: string): FileSystem => {
	const node = fs.nodes[id];
	if (!node || node.parentId === null) return fs;

	const doomed = new Set([id, ...descendantsOf(fs, id).map((n) => n.id)]);
	return {
		...fs,
		nodes: Object.fromEntries(
			Object.entries(fs.nodes).filter(([nodeId]) => !doomed.has(nodeId)),
		),
	};
};
