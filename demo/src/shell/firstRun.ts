import { resolvePath } from '../fs/fileSystem';
import { README_PATH, seedFileSystem } from '../fs/seed';
import { openApp } from '../wm/openApp';
import {
	emptyWindowManager,
	windowManagerReducer,
	type WindowManagerState,
} from '../wm/windowManager';

/** What a new visitor sees: Files, and the read-me open in Notes in front. */
export const firstRunWindows = (): WindowManagerState => {
	// Seeding gives the same ids every time, so the id found here is the id
	// of the read-me in the visitor's own file system.
	const readme = resolvePath(seedFileSystem(0), README_PATH);

	const opened = [openApp('files'), openApp('notes', readme?.id)].reduce(
		windowManagerReducer,
		emptyWindowManager,
	);
	// Moved off the cascade so that Files shows from behind the read-me.
	return windowManagerReducer(opened, {
		type: 'move',
		id: opened.stack[opened.stack.length - 1],
		position: { x: 470, y: 150 },
	});
};
