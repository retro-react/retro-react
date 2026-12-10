import {
	emptyWindowManagerState,
	getActiveWindowId,
	getCascadePosition,
	type WindowManagerAction,
	windowManagerReducer,
	type WindowManagerState,
} from '../windowManagerState';

const run = (...actions: WindowManagerAction[]): WindowManagerState =>
	actions.reduce<WindowManagerState>(
		(state, action) => windowManagerReducer(state, action),
		emptyWindowManagerState,
	);

const open = (id: string): WindowManagerAction => ({ type: 'open', id });

describe('windowManagerReducer', () => {
	it('opens windows in a cascade with the newest one active', () => {
		const state = run({ type: 'open' }, { type: 'open' });

		expect(state.windows.map((win) => win.id)).toEqual([
			'window-1',
			'window-2',
		]);
		expect(getActiveWindowId(state)).toBe('window-2');
		expect(state.windows[0].position).toEqual(getCascadePosition(0));
		expect(state.windows[1].position).toEqual(getCascadePosition(1));
		expect(state.windows[1].position.x).toBeGreaterThan(
			state.windows[0].position.x,
		);
	});

	it('keeps the title, data, size and maximized state it was opened with', () => {
		const state = run({
			type: 'open',
			id: 'a',
			title: 'Notes',
			data: { file: 1 },
			position: { x: 5, y: 6 },
			size: { width: 300, height: 200 },
			maximized: true,
		});

		expect(state.windows[0]).toEqual({
			id: 'a',
			title: 'Notes',
			data: { file: 1 },
			position: { x: 5, y: 6 },
			size: { width: 300, height: 200 },
			minimized: false,
			maximized: true,
		});
	});

	it('brings an open id to the front instead of opening it twice', () => {
		const state = run(
			open('a'),
			open('b'),
			{ type: 'minimize', id: 'a' },
			open('a'),
		);

		expect(state.windows).toHaveLength(2);
		expect(state.stack).toEqual(['b', 'a']);
		expect(state.windows[0].minimized).toBe(false);
		expect(getActiveWindowId(state)).toBe('a');
	});

	it('stacks windows in the order they were activated without changing the taskbar order', () => {
		const state = run(open('a'), open('b'), open('c'), {
			type: 'activate',
			id: 'a',
		});

		expect(state.stack).toEqual(['b', 'c', 'a']);
		expect(state.windows.map((win) => win.id)).toEqual(['a', 'b', 'c']);
		expect(getActiveWindowId(state)).toBe('a');
	});

	it('activates the next window down when the active one is minimized', () => {
		const state = run(open('a'), open('b'), { type: 'minimize', id: 'b' });

		expect(getActiveWindowId(state)).toBe('a');
		expect(state.windows[1].minimized).toBe(true);
	});

	it('restores a minimized window when it is activated', () => {
		const state = run(
			open('a'),
			open('b'),
			{ type: 'minimize', id: 'b' },
			{ type: 'activate', id: 'b' },
		);

		expect(getActiveWindowId(state)).toBe('b');
		expect(state.windows[1].minimized).toBe(false);
	});

	it('has no active window when every window is minimized', () => {
		expect(
			getActiveWindowId(run(open('a'), { type: 'minimize', id: 'a' })),
		).toBeNull();
		expect(getActiveWindowId(emptyWindowManagerState)).toBeNull();
	});

	it('closes a window and activates the one behind it', () => {
		const state = run(open('a'), open('b'), open('c'), {
			type: 'close',
			id: 'c',
		});

		expect(state.windows.map((win) => win.id)).toEqual(['a', 'b']);
		expect(getActiveWindowId(state)).toBe('b');
	});

	it('keeps maximized across minimize and restore', () => {
		const state = run(
			open('a'),
			{ type: 'setMaximized', id: 'a', maximized: true },
			{ type: 'minimize', id: 'a' },
			{ type: 'activate', id: 'a' },
		);

		expect(state.windows[0]).toMatchObject({
			maximized: true,
			minimized: false,
		});
	});

	it('moves, resizes and updates one window only', () => {
		const state = run(
			open('a'),
			open('b'),
			{ type: 'move', id: 'a', position: { x: 5, y: 6 } },
			{ type: 'resize', id: 'a', size: { width: 300, height: 200 } },
			{ type: 'update', id: 'a', patch: { title: 'Renamed', data: 1 } },
		);

		expect(state.windows[0]).toMatchObject({
			position: { x: 5, y: 6 },
			size: { width: 300, height: 200 },
			title: 'Renamed',
			data: 1,
		});
		expect(state.windows[1]).toEqual(run(open('a'), open('b')).windows[1]);
	});

	it('never reuses a generated id', () => {
		const state = run(
			{ type: 'open' },
			{ type: 'close', id: 'window-1' },
			{ type: 'open' },
		);

		expect(state.windows[0].id).toBe('window-2');
	});

	it('does not generate an id that an explicit one already uses', () => {
		const state = run(open('window-2'), { type: 'open' }, { type: 'open' });
		expect(state.stack).toEqual(['window-2', 'window-3', 'window-4']);

		const closed = windowManagerReducer(state, {
			type: 'close',
			id: 'window-2',
		});
		expect(closed.stack).toEqual(['window-3', 'window-4']);
	});

	it('returns the same state for a window that is not open', () => {
		const state = run(open('a'));

		expect(windowManagerReducer(state, { type: 'activate', id: 'x' })).toBe(
			state,
		);
		expect(windowManagerReducer(state, { type: 'close', id: 'x' })).toBe(state);
	});

	it('survives a JSON round trip', () => {
		const state = run(open('a'), { type: 'minimize', id: 'a' }, open('b'));

		expect(JSON.parse(JSON.stringify(state))).toEqual(state);
	});

	it('wraps the cascade after the given count', () => {
		expect(
			getCascadePosition(3, { origin: { x: 0, y: 10 }, step: 5, count: 3 }),
		).toEqual({
			x: 0,
			y: 10,
		});
		expect(
			getCascadePosition(4, { origin: { x: 0, y: 10 }, step: 5, count: 3 }),
		).toEqual({
			x: 5,
			y: 15,
		});
	});
});
