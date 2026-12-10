import { type FileSystem, type FsNode, sizeOf } from '../../fs/fileSystem';
import { typeOf } from '../../fs/format';

export type SortKey = 'name' | 'size' | 'type' | 'modified';

export interface Sort {
	key: SortKey;
	direction: 'ascending' | 'descending';
}

const compareNames = (a: FsNode, b: FsNode) =>
	a.name.localeCompare(b.name, undefined, { sensitivity: 'base' });

/** Sorts the contents of a folder. Folders stay ahead of files. */
export const sortEntries = (
	fs: FileSystem,
	entries: FsNode[],
	{ key, direction }: Sort,
): FsNode[] => {
	const compare = (a: FsNode, b: FsNode): number => {
		switch (key) {
			case 'name':
				return compareNames(a, b);
			case 'size':
				return sizeOf(fs, a.id) - sizeOf(fs, b.id) || compareNames(a, b);
			case 'type':
				return typeOf(a).localeCompare(typeOf(b)) || compareNames(a, b);
			case 'modified':
				return a.modified - b.modified || compareNames(a, b);
		}
	};
	const sign = direction === 'ascending' ? 1 : -1;

	return [...entries].sort((a, b) =>
		a.kind === b.kind ? sign * compare(a, b) : a.kind === 'folder' ? -1 : 1,
	);
};
