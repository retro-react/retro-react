import { manifest } from '../apps/manifest';
import { getFile, getFolder, pathOf, ROOT_ID } from '../fs/fileSystem';
import { useFileSystem } from '../fs/FileSystemContext';
import type { WindowState } from './windowManager';

/** The title bar and taskbar text of a window. */
export const useWindowTitle = (win: WindowState): string => {
	const { fs } = useFileSystem();
	const { name } = manifest[win.app];

	if (win.app === 'files') {
		const folder = getFolder(fs, win.target);
		return `${folder?.parentId ? folder.name : pathOf(fs, ROOT_ID)} - ${name}`;
	}
	if (win.app === 'notes') {
		return `${getFile(fs, win.target)?.name ?? 'Untitled'} - ${name}`;
	}
	return name;
};
