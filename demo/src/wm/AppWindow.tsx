import type { KeyboardEvent, ReactNode } from 'react';
import { ManagedWindow } from 'retro-react';
import { manifest } from '../apps/manifest';
import type { DesktopWindow } from './openApp';
import { useViewport } from './useViewport';
import { useWindowTitle } from './useWindowTitle';

/** Every app component gets the window it runs in. */
export interface AppProps {
	win: DesktopWindow;
}

export const TASKBAR_HEIGHT = 28;

// How much of a window stays above the taskbar when the viewport shrinks.
const MIN_VISIBLE = 40;
const MIN_SIZE = { width: 240, height: 160 };

const flushContent = {
	'.window-content': {
		display: 'flex',
		flexDirection: 'column',
		padding: 0,
		overflow: 'hidden',
	},
} as const;

const clamp = (value: number, min: number, max: number) =>
	Math.max(min, Math.min(value, max));

interface AppWindowProps extends AppProps {
	children: ReactNode;
	/** Replaces closing the window, for an app that has to ask first. */
	onClose?: () => void;
	/** Keys pressed anywhere in the window, for the app's shortcuts. */
	onKeyDown?: (event: KeyboardEvent) => void;
}

/**
 * The library's `ManagedWindow` with the app's icon, title and chrome. Put
 * `data-autofocus` on the element that should take focus when the window
 * first comes to the front.
 */
export const AppWindow = ({
	win,
	children,
	onClose,
	onKeyDown,
}: AppWindowProps) => {
	const title = useWindowTitle(win);
	const viewport = useViewport();

	const {
		icon: Icon,
		chrome,
		width: defaultWidth,
		minimizable,
	} = manifest[win.data.app];
	const isApp = chrome === 'app';

	// Stored geometry is kept as the user left it and fitted to the viewport
	// here, so a window saved on a wide screen is still reachable on a phone.
	const maxHeight = viewport.height - TASKBAR_HEIGHT;
	const width = Math.min(win.size?.width ?? defaultWidth, viewport.width);
	const height = win.size && Math.min(win.size.height, maxHeight);
	const position = {
		x: clamp(win.position.x, 0, viewport.width - width),
		y: clamp(win.position.y, 0, maxHeight - (height ?? MIN_VISIBLE)),
	};

	return (
		<ManagedWindow
			windowId={win.id}
			title={title}
			icon={<Icon size={16} />}
			bounds="parent"
			position={position}
			resizable={isApp}
			minimizable={minimizable}
			minSize={MIN_SIZE}
			size={height === undefined ? undefined : { width, height }}
			onClose={onClose}
			// Only dialogs close on Escape. Apps use it themselves.
			closeOnEscape={!isApp}
			onKeyDown={onKeyDown}
			sx={isApp ? flushContent : undefined}
			// A dialog sets only its width; its height follows the content.
			style={win.maximized ? undefined : { width }}
		>
			{children}
		</ManagedWindow>
	);
};
