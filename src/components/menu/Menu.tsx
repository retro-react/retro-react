/** @jsxImportSource theme-ui */
import { forwardRef, useRef } from 'react';
import React from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './Menu.styled';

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
	 * Theme-ui styling properties
	 *
	 * @example { backgroundColor: 'primary', ':hover': { backgroundColor: 'secondary' } }
	 */
	sx?: ThemeUICSSObject;
}

/**
 * Menu component for displaying a list of items. Can be used for navigation or dropdowns. Uses the `Menu` and `MenuItem` components for implementation.
 *
 * Up and Down move between the enabled items and wrap around, Home and End
 * jump to the first and last one, Enter and Space activate the focused item.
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
		const menuRef = useRef<HTMLUListElement>(null);

		const getItems = (): HTMLElement[] => {
			if (!menuRef.current) return [];
			return Array.from(
				menuRef.current.querySelectorAll<HTMLElement>(
					'[role="menuitem"]:not([aria-disabled="true"])',
				),
			);
		};

		const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
			onKeyDown?.(event);
			if (event.defaultPrevented) return;
			const items = getItems();
			if (items.length === 0) return;

			const currentIndex = items.findIndex(
				(item) => item === document.activeElement,
			);

			if (event.key === 'ArrowDown') {
				event.preventDefault();
				const nextIndex =
					currentIndex < 0 ? 0 : (currentIndex + 1) % items.length;
				items[nextIndex]?.focus();
			} else if (event.key === 'ArrowUp') {
				event.preventDefault();
				const prevIndex =
					currentIndex < 0
						? items.length - 1
						: (currentIndex - 1 + items.length) % items.length;
				items[prevIndex]?.focus();
			} else if (event.key === 'Home' || event.key === 'End') {
				event.preventDefault();
				items[event.key === 'Home' ? 0 : items.length - 1]?.focus();
			} else if (event.key === 'Enter' || event.key === ' ') {
				if (currentIndex >= 0) {
					event.preventDefault();
					items[currentIndex].click();
				}
			}
		};

		const items = React.Children.toArray(children);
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
				ref={ref}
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
				<Sc.MenuStyled ref={menuRef} role="none">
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

/**
 * One entry of a `Menu`. A disabled item is skipped by the arrow keys and
 * does not run `onClick`.
 */
export const MenuItem = forwardRef<HTMLLIElement, MenuItemProps>(
	(
		{
			children,
			sx,
			className,
			tabIndex = 0,
			disabled = false,
			onClick,
			onKeyDown,
			...rest
		},
		ref,
	) => {
		return (
			<Sc.MenuItem
				ref={ref}
				role="menuitem"
				tabIndex={disabled ? -1 : tabIndex}
				aria-disabled={disabled || undefined}
				data-disabled={disabled || undefined}
				className={classNames('menu-item', className, commonClassNames)}
				sx={sx}
				onClick={
					disabled
						? (e) => {
								e.preventDefault();
								e.stopPropagation();
							}
						: onClick
				}
				onKeyDown={disabled ? undefined : onKeyDown}
				{...rest}
			>
				{children}
			</Sc.MenuItem>
		);
	},
);

MenuItem.displayName = 'MenuItem';
