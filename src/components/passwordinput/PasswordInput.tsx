/** @jsxImportSource theme-ui */
import { forwardRef, useState } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import {
	PasswordInputContainer,
	PasswordInputField,
	PasswordToggleButton,
} from './PasswordInput.styled';

export type PasswordInputVariants =
	'outlined' | 'filled' | 'terminal' | 'classic';
export type PasswordInputSizes = 'small' | 'medium' | 'large' | string;

export interface PasswordInputProps extends Omit<
	React.InputHTMLAttributes<HTMLInputElement>,
	'size'
> {
	/**
	 * The variant of the PasswordInput.
	 * - classic: sunken white Windows 95/98 field
	 * - filled: raised grey, like a button
	 * - outlined: flat white, with a plain 1px border
	 * - terminal: dark background with green text
	 *
	 * @default 'classic'
	 */
	variant?: PasswordInputVariants;

	/**
	 * The size of the PasswordInput.
	 * Supports predefined sizes: 'small', 'medium', 'large'
	 * Or custom size string for font-size
	 *
	 * @default 'medium'
	 */
	size?: PasswordInputSizes;

	/**
	 * Whether to show a toggle button to reveal/hide the password.
	 *
	 * @default true
	 */
	showToggle?: boolean;

	/**
	 * A function to be called when the password changes.
	 */
	onPasswordChange?: (password: string) => void;

	/**
	 * Theme-UI sx prop for additional styling
	 */
	sx?: ThemeUICSSObject;
}

// 9x5 pixel eye for the show and hide toggle.
const EyeGlyph = () => (
	<svg
		width="9"
		height="5"
		viewBox="0 0 9 5"
		shapeRendering="crispEdges"
		fill="currentColor"
		aria-hidden="true"
		focusable="false"
	>
		<path d="M2 0h5v1H2zM1 1h1v1H1zM7 1h1v1H7zM0 2h1v1H0zM8 2h1v1H8zM1 3h1v1H1zM7 3h1v1H7zM2 4h5v1H2zM3 1h3v3H3z" />
	</svg>
);

/**
 * A password input with four variants:
 * - Classic: sunken white Windows 95/98 field (default)
 * - Filled: raised grey, like a button
 * - Outlined: flat white, with a plain 1px border
 * - Terminal: dark background with green text
 *
 * @example
 * // Sunken Windows 95 field (default)
 * <PasswordInput placeholder="Enter password..." />
 *
 * // Raised input
 * <PasswordInput variant="filled" placeholder="Enter password..." />
 *
 * // Flat outlined style
 * <PasswordInput variant="outlined" placeholder="Password..." />
 *
 * // Terminal style
 * <PasswordInput variant="terminal" placeholder="Enter passphrase..." />
 */
export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
	(
		{
			id,
			className,
			variant = 'classic',
			size = 'medium',
			showToggle = true,
			sx,
			onPasswordChange,
			onChange,
			...rest
		},
		ref,
	) => {
		const [showPassword, setShowPassword] = useState(false);

		const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
			onPasswordChange?.(e.target.value);
			onChange?.(e);
		};

		const togglePasswordVisibility = () => {
			setShowPassword((shown) => !shown);
		};

		return (
			<PasswordInputContainer
				className={classNames(
					'password-input-root',
					className,
					commonClassNames,
				)}
				sx={sx}
			>
				<PasswordInputField
					{...rest}
					ref={ref}
					id={id}
					type={showPassword ? 'text' : 'password'}
					$variant={variant}
					$size={size}
					$hasToggle={showToggle}
					onChange={handleChange}
					className="password-input-field"
				/>
				{showToggle && (
					<PasswordToggleButton
						type="button"
						$variant={variant}
						onClick={togglePasswordVisibility}
						disabled={rest.disabled}
						className="password-toggle-button"
						aria-label={showPassword ? 'Hide password' : 'Show password'}
						aria-pressed={showPassword}
					>
						<EyeGlyph />
					</PasswordToggleButton>
				)}
			</PasswordInputContainer>
		);
	},
);

PasswordInput.displayName = 'PasswordInput';
