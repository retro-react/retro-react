import { type KeyboardEvent, type ReactNode, useEffect, useRef } from 'react';
import { Window } from 'retro-react';
import { manifest } from '../apps/manifest';
import { useViewport } from './useViewport';
import { useWindowTitle } from './useWindowTitle';
import { type WindowState, zIndexOf } from './windowManager';
import { useWindowManager } from './WindowManagerContext';

/** Every app component gets the window it runs in. */
export interface AppProps {
	win: WindowState;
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
 * The library's `Window` wired to the window manager: stacking, the active
 * title bar, dragging, resizing and keyboard focus. Put `data-autofocus` on
 * the element that should take focus when the window comes to the front.
 */
export const AppWindow = ({
	win,
	children,
	onClose,
	onKeyDown,
}: AppWindowProps) => {
	const { state, activeId, dispatch } = useWindowManager();
	const title = useWindowTitle(win);
	const viewport = useViewport();
	const ref = useRef<HTMLDivElement>(null);

	const { icon: Icon, chrome, width: defaultWidth } = manifest[win.app];
	const isApp = chrome === 'app';
	const active = activeId === win.id;

	useEffect(() => {
		const element = ref.current;
		if (!active || !element || element.contains(document.activeElement)) {
			return;
		}
		(element.querySelector<HTMLElement>('[data-autofocus]') ?? element).focus();
	}, [active]);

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
		<Window
			ref={ref}
			title={title}
			icon={<Icon size={16} />}
			active={active}
			onActivate={() => dispatch({ type: 'focus', id: win.id })}
			bounds="parent"
			position={position}
			onPositionChange={(next) =>
				dispatch({ type: 'move', id: win.id, position: next })
			}
			resizable={isApp}
			minSize={MIN_SIZE}
			size={height === undefined ? undefined : { width, height }}
			onSizeChange={(size) => dispatch({ type: 'resize', id: win.id, size })}
			onClose={onClose ?? (() => dispatch({ type: 'close', id: win.id }))}
			onKeyDown={(event) => {
				onKeyDown?.(event);
				// Window closes on Escape unless the event was handled. Only
				// dialogs should close that way.
				if (isApp && event.key === 'Escape') event.preventDefault();
			}}
			sx={isApp ? flushContent : undefined}
			style={{
				width,
				zIndex: zIndexOf(state, win.id),
				display: win.minimized ? 'none' : undefined,
			}}
		>
			{children}
		</Window>
	);
};
