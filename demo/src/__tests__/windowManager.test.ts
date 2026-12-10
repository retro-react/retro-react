import { getActiveWindowId, windowManagerReducer } from 'retro-react';
import type { AppId } from '../apps/manifest';
import { firstRunWindows } from '../shell/firstRun';
import { type DesktopState, openApp } from '../wm/openApp';

const empty: DesktopState = { windows: [], stack: [], nextId: 1 };

const openAll = (...requests: [AppId, string?][]): DesktopState =>
	requests.reduce(
		(state, [app, target]) =>
			windowManagerReducer(state, openApp(state, app, target)),
		empty,
	);

describe('openApp', () => {
	it('opens windows in a cascade with the newest in front', () => {
		const state = openAll(['files'], ['notes']);

		expect(state.windows.map((win) => win.data?.app)).toEqual([
			'files',
			'notes',
		]);
		expect(getActiveWindowId(state)).toBe(state.windows[1].id);
		expect(state.windows[1].position.x).toBeGreaterThan(
			state.windows[0].position.x,
		);
	});

	it('gives resizable apps a size and leaves dialogs to size themselves', () => {
		const state = openAll(['files'], ['calculator']);

		expect(state.windows[0].size).toEqual({ width: 620, height: 400 });
		expect(state.windows[1].size).toBeUndefined();
	});

	it('opens several windows of an app but only one of a dialog', () => {
		const state = openAll(['notes'], ['settings'], ['notes'], ['settings']);

		expect(state.windows.map((win) => win.data?.app)).toEqual([
			'notes',
			'settings',
			'notes',
		]);
		// The second request for Settings brought the first one forward.
		expect(getActiveWindowId(state)).toBe(state.windows[1].id);
	});

	it('focuses the window that already shows a document', () => {
		const state = openAll(
			['notes', 'file-a'],
			['notes', 'file-b'],
			['notes', 'file-a'],
		);

		expect(state.windows).toHaveLength(2);
		expect(getActiveWindowId(state)).toBe(state.windows[0].id);
	});

	it('restores a minimized dialog instead of opening another', () => {
		let state = openAll(['calculator']);
		const [calculator] = state.windows;
		state = windowManagerReducer(state, {
			type: 'minimize',
			id: calculator.id,
		});
		state = windowManagerReducer(state, openApp(state, 'calculator'));

		expect(state.windows).toHaveLength(1);
		expect(state.windows[0].minimized).toBe(false);
	});
});

describe('firstRunWindows', () => {
	it('opens Files behind the read-me, which can be saved as JSON', () => {
		const state = firstRunWindows();

		expect(state.windows.map((win) => win.data?.app)).toEqual([
			'files',
			'notes',
		]);
		expect(getActiveWindowId(state)).toBe(state.windows[1].id);
		expect(JSON.parse(JSON.stringify(state))).toEqual(state);
	});
});
