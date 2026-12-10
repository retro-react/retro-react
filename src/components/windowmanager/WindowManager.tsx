import {
	createContext,
	type ReactNode,
	useCallback,
	useContext,
	useMemo,
	useRef,
	useState,
} from 'react';
import type { WindowPosition, WindowSize } from '../window/Window';
import {
	type CascadeOptions,
	emptyWindowManagerState,
	getActiveWindowId,
	getCascadePosition,
	type ManagedWindowState,
	type OpenWindowOptions,
	type WindowManagerAction,
	windowManagerReducer,
	type WindowManagerState,
} from './windowManagerState';

export interface WindowManagerProps<TData = unknown> {
	/**
	 * Controlled state. Pair it with `onStateChange`, for example to save the
	 * open windows in localStorage.
	 */
	state?: WindowManagerState<TData>;
	/**
	 * Initial state when uncontrolled.
	 *
	 * @default { windows: [], stack: [], nextId: 1 }
	 */
	defaultState?: WindowManagerState<TData>;
	/**
	 * Fires with the next state and the action that produced it.
	 */
	onStateChange?: (
		state: WindowManagerState<TData>,
		action: WindowManagerAction<TData>,
	) => void;
	/**
	 * Where windows opened without a position go.
	 *
	 * @default { origin: { x: 24, y: 24 }, step: 24, count: 8 }
	 */
	cascade?: CascadeOptions;
	/**
	 * z-index of the backmost window. Each window above it gets one more.
	 * `Taskbar` sits at 300.
	 *
	 * @default 100
	 */
	baseZIndex?: number;
	children?: ReactNode;
}

export interface WindowManagerContextValue<TData = unknown> {
	/** The current state. Plain data, safe to serialise. */
	state: WindowManagerState<TData>;
	/** Id of the active window, or `null`. */
	activeId: string | null;
	/** z-index of the backmost window. */
	baseZIndex: number;
	/**
	 * Opens a window and makes it active. Opening an id that is open already
	 * restores that window and brings it to the front.
	 */
	open: (options?: OpenWindowOptions<TData>) => void;
	close: (id: string) => void;
	/** Restores the window if it is minimized and brings it to the front. */
	activate: (id: string) => void;
	minimize: (id: string) => void;
	setMaximized: (id: string, maximized: boolean) => void;
	move: (id: string, position: WindowPosition) => void;
	resize: (id: string, size: WindowSize) => void;
	/** Changes the title or data of a window. */
	update: (
		id: string,
		patch: Partial<Pick<ManagedWindowState<TData>, 'title' | 'data'>>,
	) => void;
	/** Applies any action, for the ones that have no helper. */
	dispatch: (action: WindowManagerAction<TData>) => void;
}

const WindowManagerContext =
	createContext<WindowManagerContextValue<any> | null>(null);

/**
 * Keeps track of a set of windows: which are open, their stacking order,
 * the one active window, and which are minimized or maximized. It renders
 * no element of its own. Draw each window with `ManagedWindow` and, if you
 * want a taskbar, put a `TaskbarWindowList` in it.
 *
 * The state is plain data. Leave it to the manager, or pass `state` and
 * `onStateChange` to keep it yourself and save it.
 *
 * @example
 * <WindowManager defaultState={...}>
 * 	{windows.map((win) => (
 * 		<ManagedWindow key={win.id} windowId={win.id} title={win.title}>...</ManagedWindow>
 * 	))}
 * 	<Taskbar>
 * 		<TaskbarWindowList />
 * 	</Taskbar>
 * </WindowManager>
 */
export const WindowManager = <TData,>({
	state,
	defaultState,
	onStateChange,
	cascade,
	baseZIndex = 100,
	children,
}: WindowManagerProps<TData>) => {
	const isControlled = state !== undefined;
	const [internalState, setInternalState] = useState<WindowManagerState<TData>>(
		defaultState ?? emptyWindowManagerState,
	);
	const current = isControlled ? state : internalState;

	// Several actions can run before the next render, for example close and
	// then open from one click. Each one starts from the result of the last.
	const latest = useRef(current);
	latest.current = current;
	const callbacks = useRef({ onStateChange, cascade, isControlled });
	callbacks.current = { onStateChange, cascade, isControlled };

	const dispatch = useCallback((action: WindowManagerAction<TData>) => {
		const next = windowManagerReducer(latest.current, action);
		if (next === latest.current) return;
		latest.current = next;
		if (!callbacks.current.isControlled) setInternalState(next);
		callbacks.current.onStateChange?.(next, action);
	}, []);

	const value = useMemo<WindowManagerContextValue<TData>>(
		() => ({
			state: current,
			activeId: getActiveWindowId(current),
			baseZIndex,
			dispatch,
			open: (options = {}) =>
				dispatch({
					type: 'open',
					...options,
					position:
						options.position ??
						getCascadePosition(
							latest.current.nextId - 1,
							callbacks.current.cascade,
						),
				}),
			close: (id) => dispatch({ type: 'close', id }),
			activate: (id) => dispatch({ type: 'activate', id }),
			minimize: (id) => dispatch({ type: 'minimize', id }),
			setMaximized: (id, maximized) =>
				dispatch({ type: 'setMaximized', id, maximized }),
			move: (id, position) => dispatch({ type: 'move', id, position }),
			resize: (id, size) => dispatch({ type: 'resize', id, size }),
			update: (id, patch) => dispatch({ type: 'update', id, patch }),
		}),
		[current, baseZIndex, dispatch],
	);

	return (
		<WindowManagerContext.Provider value={value}>
			{children}
		</WindowManagerContext.Provider>
	);
};

WindowManager.displayName = 'WindowManager';

/**
 * The state and actions of the nearest `WindowManager`. Pass the type of
 * your window `data` to get it typed.
 */
export const useWindowManager = <
	TData = unknown,
>(): WindowManagerContextValue<TData> => {
	const value = useContext(WindowManagerContext);
	if (!value) {
		throw new Error(
			'[retro-react] useWindowManager must be used inside a WindowManager.',
		);
	}
	return value;
};
