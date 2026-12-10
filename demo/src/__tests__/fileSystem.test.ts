import {
	ancestorsOf,
	childrenOf,
	createFile,
	createFolder,
	descendantsOf,
	emptyFileSystem,
	type FileSystem,
	getFile,
	pathOf,
	removeNode,
	renameNode,
	resolvePath,
	ROOT_ID,
	sizeOf,
	uniqueName,
	writeFile,
} from '../fs/fileSystem';
import { README_PATH, seedFileSystem } from '../fs/seed';

/** Unwraps a result that is expected to have worked. */
const must = (result: ReturnType<typeof createFile>) => {
	if (!result.ok) throw new Error(result.error);
	return result;
};

// C:\ with a folder `docs` holding `a.txt` and an empty folder `sub`.
const fixture = () => {
	const docs = must(createFolder(emptyFileSystem(0), ROOT_ID, 'docs', 1));
	const file = must(createFile(docs.fs, docs.id, 'a.txt', 'hello', 2));
	const sub = must(createFolder(file.fs, docs.id, 'sub', 3));
	return { fs: sub.fs, docs: docs.id, file: file.id, sub: sub.id };
};

const names = (fs: FileSystem, folderId: string) =>
	childrenOf(fs, folderId).map((node) => node.name);

describe('file system', () => {
	it('lists folders before files, each by name', () => {
		const { fs, docs } = fixture();
		const more = must(createFile(fs, docs, 'B.txt', '', 4)).fs;

		expect(names(more, docs)).toEqual(['sub', 'a.txt', 'B.txt']);
	});

	it('builds and resolves paths', () => {
		const { fs, file, docs } = fixture();

		expect(pathOf(fs, ROOT_ID)).toBe('C:\\');
		expect(pathOf(fs, file)).toBe('C:\\docs\\a.txt');
		expect(resolvePath(fs, 'c:/DOCS/A.TXT')?.id).toBe(file);
		expect(resolvePath(fs, 'C:\\docs\\')?.id).toBe(docs);
		expect(resolvePath(fs, 'C:')?.id).toBe(ROOT_ID);
		expect(resolvePath(fs, 'C:\\docs\\missing.txt')).toBeUndefined();
		expect(resolvePath(fs, 'D:\\docs')).toBeUndefined();
	});

	it('lists the folders above a node from the root down', () => {
		const { fs, docs, sub } = fixture();

		expect(ancestorsOf(fs, sub)).toEqual([ROOT_ID, docs]);
		expect(ancestorsOf(fs, ROOT_ID)).toEqual([]);
	});

	it('rejects names that are empty, taken or not allowed', () => {
		const { fs, docs } = fixture();

		expect(createFile(fs, docs, '  ', '', 4).ok).toBe(false);
		expect(createFile(fs, docs, 'A.TXT', '', 4).ok).toBe(false);
		expect(createFolder(fs, docs, 'a/b', 4).ok).toBe(false);
		expect(createFile(fs, 'nowhere', 'b.txt', '', 4).ok).toBe(false);
		// The same name is fine in another folder.
		expect(createFile(fs, ROOT_ID, 'a.txt', '', 4).ok).toBe(true);
	});

	it('suggests a name that is free', () => {
		const { fs, docs } = fixture();
		const second = must(createFile(fs, docs, 'a (2).txt', '', 4)).fs;

		expect(uniqueName(fs, docs, 'new.txt')).toBe('new.txt');
		expect(uniqueName(fs, docs, 'a.txt')).toBe('a (2).txt');
		expect(uniqueName(second, docs, 'a.txt')).toBe('a (3).txt');
		expect(uniqueName(fs, docs, 'sub')).toBe('sub (2)');
	});

	it('renames a node and updates its modified time', () => {
		const { fs, file } = fixture();
		const renamed = must(renameNode(fs, file, ' b.txt ', 9)).fs;

		expect(pathOf(renamed, file)).toBe('C:\\docs\\b.txt');
		expect(renamed.nodes[file].modified).toBe(9);
		// The original is untouched.
		expect(pathOf(fs, file)).toBe('C:\\docs\\a.txt');
	});

	it('lets a node keep its own name but not take a sibling name', () => {
		const { fs, file, sub } = fixture();

		expect(renameNode(fs, file, 'A.txt', 9).ok).toBe(true);
		expect(renameNode(fs, sub, 'a.txt', 9).ok).toBe(false);
		expect(renameNode(fs, ROOT_ID, 'D:', 9).ok).toBe(false);
	});

	it('writes a file and reports sizes', () => {
		const { fs, file, docs } = fixture();
		const written = writeFile(fs, file, 'hello world', 9);

		expect(getFile(written, file)?.content).toBe('hello world');
		expect(sizeOf(written, file)).toBe(11);
		expect(sizeOf(written, docs)).toBe(11);
		expect(sizeOf(written, ROOT_ID)).toBe(11);
		// Writing to a folder does nothing.
		expect(writeFile(fs, docs, 'x', 9)).toBe(fs);
	});

	it('removes a folder with everything in it', () => {
		const { fs, docs, file, sub } = fixture();
		const removed = removeNode(fs, docs);

		expect(Object.keys(removed.nodes)).toEqual([ROOT_ID]);
		expect([docs, file, sub].map((id) => removed.nodes[id])).toEqual([
			undefined,
			undefined,
			undefined,
		]);
	});

	it('keeps the root folder', () => {
		const { fs } = fixture();

		expect(removeNode(fs, ROOT_ID)).toBe(fs);
	});

	it('does not reuse the id of a removed node', () => {
		const { fs, file, docs } = fixture();
		const next = must(createFile(removeNode(fs, file), docs, 'c.txt', '', 9));

		expect(next.id).not.toBe(file);
	});
});

describe('seed', () => {
	it('contains the read-me the desktop shortcut points at', () => {
		const fs = seedFileSystem(0);
		const readme = resolvePath(fs, README_PATH);

		expect(readme?.kind).toBe('file');
		expect(descendantsOf(fs, ROOT_ID).length).toBeGreaterThan(8);
	});

	it('gives the same ids every time', () => {
		expect(seedFileSystem(0)).toEqual(seedFileSystem(0));
	});
});
