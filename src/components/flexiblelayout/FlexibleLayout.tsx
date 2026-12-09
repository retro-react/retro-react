/** @jsxImportSource theme-ui */
import React, { forwardRef } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './FlexibleLayout.styled';

interface CommonProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The content of the section.
	 *
	 * @default undefined
	 */
	children: React.ReactNode;
	/**
	 * Theme UI style object. Applied after the component's own styles.
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

export type FlexibleLayoutProps = CommonProps;
export type HeaderProps = CommonProps;
export type FooterProps = CommonProps;
export type SidebarLeftProps = CommonProps;
export type SidebarRightProps = CommonProps;
export type MainContentProps = CommonProps;

/**
 * FlexibleLayout with header, footer, sidebar, and content. Used for the main layout of the app. Similar to old school HTML tables.
 * Uses CSS Grid and media queries to change the layout at different breakpoints. Use `sx` prop to modify the layout.
 *
 * Includes `LayoutHeader`, `LayoutFooter`, `LayoutSidebarLeft`, `LayoutSidebarRight`, and `LayoutMain`.
 * Must be wrapped in `FlexibleLayout`.
 * Each of these components can be used individually. The order of the components does not matter.
 *
 * @example
 * <FlexibleLayout>
 * 	<LayoutHeader>
 *   	 Header
 * 	</LayoutHeader>
 * 	<LayoutMain>
 * 		Main Content
 * 	</LayoutMain>
 * <FlexibleLayout>
 **/
export const FlexibleLayout = forwardRef<HTMLDivElement, FlexibleLayoutProps>(
	({ children, className, id, ...rest }, ref) => {
		return (
			<Sc.FlexibleLayout
				ref={ref}
				id={id}
				className={classNames(
					className,
					'flexible-layout-root',
					commonClassNames,
				)}
				{...rest}
			>
				{children}
			</Sc.FlexibleLayout>
		);
	},
);

export const LayoutHeader = forwardRef<HTMLDivElement, HeaderProps>(
	({ children, className, id, ...rest }, ref) => {
		return (
			<Sc.Header
				ref={ref}
				id={id}
				className={classNames(
					className,
					'flexible-layout-header',
					'flexible-layout-child-cell',
					commonClassNames,
				)}
				{...rest}
			>
				{children}
			</Sc.Header>
		);
	},
);

LayoutHeader.displayName = 'LayoutHeader';

export const LayoutFooter = forwardRef<HTMLDivElement, FooterProps>(
	({ children, className, id, ...rest }, ref) => {
		return (
			<Sc.Footer
				ref={ref}
				id={id}
				className={classNames(
					className,
					'flexible-layout-footer',
					'flexible-layout-child-cell',
					commonClassNames,
				)}
				{...rest}
			>
				{children}
			</Sc.Footer>
		);
	},
);

LayoutFooter.displayName = 'LayoutFooter';

export const LayoutSidebarLeft = forwardRef<HTMLDivElement, SidebarLeftProps>(
	({ children, className, id, ...rest }, ref) => {
		return (
			<Sc.SidebarLeft
				ref={ref}
				id={id}
				className={classNames(
					className,
					'flexible-layout-sidebar-left',
					'flexible-layout-child-cell',
					commonClassNames,
				)}
				{...rest}
			>
				{children}
			</Sc.SidebarLeft>
		);
	},
);

LayoutSidebarLeft.displayName = 'LayoutSidebarLeft';

export const LayoutSidebarRight = forwardRef<HTMLDivElement, SidebarRightProps>(
	({ children, className, id, ...rest }, ref) => {
		return (
			<Sc.SidebarRight
				ref={ref}
				id={id}
				className={classNames(
					className,
					'flexible-layout-sidebar-right',
					'flexible-layout-child-cell',
					commonClassNames,
				)}
				{...rest}
			>
				{children}
			</Sc.SidebarRight>
		);
	},
);

LayoutSidebarRight.displayName = 'LayoutSidebarRight';

export const LayoutMain = forwardRef<HTMLDivElement, MainContentProps>(
	({ children, className, id, ...rest }, ref) => {
		return (
			<Sc.Content
				ref={ref}
				id={id}
				className={classNames(
					className,
					'flexible-layout-main-content',
					'flexible-layout-child-cell',
					commonClassNames,
				)}
				{...rest}
			>
				{children}
			</Sc.Content>
		);
	},
);

LayoutMain.displayName = 'LayoutMain';

FlexibleLayout.displayName = 'FlexibleLayout';
