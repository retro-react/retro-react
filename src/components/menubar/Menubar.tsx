/** @jsxImportSource theme-ui */
import React, {
	createContext,
	forwardRef,
	useContext,
	useEffect,
	useId,
	useRef,
	useState,
} from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import { Menu } from '../menu';
import {
	findChosenItem,
	getMenuItems,
	isEditable,
	mergeRefs,
	useIsomorphicLayoutEffect,
	withMnemonic,
} from '../menu/menuShared';
import * as Sc from './Menubar.styled';

export interface MenubarProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The top-level menus. Each direct child should be a `MenubarMenu`.
	 *
	 * @default undefined
	 */
	children?: React.ReactNode;
	/**
	 * Where Alt plus a menu's `mnemonic` is listened for. Leave it out to
	 * listen on the whole page. Pass a ref to answer only while focus is
	 * inside that element, or `'window'` to answer only while focus is inside
	 * the closest `Window`, or the menubar's parent element outside a window.
	 * Use a scope when a page has more than one menubar. With a scope and
	 * nothing focused on the page, a menubar answers only if it is the only
	 * one on the page.
	 *
	 * @default undefined
	 */
	mnemonicScope?: React.RefObject<HTMLElement | null> | 'window';
	/**
	 * Where focus goes when a menu closes because an item was chosen.
	 * `'trigger'` focuses the menu title, `'previous'` the element that had
	 * focus before the menubar was entered, and a ref that element. Escape
	 * always returns focus to the menu title.
	 *
	 * @default 'trigger'
	 */
	returnFocus?: 'trigger' | 'previous' | React.RefObject<HTMLElement | null>;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

export interface MenubarMenuProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * Caption of the top-level entry.
	 */
	label: React.ReactNode;
	/**
	 * A letter of `label` to underline. Alt plus that letter opens the menu
	 * while focus is inside the menubar's `mnemonicScope`. Underlining needs
	 * `label` to be a string.
	 *
	 * @default undefined
	 */
	mnemonic?: string;
	/**
	 * Whether the dropdown is open. Pass it to control the menu.
	 *
	 * @default undefined
	 */
	open?: boolean;
	/**
	 * Whether the dropdown starts open when uncontrolled.
	 *
	 * @default false
	 */
	defaultOpen?: boolean;
	/**
	 * Called when the dropdown opens or closes.
	 *
	 * @default undefined
	 */
	onOpenChange?: (open: boolean) => void;
	/**
	 * Greys out the entry and skips it during keyboard navigation.
	 *
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * The `MenuItem`s shown in the dropdown.
	 *
	 * @default undefined
	 */
	children?: React.ReactNode;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

type ItemFocus = 'first' | 'last' | null;

interface MenubarContextValue {
	index: number;
	open: boolean;
	tabbable: boolean;
	/** Index of the open menu, or -1. */
	openIndex: number;
	setOpen: (index: number | null, focus?: ItemFocus) => void;
	setActive: (index: number) => void;
	/** Moves focus after an item was chosen, `trigger` being the menu title. */
	focusAfterChoice: (trigger: HTMLElement | null) => void;
}

const MenubarContext = createContext<MenubarContextValue | null>(null);

const focusItem = (root: HTMLElement | null, which: ItemFocus) => {
	if (!root || !which) return;
	// The first menu in document order is the dropdown, not a submenu.
	const items = getMenuItems(
		root.querySelector<HTMLElement>('.menubarmenu-dropdown [role="menu"]'),
	);
	items[which === 'first' ? 0 : items.length - 1]?.focus();
};

const flattenFragments = (children: React.ReactNode): React.ReactNode[] =>
	React.Children.toArray(children).flatMap((child) =>
		React.isValidElement<{ children?: React.ReactNode }>(child) &&
		child.type === React.Fragment
			? flattenFragments(child.props.children)
			: [child],
	);

/**
 * A horizontal bar of pull-down menus, following the WAI-ARIA menubar
 * pattern. Left and Right move between menus, Down, Enter or Space open
 * one, Escape closes it and returns focus to the bar.
 *
 * @example
 * <Menubar>
 * 	<MenubarMenu label="File" mnemonic="F">
 * 		<MenuItem onClick={create}>New</MenuItem>
 * 		<MenuItem onClick={open}>Open...</MenuItem>
 * 	</MenubarMenu>
 * 	<MenubarMenu label="Edit" mnemonic="E">
 * 		<MenuItem onClick={undo}>Undo</MenuItem>
 * 	</MenubarMenu>
 * </Menubar>
 */
export const Menubar = forwardRef<HTMLDivElement, MenubarProps>(
	(
		{
			children,
			className,
			sx,
			mnemonicScope,
			returnFocus = 'trigger',
			onKeyDown,
			onFocus,
			...rest
		},
		ref,
	) => {
		const rootRef = useRef<HTMLDivElement | null>(null);
		// The element that had focus before focus entered the menubar.
		const previousFocus = useRef<HTMLElement | null>(null);

		const handleFocus = (event: React.FocusEvent<HTMLDivElement>) => {
			onFocus?.(event);
			const from = event.relatedTarget;
			if (from instanceof HTMLElement && !rootRef.current?.contains(from)) {
				previousFocus.current = from;
			}
		};

		const focusAfterChoice = (trigger: HTMLElement | null) => {
			const target =
				returnFocus === 'trigger'
					? trigger
					: returnFocus === 'previous'
						? previousFocus.current
						: returnFocus.current;
			(target?.isConnected ? target : trigger)?.focus();
		};
		const menus = flattenFragments(children).filter(
			(child): child is React.ReactElement<MenubarMenuProps> =>
				React.isValidElement(child),
		);

		const [internalOpen, setInternalOpen] = useState<number | null>(() => {
			const index = menus.findIndex((menu) => menu.props.defaultOpen);
			return index < 0 ? null : index;
		});
		const [activeIndex, setActiveIndex] = useState<number | null>(null);
		const pendingFocus = useRef<ItemFocus>(null);

		const openIndex = menus.findIndex(
			(menu, index) => menu.props.open ?? internalOpen === index,
		);
		const firstEnabled = menus.findIndex((menu) => !menu.props.disabled);
		// The remembered menu may have been disabled or removed since.
		const tabStop =
			activeIndex !== null &&
			menus[activeIndex] &&
			!menus[activeIndex].props.disabled
				? activeIndex
				: firstEnabled;

		const getTriggers = () =>
			Array.from(
				rootRef.current?.querySelectorAll<HTMLButtonElement>(
					'[data-menubar-trigger]',
				) ?? [],
			);

		const setOpen = (next: number | null, focus: ItemFocus = null) => {
			const previous = openIndex < 0 ? null : openIndex;
			if (next === previous) {
				focusItem(rootRef.current, focus);
				return;
			}
			pendingFocus.current = focus;
			if (previous !== null) menus[previous].props.onOpenChange?.(false);
			if (next !== null) menus[next].props.onOpenChange?.(true);
			setInternalOpen(next);
		};

		// The dropdown only exists after the render that opens it.
		useEffect(() => {
			if (openIndex >= 0) focusItem(rootRef.current, pendingFocus.current);
			pendingFocus.current = null;
		}, [openIndex]);

		const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
			onKeyDown?.(event);
			if (event.defaultPrevented) return;

			const target = event.target as HTMLElement;
			const enabled = getTriggers().filter((trigger) => !trigger.disabled);
			const current = enabled.findIndex((trigger) =>
				trigger.parentElement?.contains(target),
			);
			if (current < 0) return;

			const trigger = enabled[current];
			const onTrigger = target === trigger;
			const indexOf = (element: HTMLElement) =>
				Number(element.dataset['index']);

			const moveTo = (position: number) => {
				const next = enabled[(position + enabled.length) % enabled.length];
				next.focus();
				if (openIndex >= 0) setOpen(indexOf(next), onTrigger ? null : 'first');
			};

			switch (event.key) {
				case 'ArrowRight':
					event.preventDefault();
					moveTo(current + 1);
					break;
				case 'ArrowLeft':
					event.preventDefault();
					moveTo(current - 1);
					break;
				case 'Home':
				case 'End':
					event.preventDefault();
					if (onTrigger) {
						moveTo(event.key === 'Home' ? 0 : enabled.length - 1);
					} else {
						focusItem(rootRef.current, event.key === 'Home' ? 'first' : 'last');
					}
					break;
				case 'ArrowDown':
				case 'Enter':
				case ' ':
					if (onTrigger) {
						event.preventDefault();
						setOpen(indexOf(trigger), 'first');
					}
					break;
				case 'ArrowUp':
					if (onTrigger) {
						event.preventDefault();
						setOpen(indexOf(trigger), 'last');
					}
					break;
				case 'Escape':
					if (openIndex >= 0) {
						event.preventDefault();
						// Keeps an enclosing Modal from closing on the same key.
						event.stopPropagation();
						trigger.focus();
						setOpen(null);
					}
					break;
				case 'Tab':
					// Tab then continues from the menubar, not from wherever the
					// unmounted item leaves focus.
					if (openIndex >= 0) trigger.focus();
					setOpen(null);
					break;
			}
		};

		// Document listeners read the latest render through this ref.
		const documentHandlers = useRef({
			mouseDown: (_event: MouseEvent) => {},
			keyDown: (_event: KeyboardEvent) => {},
		});

		documentHandlers.current = {
			mouseDown: (event) => {
				if (
					openIndex >= 0 &&
					!rootRef.current?.contains(event.target as Node)
				) {
					setOpen(null);
				}
			},
			keyDown: (event) => {
				if (!event.altKey || event.ctrlKey || event.metaKey) return;
				// Alt (Option) and AltGr type characters in text fields.
				if (event.getModifierState('AltGraph') || isEditable(event.target)) {
					return;
				}
				// Without a scope the whole page is listened on, as in 2.0.0.
				const target = event.target as Node | null;
				if (mnemonicScope) {
					if (!target || target === document.body || target === document) {
						// Nothing has focus, so no window can claim the key.
						if (document.querySelectorAll('.menubar-root').length > 1) {
							return;
						}
					} else {
						const root = rootRef.current;
						const scope =
							mnemonicScope === 'window'
								? (root?.closest('.window-root') ?? root?.parentElement)
								: mnemonicScope.current;
						if (!scope?.contains(target)) return;
					}
				}
				const index = menus.findIndex(({ props }) => {
					if (!props.mnemonic || props.disabled) return false;
					const letter = props.mnemonic.toLowerCase();
					return (
						event.key.toLowerCase() === letter ||
						// Alt changes the typed character on macOS.
						event.code === `Key${letter.toUpperCase()}`
					);
				});
				if (index < 0) return;
				event.preventDefault();
				getTriggers()
					.find((trigger) => Number(trigger.dataset['index']) === index)
					?.focus();
				setOpen(index, 'first');
			},
		};

		useEffect(() => {
			const onMouseDown = (event: MouseEvent) =>
				documentHandlers.current.mouseDown(event);
			const onKeyDown = (event: KeyboardEvent) =>
				documentHandlers.current.keyDown(event);
			document.addEventListener('mousedown', onMouseDown);
			document.addEventListener('keydown', onKeyDown);
			return () => {
				document.removeEventListener('mousedown', onMouseDown);
				document.removeEventListener('keydown', onKeyDown);
			};
		}, []);

		return (
			<Sc.Menubar
				ref={mergeRefs(rootRef, ref)}
				role="menubar"
				sx={sx}
				className={classNames('menubar-root', className, commonClassNames)}
				{...rest}
				onKeyDown={handleKeyDown}
				onFocus={handleFocus}
			>
				{menus.map((menu, index) => (
					<MenubarContext.Provider
						key={menu.key ?? index}
						value={{
							index,
							open: index === openIndex,
							tabbable: index === tabStop,
							openIndex,
							setOpen,
							setActive: setActiveIndex,
							focusAfterChoice,
						}}
					>
						{menu}
					</MenubarContext.Provider>
				))}
			</Sc.Menubar>
		);
	},
);

Menubar.displayName = 'Menubar';

/**
 * One pull-down menu of a `Menubar`. Its children are the `MenuItem`s of
 * the dropdown.
 */
export const MenubarMenu = forwardRef<HTMLDivElement, MenubarMenuProps>(
	(
		{
			label,
			mnemonic,
			disabled = false,
			// Read by Menubar from the element's props.
			open: _open,
			defaultOpen: _defaultOpen,
			onOpenChange: _onOpenChange,
			children,
			className,
			sx,
			...rest
		},
		ref,
	) => {
		const context = useContext(MenubarContext);
		const triggerId = useId();
		const triggerRef = useRef<HTMLButtonElement>(null);

		if (!context) {
			throw new Error('MenubarMenu must be rendered inside a Menubar');
		}
		const {
			index,
			open,
			tabbable,
			openIndex,
			setOpen,
			setActive,
			focusAfterChoice,
		} = context;

		// Fixed positioning keeps the dropdown from being clipped by a scrolling
		// ancestor such as a Window body.
		const dropdownRef = useRef<HTMLDivElement>(null);
		useIsomorphicLayoutEffect(() => {
			if (!open) return;
			const place = () => {
				const rect = triggerRef.current?.getBoundingClientRect();
				const dropdown = dropdownRef.current;
				if (!rect || !dropdown) return;
				// A transformed ancestor, such as a Modal, becomes the origin of
				// fixed elements inside it, so measure where 0,0 really lands.
				dropdown.style.position = 'fixed';
				dropdown.style.top = '0px';
				dropdown.style.left = '0px';
				const origin = dropdown.getBoundingClientRect();
				dropdown.style.top = `${rect.bottom - origin.top}px`;
				dropdown.style.left = `${rect.left - origin.left}px`;
			};
			place();
			window.addEventListener('scroll', place, true);
			window.addEventListener('resize', place);
			return () => {
				window.removeEventListener('scroll', place, true);
				window.removeEventListener('resize', place);
			};
		}, [open]);

		return (
			<Sc.MenubarMenu
				ref={ref}
				role="none"
				sx={sx}
				className={classNames('menubarmenu-root', className, commonClassNames)}
				{...rest}
			>
				<Sc.Trigger
					ref={triggerRef}
					id={triggerId}
					type="button"
					role="menuitem"
					aria-haspopup="menu"
					aria-expanded={open}
					aria-keyshortcuts={
						mnemonic ? `Alt+${mnemonic.toUpperCase()}` : undefined
					}
					data-menubar-trigger=""
					data-index={index}
					disabled={disabled}
					tabIndex={tabbable ? 0 : -1}
					className="menubarmenu-trigger"
					onClick={() => {
						// Safari does not focus a button when it is clicked.
						triggerRef.current?.focus();
						setOpen(open ? null : index);
					}}
					onFocus={() => setActive(index)}
					onMouseEnter={() => {
						if (openIndex < 0 || open) return;
						triggerRef.current?.focus();
						setOpen(index);
					}}
				>
					{withMnemonic(label, mnemonic)}
				</Sc.Trigger>
				{open && (
					<Sc.Dropdown ref={dropdownRef} className="menubarmenu-dropdown">
						<Menu
							separators={false}
							aria-labelledby={triggerId}
							onClick={(event) => {
								// An item that prevented default keeps the menu open.
								if (event.defaultPrevented || !findChosenItem(event)) return;
								focusAfterChoice(triggerRef.current);
								setOpen(null);
							}}
						>
							{children}
						</Menu>
					</Sc.Dropdown>
				)}
			</Sc.MenubarMenu>
		);
	},
);

MenubarMenu.displayName = 'MenubarMenu';
