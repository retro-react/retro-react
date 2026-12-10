import { emptyWindowManagerState, windowManagerReducer } from 'retro-react';
import { resolvePath } from '../fs/fileSystem';
import { README_PATH, seedFileSystem } from '../fs/seed';
import { type DesktopState, openApp } from '../wm/openApp';

/** What a new visitor sees: Files, and the read-me open in Notes in front. */
export const firstRunWindows = (): DesktopState => {
	// Seeding gives the same ids every time, so the id found here is the id
	// of the read-me in the visitor's own file system.
	const readme = resolvePath(seedFileSystem(0), README_PATH);

	let state: DesktopState = emptyWindowManagerState;
	state = windowManagerReducer(state, openApp(state, 'files'));
	state = windowManagerReducer(state, openApp(state, 'notes', readme?.id));
	// Moved off the cascade so that Files shows from behind the read-me.
	return windowManagerReducer(state, {
		type: 'move',
		id: state.stack[state.stack.length - 1],
		position: { x: 470, y: 150 },
	});
};
