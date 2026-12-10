/** @jsxImportSource theme-ui */
import styled from '@emotion/styled';
import { forwardRef, useContext, useId, useRef } from 'react';
import React from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './Menu.styled';
import {
	FocusReturn,
	getMenuItems,
	handleMenuKeyDown,
	MenuLevelContext,
	mergeRefs,
	SubmenuCloseContext,
	useIsomorphicLayoutEffect,
	useMenuLevel,
	withMnemonic,
} from './menuShared';

/**
 * Properties for `Menu` component
 */
export interface MenuProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * Children elements, ideally MenuItem components.
	 */
	children?: React.ReactNode;
	/**
	 * Draws a separator line between every pair of items. Leave it off and
	 * place `MenuSeparator` yourself to group items the way Windows menus do.
	 *
	 * @default false
	 */
	separators?: boolean;
	/**
	 * Theme-ui styling properties
	 *
	 * @example { backgroundColor: 'primary', ':hover': { backgroundColor: 'secondary' } }
	 */
	sx?: ThemeUICSSObject;
}

/**
 * Properties for `MenuItem` component
 */
export interface MenuItemProps extends React.LiHTMLAttributes<HTMLLIElement> {
	/**
	 * Greys out the item and disables click and keyboard activation.
	 *
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Key combination shown at the right edge, such as "Ctrl+S". It is only
	 * a label: handle the keys yourself, and pass `aria-keyshortcuts` to
	 * announce them.
	 *
	 * @default undefined
	 */
	shortcut?: React.ReactNode;
	/**
	 * Makes the item a check box item (`menuitemcheckbox`) and draws a check
	 * mark in front of it when true. With `radio` it draws a bullet instead.
	 *
	 * @default undefined
	 */
	checked?: boolean;
	/**
	 * Makes the item one choice of a group (`menuitemradio`). `checked`
	 * draws the bullet.
	 *
	 * @default false
	 */
	radio?: boolean;
	/**
	 * A 16px icon in the left margin. Every item of the menu then leaves room
	 * for one.
	 *
	 * @default undefined
	 */
	icon?: React.ReactNode;
	/**
	 * Access key. The first matching letter of a text label is underlined,
	 * and pressing the letter while the menu is open chooses the item.
	 *
	 * @default undefined
	 */
	mnemonic?: string;
	/**
	 * The items of a submenu. The item then shows an arrow and opens the
	 * submenu on hover, click, Right or Enter. Left or Escape closes it.
	 *
	 * @default undefined
	 */
	submenu?: React.ReactNode;
	/**
	 * Theme-ui styling properties
	 *
	 * @example { backgroundColor: 'primary', ':hover': { backgroundColor: 'secondary' } }
	 */
	sx?: ThemeUICSSObject;
}

const flatten = (children: React.ReactNode): React.ReactNode[] =>
	React.Children.toArray(children).flatMap((child) =>
		React.isValidElement<{ children?: React.ReactNode }>(child) &&
		child.type === React.Fragment
			? flatten(child.props.children)
			: [child],
	);

/**
 * Menu component for displaying a list of items. Can be used for navigation or dropdowns. Uses the `Menu` and `MenuItem` components for implementation.
 *
 * Up and Down move between the enabled items and wrap around, Home and End
 * jump to the first and last one, Enter and Space activate the focused item.
 * A letter chooses the item with that `mnemonic`, or else focuses the next
 * item starting with it. Right opens a submenu, and inside a submenu Left
 * and Escape close it.
 *
 * @example
 * <Menu>
 * 	<MenuItem>Item 1</MenuItem>
 * 	<MenuItem>Item 2</MenuItem>
 * 	<MenuItem>Item 3</MenuItem>
 * </Menu>
 */
export const Menu = forwardRef<HTMLDivElement, MenuProps>(
	(
		{ id, sx, className, children, separators = false, onKeyDown, ...rest },
		ref,
	) => {
		const menuRef = useRef<HTMLDivElement | null>(null);
		const closeLevel = useContext(SubmenuCloseContext);

		const items = flatten(children);
		const level = useMenuLevel(
			items.some(
				(child) =>
					React.isValidElement<{ icon?: React.ReactNode }>(child) &&
					child.props.icon != null,
			),
		);

		const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
			onKeyDown?.(event);
			if (event.defaultPrevented) return;
			handleMenuKeyDown(event, menuRef.current, closeLevel, level);
		};

		const firstEnabledIndex = items.findIndex(
			(child) =>
				React.isValidElement<{ disabled?: boolean }>(child) &&
				child.type !== MenuSeparator &&
				!child.props.disabled,
		);

		return (
			<Sc.MenuContainer
				id={id}
				sx={sx}
				ref={mergeRefs(menuRef, ref)}
				role="menu"
				className={classNames(
					'menu-root',
					'menu-container',
					className,
					commonClassNames,
				)}
				{...rest}
				onKeyDown={handleKeyDown}
			>
				<Sc.MenuStyled role="none">
					<MenuLevelContext.Provider value={level}>
						{/* A menu inside an item's content is not this level's submenu. */}
						<SubmenuCloseContext.Provider value={null}>
							{items.map((child, index) => (
								<React.Fragment key={index}>
									{React.isValidElement(child) && child.type !== MenuSeparator
										? React.cloneElement(child as React.ReactElement<any>, {
												tabIndex: index === firstEnabledIndex ? 0 : -1,
											})
										: child}
									{separators && index !== items.length - 1 && (
										<Sc.MenuItemDivider
											role="separator"
											className="menu-item-divider"
										/>
									)}
								</React.Fragment>
							))}
						</SubmenuCloseContext.Provider>
					</MenuLevelContext.Provider>
				</Sc.MenuStyled>
			</Sc.MenuContainer>
		);
	},
);

Menu.displayName = 'Menu';

/**
 * A separator line between groups of menu items. Use it inside a
 * `Menu` to group its items.
 */
export const MenuSeparator = forwardRef<
	HTMLLIElement,
	React.LiHTMLAttributes<HTMLLIElement>
>(({ className, ...rest }, ref) => (
	<Sc.MenuItemDivider
		ref={ref}
		role="separator"
		className={classNames('menu-item-divider', className)}
		{...rest}
	/>
));

MenuSeparator.displayName = 'MenuSeparator';

const SubmenuMenu = styled(Menu)`
	position: fixed;
	/* Above the rows that follow its item. */
	z-index: 1;
	white-space: nowrap;
`;

// Submenus overlap their item by the width of the menu frame, as in Windows.
const OVERLAP = 3;

interface SubmenuProps {
	id: string;
	labelledBy: string | undefined;
	anchor: React.RefObject<HTMLElement | null>;
	focusFirst: boolean;
	focusRequest: number;
	onClose: () => void;
	children: React.ReactNode;
}

/**
 * The nested menu of an item. It is rendered right after the item, inside
 * the same list, so clicks and keys stay within the menu that owns it, and
 * placed with fixed positioning so a scrolling ancestor does not clip it.
 */
const Submenu = ({
	id,
	labelledBy,
	anchor,
	focusFirst,
	focusRequest,
	onClose,
	children,
}: SubmenuProps) => {
	const menuRef = useRef<HTMLDivElement | null>(null);

	useIsomorphicLayoutEffect(() => {
		const menu = menuRef.current;
		if (!menu) return;
		const place = () => {
			const item = anchor.current?.getBoundingClientRect();
			if (!item) return;
			// A transformed ancestor, such as a Modal, becomes the origin of
			// fixed elements inside it, so measure where 0,0 really lands.
			menu.style.left = '0px';
			menu.style.top = '0px';
			const origin = menu.getBoundingClientRect();
			const { width, height } = origin;
			let left = item.right - OVERLAP;
			let side = 'right';
			// Opens to the left when there is no room on the right.
			if (left + width > window.innerWidth && item.left - width > 0) {
				left = item.left - width + OVERLAP;
				side = 'left';
			}
			let top = item.top - OVERLAP;
			if (top + height > window.innerHeight) {
				top = Math.max(0, window.innerHeight - height);
			}
			menu.dataset['side'] = side;
			menu.style.left = `${left - origin.left}px`;
			menu.style.top = `${top - origin.top}px`;
		};
		place();
		window.addEventListener('scroll', place, true);
		window.addEventListener('resize', place);
		return () => {
			window.removeEventListener('scroll', place, true);
			window.removeEventListener('resize', place);
		};
	}, []);

	// Runs after placement on mount, and again when the keyboard asks to
	// enter a submenu that hovering already opened.
	useIsomorphicLayoutEffect(() => {
		if (focusFirst) getMenuItems(menuRef.current)[0]?.focus();
	}, [focusRequest]);

	return (
		<Sc.SubmenuSlot role="none" className="menu-submenu">
			<SubmenuCloseContext.Provider value={onClose}>
				<SubmenuMenu
					ref={menuRef}
					id={id}
					aria-labelledby={labelledBy}
					className="menu-submenu-menu"
				>
					{children}
				</SubmenuMenu>
				<FocusReturn container={menuRef} to={anchor} />
			</SubmenuCloseContext.Provider>
		</Sc.SubmenuSlot>
	);
};

/**
 * Submenu handling shared by `MenuItem` and `StartMenuItem`: the ARIA
 * attributes and pointer handlers for the item, and the open submenu.
 */
export const useSubmenuItem = ({
	id,
	submenu,
	disabled,
}: {
	id: string | undefined;
	submenu: React.ReactNode;
	disabled: boolean;
}) => {
	const generatedId = useId();
	const contextLevel = useContext(MenuLevelContext);
	// An item outside any menu still opens its own submenu.
	const ownLevel = useMenuLevel();
	const level = contextLevel ?? ownLevel;
	const anchorRef = useRef<HTMLLIElement | null>(null);

	const hasSubmenu = submenu != null && submenu !== false;
	const itemId = id ?? (hasSubmenu ? generatedId : undefined);
	const open = hasSubmenu && !disabled && level.openId === itemId;
	const submenuId = `${itemId}-submenu`;

	return {
		itemId,
		anchorRef,
		hasSubmenu,
		gutter: level.gutter,
		ariaProps: hasSubmenu
			? {
					'aria-haspopup': 'menu' as const,
					'aria-expanded': open,
					'aria-controls': open ? submenuId : undefined,
				}
			: {},
		onMouseEnter: () => {
			level.hover(hasSubmenu && !disabled ? itemId! : null);
		},
		onMouseLeave: () => level.cancelHover(),
		/** Opens the submenu. A click from the keyboard focuses its first item. */
		openSubmenu: (event: React.MouseEvent) => {
			if (!hasSubmenu || disabled) return;
			level.open(itemId!, event.detail === 0);
		},
		submenuElement: open ? (
			<Submenu
				id={submenuId}
				labelledBy={itemId}
				anchor={anchorRef}
				focusFirst={level.focusFirst}
				focusRequest={level.focusRequest}
				onClose={() => {
					anchorRef.current?.focus();
					level.open(null);
				}}
			>
				{submenu}
			</Submenu>
		) : null,
	};
};

/**
 * One entry of a `Menu`. A disabled item is skipped by the arrow keys and
 * does not run `onClick`. It can show a check mark or bullet, an icon, an
 * underlined access key, a shortcut and a submenu.
 *
 * @example
 * <MenuItem icon={<SaveIcon />} shortcut="Ctrl+S" mnemonic="S">Save</MenuItem>
 * <MenuItem checked={wrap} onClick={toggleWrap}>Word Wrap</MenuItem>
 * <MenuItem submenu={[<MenuItem key="a">Calculator</MenuItem>]}>Accessories</MenuItem>
 */
export const MenuItem = forwardRef<HTMLLIElement, MenuItemProps>(
	(
		{
			children,
			sx,
			className,
			id,
			tabIndex = 0,
			disabled = false,
			shortcut,
			checked,
			radio = false,
			icon,
			mnemonic,
			submenu,
			onClick,
			onKeyDown,
			onMouseEnter,
			onMouseLeave,
			...rest
		},
		ref,
	) => {
		const sub = useSubmenuItem({ id, submenu, disabled });
		const gutter = sub.gutter || icon != null;
		// Rows with new parts lay them out in a row; plain rows stay as they were.
		const extended = gutter || shortcut != null;
		const role = radio
			? 'menuitemradio'
			: checked !== undefined
				? 'menuitemcheckbox'
				: 'menuitem';
		const label = withMnemonic(children, mnemonic);

		return (
			<>
				<Sc.MenuItem
					ref={mergeRefs(sub.anchorRef, ref)}
					id={sub.itemId}
					role={role}
					aria-checked={role === 'menuitem' ? undefined : !!checked}
					{...sub.ariaProps}
					data-mnemonic={mnemonic ? mnemonic[0].toLowerCase() : undefined}
					tabIndex={disabled ? -1 : tabIndex}
					aria-disabled={disabled || undefined}
					data-disabled={disabled || undefined}
					className={classNames('menu-item', className, commonClassNames)}
					sx={sx}
					$gutter={gutter}
					$extended={extended}
					onClick={
						disabled
							? (e) => {
									e.preventDefault();
									e.stopPropagation();
								}
							: (event) => {
									onClick?.(event);
									if (!event.defaultPrevented) sub.openSubmenu(event);
								}
					}
					onKeyDown={disabled ? undefined : onKeyDown}
					onMouseEnter={(event) => {
						onMouseEnter?.(event);
						if (!event.defaultPrevented) sub.onMouseEnter();
					}}
					onMouseLeave={(event) => {
						onMouseLeave?.(event);
						sub.onMouseLeave();
					}}
					{...rest}
				>
					{checked && (
						<Sc.CheckGlyph
							shape={radio ? 'bullet' : 'check'}
							disabled={disabled}
							$left={gutter ? 8 : radio ? 5 : 4}
						/>
					)}
					{icon != null && !checked && (
						<Sc.ItemIcon aria-hidden="true" className="menu-item-icon">
							{icon}
						</Sc.ItemIcon>
					)}
					{extended ? (
						<Sc.ItemLabel className="menu-item-label">{label}</Sc.ItemLabel>
					) : (
						label
					)}
					{shortcut != null && (
						<Sc.Shortcut aria-hidden="true" className="menu-item-shortcut">
							{shortcut}
						</Sc.Shortcut>
					)}
					{sub.hasSubmenu && (
						<Sc.ArrowGlyph shape="arrow" disabled={disabled} />
					)}
				</Sc.MenuItem>
				{sub.submenuElement}
			</>
		);
	},
);

MenuItem.displayName = 'MenuItem';
