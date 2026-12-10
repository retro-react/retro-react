import { forwardRef, useEffect, useRef } from 'react';
import { classNames } from '../../utils/classNames';
import { Window, type WindowProps } from '../window/Window';
import { useWindowManager } from './WindowManager';

export interface ManagedWindowProps extends Omit<
	WindowProps,
	'active' | 'defaultActive' | 'maximized' | 'defaultMaximized'
> {
	/**
	 * Id of the window in the nearest `WindowManager`. Nothing renders while
	 * no window with this id is open.
	 */
	windowId: string;
	/**
	 * Replaces the default close, which removes the window from the manager.
	 * Use it to ask before closing, then call `close(windowId)` from
	 * `useWindowManager`.
	 */
	onClose?: () => void;
	/**
	 * Show the Minimize button, which hides the window until it is activated
	 * again, for example from its taskbar button.
	 *
	 * @default true
	 */
	minimizable?: boolean;
	/**
	 * Show the Maximize and Restore button.
	 *
	 * @default the value of `resizable`
	 */
	maximizable?: boolean;
}

/**
 * A `Window` driven by the nearest `WindowManager`. Its position, size,
 * stacking, active title bar and minimized and maximized states come from
 * the manager, and the user's changes go back to it. It takes every `Window`
 * prop; a `position` or `size` passed here is drawn in place of the stored
 * one, which lets an app fit stored geometry to a smaller screen.
 *
 * Pressing, focusing or maximizing the window activates it. When the window
 * becomes active, focus moves into it: to the element that
 * had focus when it was last active, else to an element marked
 * `data-autofocus`, else to the window itself. Closing or minimizing the
 * active window activates the next one down, which takes focus the same way.
 *
 * @example
 * <ManagedWindow windowId="notes" title="Notes" resizable>
 * 	<TextArea />
 * </ManagedWindow>
 */
export const ManagedWindow = forwardRef<HTMLDivElement, ManagedWindowProps>(
	(
		{
			windowId,
			className,
			style,
			title,
			position,
			size,
			resizable = false,
			minimizable = true,
			maximizable,
			onClose,
			onActivate,
			onMinimize,
			onMaximizedChange,
			onPositionChange,
			onSizeChange,
			onFocus,
			...rest
		},
		ref,
	) => {
		const manager = useWindowManager();
		const win = manager.state.windows.find((item) => item.id === windowId);
		const active = manager.activeId === windowId;

		const element = useRef<HTMLDivElement | null>(null);
		const lastFocused = useRef<HTMLElement | null>(null);

		useEffect(() => {
			const node = element.current;
			if (!active || !node || node.contains(document.activeElement)) return;
			const target =
				(lastFocused.current && node.contains(lastFocused.current)
					? lastFocused.current
					: null) ?? node.querySelector<HTMLElement>('[data-autofocus]');
			(target ?? node).focus({ preventScroll: true });
		}, [active]);

		if (!win) return null;

		const setRefs = (node: HTMLDivElement | null) => {
			element.current = node;
			if (typeof ref === 'function') ref(node);
			else if (ref) ref.current = node;
		};

		return (
			<Window
				ref={setRefs}
				className={classNames('managedwindow-root', className)}
				title={title ?? win.title}
				active={active}
				onActivate={() => {
					onActivate?.();
					manager.activate(windowId);
				}}
				position={position ?? win.position}
				onPositionChange={(next) => {
					onPositionChange?.(next);
					manager.move(windowId, next);
				}}
				size={size ?? win.size}
				onSizeChange={(next) => {
					onSizeChange?.(next);
					manager.resize(windowId, next);
				}}
				resizable={resizable}
				minimizable={minimizable}
				onMinimize={() => {
					onMinimize?.();
					manager.minimize(windowId);
				}}
				maximizable={maximizable ?? resizable}
				maximized={win.maximized}
				onMaximizedChange={(next) => {
					onMaximizedChange?.(next);
					manager.setMaximized(windowId, next);
					manager.activate(windowId);
				}}
				onClose={onClose ?? (() => manager.close(windowId))}
				onFocus={(event) => {
					onFocus?.(event);
					if (event.target !== event.currentTarget) {
						lastFocused.current = event.target as HTMLElement;
					}
					// Moving into the window with Tab activates it too.
					if (!active && !event.defaultPrevented) manager.activate(windowId);
				}}
				data-window-id={windowId}
				{...rest}
				style={{
					zIndex: manager.baseZIndex + manager.state.stack.indexOf(windowId),
					display: win.minimized ? 'none' : undefined,
					...style,
				}}
			/>
		);
	},
);

ManagedWindow.displayName = 'ManagedWindow';
