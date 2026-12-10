import type { FsNode } from './fileSystem';

export const formatSize = (characters: number): string =>
	characters < 1024
		? `${characters} bytes`
		: `${(characters / 1024).toFixed(1)} KB`;

export const formatModified = (modified: number): string =>
	new Date(modified).toLocaleString([], {
		dateStyle: 'short',
		timeStyle: 'short',
	});

/** The type column of Files: "Folder", "Text Document", "INI File". */
export const typeOf = (node: FsNode): string => {
	if (node.kind === 'folder') return 'Folder';
	const dot = node.name.lastIndexOf('.');
	const extension = dot > 0 ? node.name.slice(dot + 1).toUpperCase() : '';
	if (extension === 'TXT') return 'Text Document';
	return extension === '' ? 'File' : `${extension} File`;
};
