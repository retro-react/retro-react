import {
	createContext,
	type ReactNode,
	useCallback,
	useContext,
	useMemo,
} from 'react';
import type { AppId } from '../apps/manifest';
import { usePersistentState } from '../storage';
import { openApp } from './openApp';
import {
	activeWindowId,
	type WindowAction,
	windowManagerReducer,
	type WindowManagerState,
} from './windowManager';

interface WindowManager {
	state: WindowManagerState;
	activeId: string | null;
	dispatch: (action: WindowAction) => void;
	/** Opens an app, or brings its window to the front if it is a dialog. */
	open: (app: AppId, target?: string) => void;
}

const WindowManagerContext = createContext<WindowManager | null>(null);

interface WindowManagerProviderProps {
	initial: () => WindowManagerState;
	children: ReactNode;
}

export const WindowManagerProvider = ({
	initial,
	children,
}: WindowManagerProviderProps) => {
	const [state, setState] = usePersistentState('windows', initial);

	const dispatch = useCallback(
		(action: WindowAction) =>
			setState((current) => windowManagerReducer(current, action)),
		[setState],
	);

	const open = useCallback(
		(app: AppId, target?: string) => dispatch(openApp(app, target)),
		[dispatch],
	);

	const value = useMemo(
		() => ({ state, activeId: activeWindowId(state), dispatch, open }),
		[state, dispatch, open],
	);

	return (
		<WindowManagerContext.Provider value={value}>
			{children}
		</WindowManagerContext.Provider>
	);
};

export const useWindowManager = (): WindowManager => {
	const value = useContext(WindowManagerContext);
	if (!value) {
		throw new Error('useWindowManager needs a WindowManagerProvider');
	}
	return value;
};
