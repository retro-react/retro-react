import {
	getCascadePosition,
	type ManagedWindowState,
	useWindowManager,
	type WindowManagerAction,
	type WindowManagerState,
} from 'retro-react';
import { type AppId, manifest } from '../apps/manifest';

/** What the desktop stores about each window, besides its geometry. */
export interface AppWindowData {
	app: AppId;
	/**
	 * Id of the file-system node the window shows: the folder open in Files or
	 * the document open in Notes.
	 */
	target?: string;
}

export type DesktopWindow = ManagedWindowState<AppWindowData> & {
	data: AppWindowData;
};

export type DesktopState = WindowManagerState<AppWindowData>;

const CASCADE = { origin: { x: 96, y: 24 }, step: 26, count: 6 };

const existingWindow = (state: DesktopState, app: AppId, target?: string) =>
	state.windows.find(
		(win) =>
			win.data?.app === app &&
			(manifest[app].chrome === 'dialog' ||
				(target !== undefined && win.data.target === target)),
	);

/**
 * The action that opens an app with the geometry from its manifest entry,
 * or brings forward the window that already shows it: a dialog has one
 * window, and a document opens once.
 */
export const openApp = (
	state: DesktopState,
	app: AppId,
	target?: string,
): WindowManagerAction<AppWindowData> => {
	const existing = existingWindow(state, app, target);
	if (existing) return { type: 'activate', id: existing.id };
	const { width, height } = manifest[app];
	return {
		type: 'open',
		data: { app, target },
		position: getCascadePosition(state.nextId - 1, CASCADE),
		size: height === undefined ? undefined : { width, height },
	};
};

/** The library's window manager plus the desktop's own actions. */
export const useDesktop = () => {
	const manager = useWindowManager<AppWindowData>();
	const { state, dispatch, update } = manager;
	return {
		...manager,
		/** Opens an app, or brings its window to the front if it has one. */
		openApp: (app: AppId, target?: string) =>
			dispatch(openApp(state, app, target)),
		/** Points a window at another folder or document. */
		retarget: (win: DesktopWindow, target?: string) =>
			update(win.id, { data: { ...win.data, target } }),
	};
};
