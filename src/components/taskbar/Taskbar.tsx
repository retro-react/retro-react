/** @jsxImportSource theme-ui */
import {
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
import { useSubmenuItem } from '../menu/Menu';
import {
	findChosenItem,
	FocusReturn,
	getMenuItems,
	handleMenuKeyDown,
	MenuLevelContext,
	mergeRefs,
	useMenuLevel,
} from '../menu/menuShared';
import * as Sc from './Taskbar.styled';

export type TaskbarPosition = 'fixed' | 'absolute' | 'static';

export interface TaskbarProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * How the bar is docked to the bottom edge.
	 * - fixed: bottom of the viewport
	 * - absolute: bottom of the nearest positioned ancestor
	 * - static: stays in normal document flow
	 *
	 * @default 'fixed'
	 */
	position?: TaskbarPosition;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * The Windows 95 taskbar. Holds a `StartMenu` or `StartButton`,
 * `TaskbarButton`s for open windows and a `TaskbarTray`.
 *
 * @example
 * <Taskbar>
 * 	<StartMenu banner="Retro 98">
 * 		<StartMenuItem>Programs</StartMenuItem>
 * 	</StartMenu>
 * 	<TaskbarButton active>Notepad</TaskbarButton>
 * 	<TaskbarTray>
 * 		<TaskbarClock />
 * 	</TaskbarTray>
 * </Taskbar>
 */
export const Taskbar = forwardRef<HTMLDivElement, TaskbarProps>(
	({ className, children, position = 'fixed', sx, ...rest }, ref) => (
		<Sc.Taskbar
			ref={ref}
			sx={sx}
			$position={position}
			className={classNames('taskbar-root', className, commonClassNames)}
			{...rest}
		>
			{children}
		</Sc.Taskbar>
	),
);

Taskbar.displayName = 'Taskbar';

export interface StartButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	/**
	 * Optional 16px icon shown before the label.
	 *
	 * @default undefined
	 */
	icon?: React.ReactNode;
	/**
	 * The button label.
	 *
	 * @default 'Start'
	 */
	children?: React.ReactNode;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * The raised Start button. Use it on its own for a custom popup, or use
 * `StartMenu`, which renders one and wires it to a menu.
 */
export const StartButton = forwardRef<HTMLButtonElement, StartButtonProps>(
	({ className, children = 'Start', icon, sx, ...rest }, ref) => (
		<Sc.StartButton
			ref={ref}
			type="button"
			sx={sx}
			className={classNames('startbutton-root', className, commonClassNames)}
			{...rest}
		>
			{icon && (
				<Sc.ButtonIcon className="startbutton-icon" aria-hidden="true">
					{icon}
				</Sc.ButtonIcon>
			)}
			{children}
		</Sc.StartButton>
	),
);

StartButton.displayName = 'StartButton';

const StartMenuContext = createContext<(() => void) | null>(null);

export interface StartMenuProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * `StartMenuItem` and `StartMenuSeparator` elements.
	 */
	children?: React.ReactNode;
	/**
	 * Label of the Start button.
	 *
	 * @default 'Start'
	 */
	label?: React.ReactNode;
	/**
	 * Optional 16px icon for the Start button.
	 *
	 * @default undefined
	 */
	icon?: React.ReactNode;
	/**
	 * Text for the vertical banner on the left side of the menu.
	 *
	 * @default undefined
	 */
	banner?: React.ReactNode;
	/**
	 * Controlled open state.
	 *
	 * @default undefined
	 */
	open?: boolean;
	/**
	 * Initial open state when uncontrolled.
	 *
	 * @default false
	 */
	defaultOpen?: boolean;
	/**
	 * Fires when the menu wants to open or close.
	 *
	 * @default undefined
	 */
	onOpenChange?: (open: boolean) => void;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * A Start button with the menu that pops up above it. Arrow keys move through
 * the items, Escape, an outside click or picking an item closes the menu.
 * A `StartMenuItem` with a `submenu` opens it to the side, the way Programs
 * and Settings do.
 *
 * @example
 * <StartMenu banner="Retro 98">
 * 	<StartMenuItem icon={<ProgramsIcon />}>Programs</StartMenuItem>
 * 	<StartMenuSeparator />
 * 	<StartMenuItem onClick={shutDown}>Shut Down...</StartMenuItem>
 * </StartMenu>
 */
export const StartMenu = forwardRef<HTMLDivElement, StartMenuProps>(
	(
		{
			className,
			children,
			label = 'Start',
			icon,
			banner,
			open,
			defaultOpen = false,
			onOpenChange,
			sx,
			onKeyDown,
			...rest
		},
		ref,
	) => {
		const baseId = useId();
		const buttonId = `${baseId}-button`;
		const menuId = `${baseId}-menu`;

		const [internalOpen, setInternalOpen] = useState(defaultOpen);
		const isOpen = open ?? internalOpen;

		const rootRef = useRef<HTMLDivElement | null>(null);
		const buttonRef = useRef<HTMLButtonElement>(null);
		const menuRef = useRef<HTMLUListElement>(null);
		const level = useMenuLevel();
		// Where focus goes once the menu has rendered. Stays null when the menu
		// is open on mount so it does not steal focus from the page.
		const focusOnOpenRef = useRef<'first' | 'last' | 'menu' | null>(null);
		const wasOpenRef = useRef(isOpen);

		const setOpen = (next: boolean) => {
			if (open === undefined) setInternalOpen(next);
			onOpenChange?.(next);
		};
		const setOpenRef = useRef(setOpen);
		setOpenRef.current = setOpen;

		const getItems = () => getMenuItems(menuRef.current);

		const closeAndRestoreFocus = () => {
			setOpen(false);
			buttonRef.current?.focus();
		};

		useEffect(() => {
			const opened = isOpen && !wasOpenRef.current;
			wasOpenRef.current = isOpen;
			if (!isOpen) return;
			// Opened through the `open` prop after mount, for example by a
			// keyboard shortcut: focus goes to the first item as it would from
			// the keyboard.
			const target = focusOnOpenRef.current ?? (opened ? 'first' : null);
			focusOnOpenRef.current = null;
			if (target === 'menu') {
				menuRef.current?.focus();
			} else if (target) {
				const items = getItems();
				items[target === 'first' ? 0 : items.length - 1]?.focus();
			}
		}, [isOpen]);

		useEffect(() => {
			if (!isOpen) return;
			const handleMouseDown = (event: MouseEvent) => {
				if (!rootRef.current?.contains(event.target as Node)) {
					setOpenRef.current(false);
				}
			};
			document.addEventListener('mousedown', handleMouseDown);
			return () => document.removeEventListener('mousedown', handleMouseDown);
		}, [isOpen]);

		const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
			onKeyDown?.(event);
			if (event.defaultPrevented) return;

			if (!isOpen) {
				if (
					event.target === buttonRef.current &&
					(event.key === 'ArrowDown' || event.key === 'ArrowUp')
				) {
					event.preventDefault();
					focusOnOpenRef.current = event.key === 'ArrowUp' ? 'last' : 'first';
					setOpen(true);
				}
				return;
			}

			switch (event.key) {
				case 'Escape':
					event.preventDefault();
					event.stopPropagation();
					closeAndRestoreFocus();
					break;
				case 'Tab':
					// Focus goes back to Start first so Tab continues from there.
					closeAndRestoreFocus();
					break;
				default:
					handleMenuKeyDown(event, menuRef.current, null, level);
			}
		};

		return (
			<Sc.StartMenu
				ref={mergeRefs(rootRef, ref)}
				sx={sx}
				data-state={isOpen ? 'open' : 'closed'}
				className={classNames('startmenu-root', className, commonClassNames)}
				{...rest}
				onKeyDown={handleKeyDown}
			>
				<StartButton
					ref={buttonRef}
					id={buttonId}
					icon={icon}
					aria-haspopup="menu"
					aria-expanded={isOpen}
					aria-controls={isOpen ? menuId : undefined}
					onClick={(event) => {
						// detail is 0 when the click comes from Enter or Space.
						focusOnOpenRef.current = event.detail === 0 ? 'first' : 'menu';
						setOpen(!isOpen);
					}}
				>
					{label}
				</StartButton>
				{isOpen && (
					<Sc.StartMenuPopup className="startmenu-popup">
						{banner && (
							<Sc.StartMenuBanner
								className="startmenu-banner"
								aria-hidden="true"
							>
								{banner}
							</Sc.StartMenuBanner>
						)}
						<Sc.StartMenuList
							ref={menuRef}
							id={menuId}
							role="menu"
							aria-labelledby={buttonId}
							tabIndex={-1}
							className="startmenu-list"
							onClick={(event) => {
								// Items of a submenu close the Start menu too. A
								// StartMenuItem closes it itself.
								const item = findChosenItem(event);
								if (
									item &&
									!event.defaultPrevented &&
									!item.classList.contains('startmenuitem-root')
								) {
									closeAndRestoreFocus();
								}
							}}
						>
							<MenuLevelContext.Provider value={level}>
								<StartMenuContext.Provider value={closeAndRestoreFocus}>
									{children}
								</StartMenuContext.Provider>
							</MenuLevelContext.Provider>
						</Sc.StartMenuList>
						<FocusReturn container={menuRef} to={buttonRef} />
					</Sc.StartMenuPopup>
				)}
			</Sc.StartMenu>
		);
	},
);

StartMenu.displayName = 'StartMenu';

export interface StartMenuItemProps extends React.LiHTMLAttributes<HTMLLIElement> {
	/**
	 * Icon shown before the label, up to 32px.
	 *
	 * @default undefined
	 */
	icon?: React.ReactNode;
	/**
	 * Greys out the item and blocks activation.
	 *
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * The items of a submenu, usually `MenuItem`s with 16px icons. The item
	 * then shows an arrow and opens the submenu on hover, click, Right or
	 * Enter instead of closing the Start menu.
	 *
	 * @default undefined
	 */
	submenu?: React.ReactNode;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * One entry in a `StartMenu`. Picking it closes the menu unless `onClick`
 * calls `event.preventDefault()` or the item has a `submenu`.
 *
 * @example
 * <StartMenuItem
 * 	icon={<ProgramsIcon />}
 * 	submenu={<MenuItem icon={<NotepadIcon />}>Notepad</MenuItem>}
 * >
 * 	Programs
 * </StartMenuItem>
 */
export const StartMenuItem = forwardRef<HTMLLIElement, StartMenuItemProps>(
	(
		{
			className,
			children,
			id,
			icon,
			disabled = false,
			submenu,
			sx,
			onClick,
			onMouseEnter,
			onMouseLeave,
			...rest
		},
		ref,
	) => {
		const closeMenu = useContext(StartMenuContext);
		const sub = useSubmenuItem({ id, submenu, disabled });

		return (
			<>
				<Sc.StartMenuItem
					ref={mergeRefs(sub.anchorRef, ref)}
					id={sub.itemId}
					sx={sx}
					role="menuitem"
					tabIndex={-1}
					{...sub.ariaProps}
					aria-disabled={disabled || undefined}
					className={classNames(
						'startmenuitem-root',
						className,
						commonClassNames,
					)}
					{...rest}
					onClick={(event) => {
						if (disabled) return;
						onClick?.(event);
						if (event.defaultPrevented) return;
						if (sub.hasSubmenu) sub.openSubmenu(event);
						else closeMenu?.();
					}}
					onMouseEnter={(event) => {
						onMouseEnter?.(event);
						if (event.defaultPrevented) return;
						sub.onMouseEnter();
						// Moves the highlight with the pointer so that hover and
						// keyboard focus never mark two items at once.
						if (!disabled) event.currentTarget.focus();
					}}
					onMouseLeave={(event) => {
						onMouseLeave?.(event);
						sub.onMouseLeave();
					}}
				>
					<Sc.StartMenuItemIcon
						className="startmenuitem-icon"
						aria-hidden="true"
					>
						{icon}
					</Sc.StartMenuItemIcon>
					{children}
					{sub.hasSubmenu && (
						<Sc.StartMenuArrow shape="arrow" disabled={disabled} />
					)}
				</Sc.StartMenuItem>
				{sub.submenuElement}
			</>
		);
	},
);

StartMenuItem.displayName = 'StartMenuItem';

export interface StartMenuSeparatorProps extends React.LiHTMLAttributes<HTMLLIElement> {
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * Etched line between groups of `StartMenuItem`s.
 */
export const StartMenuSeparator = forwardRef<
	HTMLLIElement,
	StartMenuSeparatorProps
>(({ className, sx, ...rest }, ref) => (
	<Sc.StartMenuSeparator
		ref={ref}
		sx={sx}
		role="separator"
		className={classNames(
			'startmenuseparator-root',
			className,
			commonClassNames,
		)}
		{...rest}
	/>
));

StartMenuSeparator.displayName = 'StartMenuSeparator';

export interface TaskbarButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	/**
	 * Marks the button as the active window. It stays pressed in.
	 *
	 * @default false
	 */
	active?: boolean;
	/**
	 * Optional 16px icon shown before the label.
	 *
	 * @default undefined
	 */
	icon?: React.ReactNode;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * A window button on the taskbar. Long labels are cut off with an ellipsis.
 */
export const TaskbarButton = forwardRef<HTMLButtonElement, TaskbarButtonProps>(
	({ className, children, active = false, icon, sx, ...rest }, ref) => (
		<Sc.TaskbarButton
			ref={ref}
			type="button"
			sx={sx}
			aria-pressed={active}
			className={classNames('taskbarbutton-root', className, commonClassNames)}
			{...rest}
		>
			{icon && (
				<Sc.ButtonIcon className="taskbarbutton-icon" aria-hidden="true">
					{icon}
				</Sc.ButtonIcon>
			)}
			<Sc.TaskbarButtonLabel className="taskbarbutton-label">
				{children}
			</Sc.TaskbarButtonLabel>
		</Sc.TaskbarButton>
	),
);

TaskbarButton.displayName = 'TaskbarButton';

export interface TaskbarTrayProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * The sunken notification area at the far end of the taskbar.
 */
export const TaskbarTray = forwardRef<HTMLDivElement, TaskbarTrayProps>(
	({ className, children, sx, ...rest }, ref) => (
		<Sc.TaskbarTray
			ref={ref}
			sx={sx}
			className={classNames('taskbartray-root', className, commonClassNames)}
			{...rest}
		>
			{children}
		</Sc.TaskbarTray>
	),
);

TaskbarTray.displayName = 'TaskbarTray';

export interface TaskbarClockProps extends React.TimeHTMLAttributes<HTMLTimeElement> {
	/**
	 * A fixed time to show. Leave it out for a live clock.
	 *
	 * @default undefined
	 */
	date?: Date;
	/**
	 * Turns the date into the text to show.
	 *
	 * @default hours and minutes in the user's locale
	 */
	format?: (date: Date) => string;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

const formatTime = (date: Date) =>
	date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

/**
 * The taskbar clock. Shows the current time and updates on each new minute.
 */
export const TaskbarClock = forwardRef<HTMLTimeElement, TaskbarClockProps>(
	({ className, date, format = formatTime, sx, ...rest }, ref) => {
		// Starts empty so the server and the first client render match.
		const [now, setNow] = useState<Date | null>(null);
		const isLive = date === undefined;

		useEffect(() => {
			if (!isLive) return;
			let timer: ReturnType<typeof setTimeout>;
			const tick = () => {
				setNow(new Date());
				timer = setTimeout(tick, 60000 - (Date.now() % 60000));
			};
			tick();
			return () => clearTimeout(timer);
		}, [isLive]);

		const candidate = date ?? now;
		// An invalid Date would throw in toISOString.
		const shown =
			candidate && !Number.isNaN(candidate.getTime()) ? candidate : null;

		return (
			<Sc.TaskbarClock
				ref={ref}
				sx={sx}
				dateTime={shown?.toISOString()}
				className={classNames('taskbarclock-root', className, commonClassNames)}
				{...rest}
			>
				{shown ? format(shown) : ' '}
			</Sc.TaskbarClock>
		);
	},
);

TaskbarClock.displayName = 'TaskbarClock';
