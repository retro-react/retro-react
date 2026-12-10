import type { WindowPosition, WindowSize } from '../window/Window';

/**
 * One window tracked by a `WindowManager`. Everything in it is plain data,
 * so the whole state can be saved with `JSON.stringify` as long as `data`
 * can.
 */
export interface ManagedWindowState<TData = unknown> {
	/** Unique id of the window. */
	id: string;
	/** Title shown on the taskbar button and, by default, in the title bar. */
	title?: string;
	/** Anything the app needs to draw the window, for example a document id. */
	data?: TData;
	position: WindowPosition;
	/** Unset for a window that sizes itself to its content. */
	size?: WindowSize;
	minimized: boolean;
	maximized: boolean;
}

export interface WindowManagerState<TData = unknown> {
	/** Open windows in the order they were opened, which is the taskbar order. */
	windows: ManagedWindowState<TData>[];
	/** Window ids from back to front. */
	stack: string[];
	/** Counter for generated ids and the cascade. It only goes up. */
	nextId: number;
}

export interface OpenWindowOptions<TData = unknown> {
	/**
	 * Id of the window. When a window with this id is open already, it is
	 * restored and brought to the front instead. Generated when omitted.
	 */
	id?: string;
	title?: string;
	data?: TData;
	/** Where the window opens. Cascades from the last one when omitted. */
	position?: WindowPosition;
	size?: WindowSize;
	maximized?: boolean;
}

export type WindowManagerAction<TData = unknown> =
	| ({ type: 'open' } & OpenWindowOptions<TData>)
	| { type: 'close'; id: string }
	| { type: 'activate'; id: string }
	| { type: 'minimize'; id: string }
	| { type: 'setMaximized'; id: string; maximized: boolean }
	| { type: 'move'; id: string; position: WindowPosition }
	| { type: 'resize'; id: string; size: WindowSize }
	| {
			type: 'update';
			id: string;
			patch: Partial<Pick<ManagedWindowState<TData>, 'title' | 'data'>>;
	  };

export interface CascadeOptions {
	/**
	 * Position of the first window.
	 *
	 * @default { x: 24, y: 24 }
	 */
	origin?: WindowPosition;
	/**
	 * Offset of each window from the one before, in both directions.
	 *
	 * @default 24
	 */
	step?: number;
	/**
	 * Windows in one diagonal before the cascade starts again at the origin.
	 *
	 * @default 8
	 */
	count?: number;
}

/** A state with no windows open. */
export const emptyWindowManagerState: WindowManagerState<never> = {
	windows: [],
	stack: [],
	nextId: 1,
};

/** Where the window opened at `index` (counting from 0) goes in a cascade. */
export const getCascadePosition = (
	index: number,
	{ origin = { x: 24, y: 24 }, step = 24, count = 8 }: CascadeOptions = {},
): WindowPosition => {
	const offset = (index % Math.max(1, count)) * step;
	return { x: origin.x + offset, y: origin.y + offset };
};

/**
 * The active window: the frontmost one that is not minimized, or `null`
 * when every window is minimized or none is open.
 */
export const getActiveWindowId = (state: WindowManagerState<any>) => {
	for (let i = state.stack.length - 1; i >= 0; i--) {
		const id = state.stack[i];
		if (!state.windows.find((win) => win.id === id)?.minimized) return id;
	}
	return null;
};

const patchWindow = <TData>(
	state: WindowManagerState<TData>,
	id: string,
	patch: Partial<ManagedWindowState<TData>>,
): WindowManagerState<TData> => ({
	...state,
	windows: state.windows.map((win) =>
		win.id === id ? { ...win, ...patch } : win,
	),
});

const raise = <TData>(
	state: WindowManagerState<TData>,
	id: string,
): WindowManagerState<TData> => ({
	...patchWindow(state, id, { minimized: false }),
	stack: [...state.stack.filter((other) => other !== id), id],
});

/**
 * The state transitions of a `WindowManager`, for apps that keep the state
 * themselves or build their first state ahead of time. Actions for a window
 * that is not open return the state unchanged.
 */
export const windowManagerReducer = <TData>(
	state: WindowManagerState<TData>,
	action: WindowManagerAction<TData>,
): WindowManagerState<TData> => {
	if (action.type === 'open') {
		if (action.id !== undefined && state.stack.includes(action.id)) {
			return raise(state, action.id);
		}
		// A generated id skips any id already in use, explicit ones included.
		let next = state.nextId;
		if (action.id === undefined) {
			while (state.stack.includes(`window-${next}`)) next++;
		}
		const id = action.id ?? `window-${next}`;
		const win: ManagedWindowState<TData> = {
			id,
			position: action.position ?? getCascadePosition(state.nextId - 1),
			minimized: false,
			maximized: action.maximized ?? false,
		};
		if (action.title !== undefined) win.title = action.title;
		if (action.data !== undefined) win.data = action.data;
		if (action.size !== undefined) win.size = action.size;
		return {
			windows: [...state.windows, win],
			stack: [...state.stack, id],
			nextId: next + 1,
		};
	}

	if (!state.stack.includes(action.id)) return state;

	switch (action.type) {
		case 'close':
			return {
				...state,
				windows: state.windows.filter((win) => win.id !== action.id),
				stack: state.stack.filter((id) => id !== action.id),
			};
		case 'activate':
			return raise(state, action.id);
		case 'minimize':
			return patchWindow(state, action.id, { minimized: true });
		case 'setMaximized':
			return patchWindow(state, action.id, { maximized: action.maximized });
		case 'move':
			return patchWindow(state, action.id, { position: action.position });
		case 'resize':
			return patchWindow(state, action.id, { size: action.size });
		case 'update':
			return patchWindow(state, action.id, action.patch);
	}
};
