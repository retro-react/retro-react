/** @jsxImportSource theme-ui */
import { forwardRef } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './StatusBar.styled';

export interface StatusBarProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * `StatusBarField` elements.
	 */
	children?: React.ReactNode;
	/**
	 * Accessible name of the region.
	 *
	 * @default 'Status bar'
	 */
	'aria-label'?: string;
	/**
	 * Draws the diagonal size grip in the bottom right corner, as the status
	 * bar of a resizable window has. The grip is decoration only.
	 *
	 * @default false
	 */
	sizeGrip?: boolean;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * The strip of sunken fields along the bottom of a window. It is a labelled
 * region and not a live region: add `role="status"` to the one field whose
 * changes should be announced.
 *
 * @example
 * <StatusBar>
 * 	<StatusBarField grow>3 object(s)</StatusBarField>
 * 	<StatusBarField>1.2 MB</StatusBarField>
 * </StatusBar>
 */
export const StatusBar = forwardRef<HTMLDivElement, StatusBarProps>(
	(
		{
			className,
			children,
			sizeGrip = false,
			sx,
			'aria-label': ariaLabel,
			'aria-labelledby': ariaLabelledBy,
			...rest
		},
		ref,
	) => (
		<Sc.StatusBar
			ref={ref}
			sx={sx}
			$sizeGrip={sizeGrip}
			role="region"
			aria-label={ariaLabel ?? (ariaLabelledBy ? undefined : 'Status bar')}
			aria-labelledby={ariaLabelledBy}
			className={classNames('statusbar-root', className, commonClassNames)}
			{...rest}
		>
			{children}
		</Sc.StatusBar>
	),
);

StatusBar.displayName = 'StatusBar';

export interface StatusBarFieldProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * Lets the field take up the space the other fields leave free.
	 *
	 * @default false
	 */
	grow?: boolean;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * One sunken field in a `StatusBar`. Text that does not fit is cut off.
 */
export const StatusBarField = forwardRef<HTMLDivElement, StatusBarFieldProps>(
	({ className, children, grow = false, sx, ...rest }, ref) => (
		<Sc.StatusBarField
			ref={ref}
			sx={sx}
			$grow={grow}
			className={classNames('statusbarfield-root', className, commonClassNames)}
			{...rest}
		>
			{children}
		</Sc.StatusBarField>
	),
);

StatusBarField.displayName = 'StatusBarField';
