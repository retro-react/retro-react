/** @jsxImportSource theme-ui */
import React, {
	forwardRef,
	useCallback,
	useEffect,
	useRef,
	useState,
} from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import { findChosenItem, getMenuItems, MENU } from '../menu/menuShared';
import { Portal } from '../portal/Portal';
import * as Sc from './ContextMenu.styled';

export interface ContextMenuProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The `MenuItem`s to show in the menu. They can have icons, check marks,
	 * shortcuts and submenus.
	 */
	menu: React.ReactNode;
	/**
	 * The area that opens the menu on right click, Shift+F10 or the
	 * ContextMenu key. The keys only work while focus is inside the area, so
	 * give it a focusable child or pass `tabIndex={0}`.
	 *
	 * @default undefined
	 */
	children?: React.ReactNode;
	/**
	 * Whether the menu is open. Pass it to control the component.
	 *
	 * @default undefined
	 */
	open?: boolean;
	/**
	 * Whether the menu starts open when uncontrolled.
	 *
	 * @default false
	 */
	defaultOpen?: boolean;
	/**
	 * Called when the menu opens or closes.
	 *
	 * @default undefined
	 */
	onOpenChange?: (open: boolean) => void;
	/**
	 * Leaves the browser's own context menu in place.
	 *
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Accessible name of the menu.
	 *
	 * @default 'Context menu'
	 */
	menuLabel?: string;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

interface Point {
	x: number;
	y: number;
}

/**
 * Wraps an area and shows a menu at the pointer on right click. Shift+F10
 * and the ContextMenu key open it from the keyboard. The menu closes on
 * Escape, an outside click, scrolling or when an item is chosen, and focus
 * goes back to where it was.
 *
 * @example
 * <ContextMenu
 * 	menu={[
 * 		<MenuItem key="cut" onClick={cut}>Cut</MenuItem>,
 * 		<MenuItem key="copy" onClick={copy}>Copy</MenuItem>,
 * 	]}
 * >
 * 	<Desktop />
 * </ContextMenu>
 */
export const ContextMenu = forwardRef<HTMLDivElement, ContextMenuProps>(
	(
		{
			menu,
			children,
			open,
			defaultOpen = false,
			onOpenChange,
			disabled = false,
			menuLabel = 'Context menu',
			className,
			sx,
			onContextMenu,
			onKeyDown,
			...rest
		},
		ref,
	) => {
		const rootRef = useRef<HTMLDivElement | null>(null);
		const isControlled = open !== undefined;
		const [internalOpen, setInternalOpen] = useState(defaultOpen);
		const isOpen = isControlled ? open : internalOpen;

		// Where the menu was asked for. Without one (opened through the `open`
		// prop) it is placed at the bottom left corner of the trigger area.
		const [point, setPoint] = useState<Point | null>(null);
		const focusFirstItem = useRef(false);

		// Portal mounts its children one commit late, so focus handling keys
		// off the mounted node rather than `isOpen`.
		const [menuElement, setMenuElement] = useState<HTMLDivElement | null>(null);

		const setOpen = (next: boolean) => {
			if (next === isOpen) return;
			// A later open through the `open` prop must not reuse this position.
			if (!next) setPoint(null);
			if (!isControlled) setInternalOpen(next);
			onOpenChange?.(next);
		};

		const openAt = (x: number, y: number, fromKeyboard: boolean) => {
			focusFirstItem.current = fromKeyboard;
			setPoint({ x, y });
			setOpen(true);
		};

		// Runs when the menu mounts and again whenever the point changes, before
		// the browser paints.
		const placeMenu = useCallback(
			(element: HTMLDivElement | null) => {
				setMenuElement(element);
				if (!element) return;

				const anchor = rootRef.current?.getBoundingClientRect();
				let x = point?.x ?? anchor?.left ?? 0;
				let y = point?.y ?? anchor?.bottom ?? 0;
				const { width, height } = element.getBoundingClientRect();

				// Like Windows, open towards the other side when there is no room,
				// then keep whatever still sticks out inside the viewport.
				if (x + width > window.innerWidth) x -= width;
				if (y + height > window.innerHeight) y -= height;
				x = Math.max(0, Math.min(x, window.innerWidth - width));
				y = Math.max(0, Math.min(y, window.innerHeight - height));

				element.style.left = `${x}px`;
				element.style.top = `${y}px`;
			},
			[point],
		);

		useEffect(() => {
			if (!menuElement) return;

			const previous = document.activeElement as HTMLElement | null;
			const first = focusFirstItem.current
				? getMenuItems(menuElement)[0]
				: null;
			(first ?? menuElement).focus();

			return () => previous?.focus?.();
		}, [menuElement]);

		const closeRef = useRef(() => setOpen(false));
		closeRef.current = () => setOpen(false);

		useEffect(() => {
			if (!isOpen || !menuElement) return;

			const close = () => closeRef.current();
			const onKeyDown = (event: KeyboardEvent) => {
				if (event.key === 'Escape') {
					// Escape in a submenu closes only the submenu, which Menu handles.
					const target = event.target as Element | null;
					if (
						menuElement.contains(target) &&
						target?.closest(MENU) !== menuElement
					) {
						return;
					}
					// Keeps an enclosing dialog from closing on the same key press.
					event.stopPropagation();
					close();
				} else if (event.key === 'Tab') {
					close();
				}
			};
			const onMouseDown = (event: MouseEvent) => {
				if (!menuElement.contains(event.target as Node)) close();
			};

			document.addEventListener('keydown', onKeyDown, true);
			document.addEventListener('mousedown', onMouseDown, true);
			window.addEventListener('scroll', close, true);
			window.addEventListener('resize', close);
			window.addEventListener('blur', close);

			return () => {
				document.removeEventListener('keydown', onKeyDown, true);
				document.removeEventListener('mousedown', onMouseDown, true);
				window.removeEventListener('scroll', close, true);
				window.removeEventListener('resize', close);
				window.removeEventListener('blur', close);
			};
		}, [isOpen, menuElement]);

		// React events from the portalled menu bubble to the root as well.
		const isInsideMenu = (target: EventTarget) =>
			!!menuElement?.contains(target as Node);

		const handleContextMenu = (event: React.MouseEvent<HTMLDivElement>) => {
			onContextMenu?.(event);
			if (event.defaultPrevented || disabled) return;
			event.preventDefault();
			// Some browsers follow Shift+F10 with a `contextmenu` event of their
			// own. The key handler has already opened the menu by then.
			if (isInsideMenu(event.target) || (isOpen && event.button !== 2)) return;
			openAt(event.clientX, event.clientY, false);
		};

		const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
			onKeyDown?.(event);
			if (event.defaultPrevented || disabled || isInsideMenu(event.target)) {
				return;
			}
			if (
				event.key === 'ContextMenu' ||
				(event.key === 'F10' && event.shiftKey)
			) {
				event.preventDefault();
				const rect = (event.target as HTMLElement).getBoundingClientRect();
				openAt(rect.left, rect.bottom, true);
			}
		};

		// Menu lays out its direct children, so a fragment has to be unwrapped.
		const items =
			React.isValidElement<{ children?: React.ReactNode }>(menu) &&
			menu.type === React.Fragment
				? menu.props.children
				: menu;

		return (
			// The wrapper is not a control: it catches events from the content
			// inside it, which is what the user focuses and clicks.
			// eslint-disable-next-line jsx-a11y/no-static-element-interactions
			<div
				ref={(node) => {
					rootRef.current = node;
					if (typeof ref === 'function') {
						ref(node);
					} else if (ref) {
						ref.current = node;
					}
				}}
				sx={sx}
				className={classNames('contextmenu-root', className, commonClassNames)}
				{...rest}
				onContextMenu={handleContextMenu}
				onKeyDown={handleKeyDown}
			>
				{children}
				{isOpen && (
					<Portal>
						<Sc.Layer
							ref={placeMenu}
							tabIndex={-1}
							aria-label={menuLabel}
							className="contextmenu-menu"
							onClick={(event) => {
								// An item that prevented default keeps the menu open.
								if (!event.defaultPrevented && findChosenItem(event)) {
									setOpen(false);
								}
							}}
						>
							{items}
						</Sc.Layer>
					</Portal>
				)}
			</div>
		);
	},
);

ContextMenu.displayName = 'ContextMenu';
