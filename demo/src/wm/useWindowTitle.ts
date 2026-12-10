import { manifest } from '../apps/manifest';
import { getFile, getFolder, pathOf, ROOT_ID } from '../fs/fileSystem';
import { useFileSystem } from '../fs/FileSystemContext';
import type { DesktopWindow } from './openApp';

/** The title bar and taskbar text of a window. */
export const useWindowTitle = ({ data }: DesktopWindow): string => {
	const { fs } = useFileSystem();
	const { name } = manifest[data.app];

	if (data.app === 'files') {
		const folder = getFolder(fs, data.target);
		return `${folder?.parentId ? folder.name : pathOf(fs, ROOT_ID)} - ${name}`;
	}
	if (data.app === 'notes') {
		return `${getFile(fs, data.target)?.name ?? 'Untitled'} - ${name}`;
	}
	return name;
};

/** The title as an element, for places that cannot call a hook. */
export const WindowTitle = ({ win }: { win: DesktopWindow }) =>
	useWindowTitle(win);
