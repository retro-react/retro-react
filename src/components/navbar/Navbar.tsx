/** @jsxImportSource theme-ui */
import React, {
	Children,
	cloneElement,
	forwardRef,
	useEffect,
	useId,
	useRef,
	useState,
} from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './Navbar.styled';

export type NavbarVariant = 'default' | 'menu-bar' | 'status-bar';

export interface NavbarProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The visual variant of the Navbar.
	 * - default: Standard Windows 95 application bar
	 * - menu-bar: Top menu bar with Windows 95 styling
	 * - status-bar: Bottom status bar styling
	 *
	 * @default 'default'
	 */
	variant?: NavbarVariant;
	/**
	 * The items of the Navbar.
	 */
	children: React.ReactNode;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

export interface NavItemProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The content of the NavItem.
	 */
	children: React.ReactNode;
	/**
	 * @internal The variant of the NavItem.
	 */
	_internalVariant?: NavbarVariant;
	/**
	 * @internal On click handler for the NavItem.
	 */
	_internalOnClick?: () => void;
	/**
	 * On click handler for the NavItem.
	 */
	onClick?: React.MouseEventHandler<HTMLSpanElement>;
}

/**
 * A navigation bar. The `variant` prop switches between a top app bar, a
 * dropdown menu bar and a bottom status strip.
 *
 * @example
 * <Navbar variant="menu-bar">
 * 	<NavItem>File</NavItem>
 * 	<NavItem>Edit</NavItem>
 * 	<NavItem>View</NavItem>
 * </Navbar>
 */
export const Navbar = forwardRef<HTMLDivElement, NavbarProps>(
	({ variant = 'default', children, className, id, sx, ...rest }, ref) => {
		const [open, setOpen] = useState(false);
		const menuId = `navbar-menu-${useId()}`;
		const containerRef = useRef<HTMLDivElement | null>(null);
		const toggleMenu = () => {
			setOpen((prev) => !prev);
		};
		const closeMenuIfOpen = () => {
			setOpen((prev) => (prev ? false : prev));
		};

		useEffect(() => {
			if (!open) return;

			const handleKeyDown = (event: KeyboardEvent) => {
				if (event.key === 'Escape') {
					setOpen(false);
				}
			};

			const handleClickOutside = (event: MouseEvent) => {
				if (
					containerRef.current &&
					!containerRef.current.contains(event.target as Node)
				) {
					setOpen(false);
				}
			};

			document.addEventListener('keydown', handleKeyDown);
			document.addEventListener('mousedown', handleClickOutside);

			return () => {
				document.removeEventListener('keydown', handleKeyDown);
				document.removeEventListener('mousedown', handleClickOutside);
			};
		}, [open]);

		const NavLogoElement = Children.toArray(children).find(
			(child) => (child as React.ReactElement).type === NavLogo,
		);
		const NavItemsElements = Children.toArray(children).filter(
			(child) => (child as React.ReactElement).type !== NavLogo,
		);

		return (
			<Sc.NavbarContainer
				$variant={variant}
				ref={(node: HTMLDivElement | null) => {
					containerRef.current = node;
					if (typeof ref === 'function') {
						ref(node);
					} else if (ref) {
						ref.current = node;
					}
				}}
				id={id}
				sx={sx}
				className={classNames('navbar-root', className, commonClassNames)}
				{...rest}
			>
				{NavLogoElement}
				{NavItemsElements.length > 0 && (
					<Sc.HamburgerMenu
						type="button"
						onClick={toggleMenu}
						className="navbar-hamburger"
						$open={open}
						$variant={variant}
						aria-label="Menu"
						aria-controls={menuId}
						aria-expanded={open}
					/>
				)}
				<Sc.NavbarItemsContainer
					$variant={variant}
					$open={open}
					className="navbar-items"
					id={menuId}
				>
					{Children.map(NavItemsElements, (child, index) => {
						return (
							<Sc.NavbarItemWrapper key={`navbar-item-${index}`}>
								{cloneElement(child as React.ReactElement<any>, {
									_internalVariant: variant,
									_internalOnClick: closeMenuIfOpen,
								})}
							</Sc.NavbarItemWrapper>
						);
					})}
				</Sc.NavbarItemsContainer>
			</Sc.NavbarContainer>
		);
	},
);

Navbar.displayName = 'Navbar';

/**
 * NavItem is used inside Navbar to represent an individual navigation item.
 * It can contain any sort of children components, typically anchor (<a>) tags.
 *
 * @example
 * <Navbar>
 * 	<NavItem><a href="#">Home</a></NavItem>
 * 	<NavItem><a href="#">About</a></NavItem>
 * 	<NavItem><a href="#">Contact</a></NavItem>
 * </Navbar>
 */
export const NavItem = forwardRef<HTMLSpanElement, NavItemProps>(
	(
		{
			children,
			className,
			_internalVariant = 'default',
			_internalOnClick,
			onClick,
			id,
			...rest
		},
		ref,
	) => {
		return (
			<Sc.NavItem
				ref={ref}
				id={id}
				className={classNames('navbar-item', className)}
				$variant={_internalVariant}
				{...rest}
				onClick={(e) => {
					onClick?.(e);
					if (e.defaultPrevented) return;
					_internalOnClick?.();
				}}
			>
				{children}
			</Sc.NavItem>
		);
	},
);

NavItem.displayName = 'NavItem';

export interface NavLogoProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The content of the NavLogo.
	 * Typically an image or text.
	 *
	 * @default undefined
	 */
	children: React.ReactNode;
}

/**
 * The logo or product name at the start of a `Navbar`. It stays visible when
 * the other items collapse behind the hamburger button.
 */
export const NavLogo = forwardRef<HTMLDivElement, NavLogoProps>(
	({ children, id, className, ...rest }, ref) => {
		const logoId = `retro-navbar-logo-${useId()}`;

		return (
			<Sc.NavbarLogoContainer
				ref={ref}
				id={id ?? logoId}
				className={classNames('navbar-logo', className)}
				{...rest}
			>
				{children}
			</Sc.NavbarLogoContainer>
		);
	},
);

NavLogo.displayName = 'NavLogo';

export interface NavMenuProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The label for the menu trigger
	 */
	label: string;
	/**
	 * Menu items to be displayed in the dropdown
	 */
	children: React.ReactNode;
	/**
	 * @internal The variant of the NavMenu
	 */
	_internalVariant?: NavbarVariant;
	/**
	 * @internal Injected by Navbar. Unused here, kept off the DOM.
	 */
	_internalOnClick?: () => void;
}

/**
 * A dropdown menu inside a Navbar, for Windows 95 style menu bars.
 *
 * @example
 * <Navbar variant="menu-bar">
 * 	<NavMenu label="File">
 * 		<MenuItem>New</MenuItem>
 * 		<MenuItem>Open</MenuItem>
 * 		<MenuItem>Save</MenuItem>
 * 	</NavMenu>
 * </Navbar>
 */
export const NavMenu = forwardRef<HTMLDivElement, NavMenuProps>(
	(
		{
			label,
			children,
			className,
			_internalVariant = 'default',

			_internalOnClick,
			onMouseLeave,
			onBlur,
			onKeyDown,
			...rest
		},
		ref,
	) => {
		const [isOpen, setIsOpen] = useState(false);
		const dropdownId = useId();
		const triggerRef = useRef<HTMLButtonElement>(null);

		return (
			<Sc.NavMenuContainer
				ref={ref}
				className={classNames('nav-menu', className)}
				{...rest}
				onMouseLeave={(event) => {
					onMouseLeave?.(event);
					if (event.defaultPrevented) return;
					setIsOpen(false);
				}}
				onBlur={(event) => {
					onBlur?.(event);
					if (event.defaultPrevented) return;
					if (!event.currentTarget.contains(event.relatedTarget)) {
						setIsOpen(false);
					}
				}}
				onKeyDown={(event) => {
					onKeyDown?.(event);
					if (event.defaultPrevented) return;
					if (event.key === 'Escape' && isOpen) {
						// Keeps an enclosing Modal or Window from closing on the same
						// key press.
						event.stopPropagation();
						// The dropdown unmounts and would take focus with it.
						if (event.target !== triggerRef.current) {
							triggerRef.current?.focus();
						}
						setIsOpen(false);
					}
				}}
			>
				<Sc.NavMenuTrigger
					ref={triggerRef}
					type="button"
					className="nav-menu-trigger"
					$variant={_internalVariant}
					$isOpen={isOpen}
					aria-haspopup="true"
					aria-expanded={isOpen}
					aria-controls={isOpen ? dropdownId : undefined}
					onClick={() => setIsOpen(!isOpen)}
					onMouseEnter={() =>
						_internalVariant === 'menu-bar' && setIsOpen(true)
					}
				>
					{label}
				</Sc.NavMenuTrigger>
				{isOpen && (
					<Sc.NavMenuDropdown id={dropdownId} $variant={_internalVariant}>
						{children}
					</Sc.NavMenuDropdown>
				)}
			</Sc.NavMenuContainer>
		);
	},
);

NavMenu.displayName = 'NavMenu';
