import type { AppId } from '../apps/manifest';

export interface Point {
	x: number;
	y: number;
}

export interface Size {
	width: number;
	height: number;
}

export interface WindowState {
	id: string;
	app: AppId;
	/**
	 * Id of the file-system node the window shows: the folder open in Files or
	 * the document open in Notes.
	 */
	target?: string;
	position: Point;
	/** Set for resizable windows only. */
	size?: Size;
	minimized: boolean;
}

export interface WindowManagerState {
	/** In the order they were opened, which is the taskbar order. */
	windows: WindowState[];
	/** Window ids from back to front. */
	stack: string[];
	nextId: number;
}

export type WindowAction =
	| {
			type: 'open';
			app: AppId;
			target?: string;
			size?: Size;
			/** Focus the app's existing window instead of opening another. */
			singleInstance: boolean;
	  }
	| { type: 'close'; id: string }
	| { type: 'focus'; id: string }
	| { type: 'minimize'; id: string }
	| { type: 'move'; id: string; position: Point }
	| { type: 'resize'; id: string; size: Size }
	| { type: 'retarget'; id: string; target?: string };

export const emptyWindowManager: WindowManagerState = {
	windows: [],
	stack: [],
	nextId: 1,
};

const CASCADE_ORIGIN = { x: 96, y: 24 };
const CASCADE_STEP = 26;
const CASCADE_LENGTH = 6;

const update = (
	state: WindowManagerState,
	id: string,
	patch: Partial<WindowState>,
): WindowManagerState => ({
	...state,
	windows: state.windows.map((win) =>
		win.id === id ? { ...win, ...patch } : win,
	),
});

const raise = (state: WindowManagerState, id: string): WindowManagerState => ({
	...update(state, id, { minimized: false }),
	stack: [...state.stack.filter((other) => other !== id), id],
});

export const windowManagerReducer = (
	state: WindowManagerState,
	action: WindowAction,
): WindowManagerState => {
	if (action.type === 'open') {
		const existing = state.windows.find(
			(win) =>
				win.app === action.app &&
				(action.singleInstance ||
					(action.target !== undefined && win.target === action.target)),
		);
		if (existing) return raise(state, existing.id);

		const id = `w${state.nextId}`;
		const offset = ((state.nextId - 1) % CASCADE_LENGTH) * CASCADE_STEP;
		return {
			windows: [
				...state.windows,
				{
					id,
					app: action.app,
					target: action.target,
					position: {
						x: CASCADE_ORIGIN.x + offset,
						y: CASCADE_ORIGIN.y + offset,
					},
					size: action.size,
					minimized: false,
				},
			],
			stack: [...state.stack, id],
			nextId: state.nextId + 1,
		};
	}

	if (!state.windows.some((win) => win.id === action.id)) return state;

	switch (action.type) {
		case 'close':
			return {
				...state,
				windows: state.windows.filter((win) => win.id !== action.id),
				stack: state.stack.filter((id) => id !== action.id),
			};
		case 'focus':
			return raise(state, action.id);
		case 'minimize':
			return update(state, action.id, { minimized: true });
		case 'move':
			return update(state, action.id, { position: action.position });
		case 'resize':
			return update(state, action.id, { size: action.size });
		case 'retarget':
			return update(state, action.id, { target: action.target });
	}
};

/** The frontmost window that is not minimized. */
export const activeWindowId = (state: WindowManagerState): string | null => {
	const minimized = new Set(
		state.windows.filter((win) => win.minimized).map((win) => win.id),
	);
	return [...state.stack].reverse().find((id) => !minimized.has(id)) ?? null;
};

// The library draws inactive windows at 100 and the taskbar at 300.
const BASE_Z_INDEX = 100;

export const zIndexOf = (state: WindowManagerState, id: string): number =>
	BASE_Z_INDEX + state.stack.indexOf(id);
