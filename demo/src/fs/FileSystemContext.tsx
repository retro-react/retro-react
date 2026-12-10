import { createContext, type ReactNode, useContext, useMemo } from 'react';
import { usePersistentState } from '../storage';
import {
	createFile,
	createFolder,
	type FileSystem,
	type FsResult,
	removeNode,
	renameNode,
	writeFile,
} from './fileSystem';
import { seedFileSystem } from './seed';

interface FileSystemApi {
	fs: FileSystem;
	createFolder: (parentId: string, name: string) => FsResult;
	createFile: (parentId: string, name: string, content: string) => FsResult;
	rename: (id: string, name: string) => FsResult;
	write: (id: string, content: string) => void;
	remove: (id: string) => void;
}

const FileSystemContext = createContext<FileSystemApi | null>(null);

export const FileSystemProvider = ({ children }: { children: ReactNode }) => {
	const [fs, setFs] = usePersistentState('files', () =>
		seedFileSystem(Date.now()),
	);

	const api = useMemo<FileSystemApi>(() => {
		// Keeps the new file system when the operation worked and hands the
		// result back so the caller can show the error when it did not.
		const commit = (result: FsResult) => {
			if (result.ok) setFs(result.fs);
			return result;
		};
		return {
			fs,
			createFolder: (parentId, name) =>
				commit(createFolder(fs, parentId, name, Date.now())),
			createFile: (parentId, name, content) =>
				commit(createFile(fs, parentId, name, content, Date.now())),
			rename: (id, name) => commit(renameNode(fs, id, name, Date.now())),
			write: (id, content) =>
				setFs((current) => writeFile(current, id, content, Date.now())),
			remove: (id) => setFs((current) => removeNode(current, id)),
		};
	}, [fs, setFs]);

	return (
		<FileSystemContext.Provider value={api}>
			{children}
		</FileSystemContext.Provider>
	);
};

export const useFileSystem = (): FileSystemApi => {
	const value = useContext(FileSystemContext);
	if (!value) throw new Error('useFileSystem needs a FileSystemProvider');
	return value;
};
