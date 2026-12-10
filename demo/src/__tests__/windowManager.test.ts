import { openApp } from '../wm/openApp';
import {
	activeWindowId,
	emptyWindowManager,
	type WindowAction,
	windowManagerReducer,
	type WindowManagerState,
	zIndexOf,
} from '../wm/windowManager';

const run = (...actions: WindowAction[]): WindowManagerState =>
	actions.reduce(windowManagerReducer, emptyWindowManager);

describe('windowManagerReducer', () => {
	it('opens windows in a cascade with the newest in front', () => {
		const state = run(openApp('files'), openApp('notes'));

		expect(state.windows.map((win) => win.app)).toEqual(['files', 'notes']);
		expect(state.stack).toEqual(['w1', 'w2']);
		expect(activeWindowId(state)).toBe('w2');
		expect(state.windows[1].position.x).toBeGreaterThan(
			state.windows[0].position.x,
		);
	});

	it('gives resizable apps a size and leaves dialogs to size themselves', () => {
		const state = run(openApp('files'), openApp('calculator'));

		expect(state.windows[0].size).toEqual({ width: 620, height: 400 });
		expect(state.windows[1].size).toBeUndefined();
	});

	it('opens several windows of an app but only one of a dialog', () => {
		const state = run(
			openApp('notes'),
			openApp('settings'),
			openApp('notes'),
			openApp('settings'),
		);

		expect(state.windows.map((win) => win.app)).toEqual([
			'notes',
			'settings',
			'notes',
		]);
		// The second request for Settings brought the first one forward.
		expect(activeWindowId(state)).toBe('w2');
	});

	it('focuses the window that already shows a document', () => {
		const state = run(
			openApp('notes', 'file-a'),
			openApp('notes', 'file-b'),
			openApp('notes', 'file-a'),
		);

		expect(state.windows).toHaveLength(2);
		expect(activeWindowId(state)).toBe('w1');
	});

	it('stacks windows in the order they were last focused', () => {
		const state = run(
			openApp('files'),
			openApp('notes'),
			openApp('calculator'),
			{ type: 'focus', id: 'w1' },
		);

		expect(state.stack).toEqual(['w2', 'w3', 'w1']);
		expect(zIndexOf(state, 'w1')).toBeGreaterThan(zIndexOf(state, 'w3'));
		expect(zIndexOf(state, 'w3')).toBeGreaterThan(zIndexOf(state, 'w2'));
		// Taskbar order does not change.
		expect(state.windows.map((win) => win.id)).toEqual(['w1', 'w2', 'w3']);
	});

	it('activates the next window down when the active one is minimized', () => {
		const state = run(openApp('files'), openApp('notes'), {
			type: 'minimize',
			id: 'w2',
		});

		expect(activeWindowId(state)).toBe('w1');
		expect(state.windows[1].minimized).toBe(true);
	});

	it('restores a minimized window when it is focused', () => {
		const state = run(
			openApp('files'),
			openApp('notes'),
			{ type: 'minimize', id: 'w2' },
			{ type: 'focus', id: 'w2' },
		);

		expect(activeWindowId(state)).toBe('w2');
		expect(state.windows[1].minimized).toBe(false);
	});

	it('has no active window when every window is minimized', () => {
		const state = run(openApp('files'), { type: 'minimize', id: 'w1' });

		expect(activeWindowId(state)).toBeNull();
	});

	it('closes a window and activates the one behind it', () => {
		const state = run(openApp('files'), openApp('notes'), {
			type: 'close',
			id: 'w2',
		});

		expect(state.windows.map((win) => win.id)).toEqual(['w1']);
		expect(activeWindowId(state)).toBe('w1');
	});

	it('never reuses the id of a closed window', () => {
		const state = run(
			openApp('files'),
			{ type: 'close', id: 'w1' },
			openApp('files'),
		);

		expect(state.windows[0].id).toBe('w2');
	});

	it('moves, resizes and retargets one window only', () => {
		const state = run(
			openApp('files'),
			openApp('notes'),
			{ type: 'move', id: 'w1', position: { x: 5, y: 6 } },
			{ type: 'resize', id: 'w1', size: { width: 300, height: 200 } },
			{ type: 'retarget', id: 'w1', target: 'folder-a' },
		);
		const [files, notes] = state.windows;

		expect(files).toMatchObject({
			position: { x: 5, y: 6 },
			size: { width: 300, height: 200 },
			target: 'folder-a',
		});
		expect(notes).toEqual(run(openApp('files'), openApp('notes')).windows[1]);
	});

	it('ignores actions for a window that is gone', () => {
		const state = run(openApp('files'));

		expect(windowManagerReducer(state, { type: 'focus', id: 'w9' })).toBe(
			state,
		);
		expect(windowManagerReducer(state, { type: 'close', id: 'w9' })).toBe(
			state,
		);
	});
});
