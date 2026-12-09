/** @jsxImportSource theme-ui */
import { forwardRef } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './Button.styled';

export type ButtonVariant =
	| 'primary'
	| 'secondary'
	| 'success'
	| 'warning'
	| 'error'
	| 'outline'
	| 'flat';

export type ButtonSize = 'small' | 'medium' | 'large';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	/**
	 * The visual style of the Button.
	 * - secondary: Grey Windows 95 button
	 * - primary: Navy button with white text
	 * - success: Green button
	 * - warning: Yellow button
	 * - error: Red button
	 * - outline: Grey button with a flat black border
	 * - flat: No edge until hovered or focused, like a toolbar button
	 *
	 * @default 'secondary'
	 */
	variant?: ButtonVariant;
	/**
	 * The size of the Button.
	 *
	 * @default 'medium'
	 */
	size?: ButtonSize;
	/**
	 * If true the button does not draw its pressed state while held.
	 *
	 * @default false
	 */
	disableClickEffect?: boolean;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;

	/**
	 * @internal
	 *
	 * Modify styles for ButtonGroup component.
	 */
	isButtonGroup?: boolean;
}

/**
 * Buttons are used to trigger an action or event, such as submitting a form, opening a dialog, canceling an action, or performing a delete operation.
 * Set `aria-busy` to show a loading indicator. The native `type` is not set,
 * so inside a form the button submits unless you pass `type="button"`.
 *
 * @example
 * <Button variant="success">
 * 	Submit
 * </Button>
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	(
		{
			className,
			variant = 'secondary',
			size = 'medium',
			isButtonGroup = false,
			disableClickEffect = false,
			children,
			sx,
			...rest
		},
		ref,
	) => {
		return (
			<Sc.Button
				ref={ref}
				variant={variant}
				$size={size}
				$isButtonGroup={isButtonGroup}
				$disableClickEffect={disableClickEffect}
				className={classNames('button-root', className, commonClassNames)}
				sx={sx}
				{...rest}
			>
				{children}
			</Sc.Button>
		);
	},
);

Button.displayName = 'Button';
