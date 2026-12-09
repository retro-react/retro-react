/** @jsxImportSource theme-ui */
import { ForwardedRef, forwardRef, useId } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './Input.styled';

export type InputVariants = 'outlined' | 'filled' | 'terminal' | 'classic';
export type InputSizes = 'small' | 'medium' | 'large' | string;

export type OmitSizeInputHTMLAttributes = Omit<
	React.InputHTMLAttributes<HTMLInputElement>,
	'size'
>;

export interface BaseInputProps extends OmitSizeInputHTMLAttributes {
	/**
	 * The variant of the Input.
	 * - classic: sunken white Windows 95/98 field
	 * - filled: raised grey, like a button
	 * - outlined: flat white, with a plain 1px border
	 * - terminal: dark background with green text
	 *
	 * @default 'classic'
	 */
	variant?: InputVariants;
	/**
	 * The size of the Input.
	 * Supports predefined sizes: 'small', 'medium', 'large'
	 * Or custom size string for font-size
	 *
	 * @default 'medium'
	 */
	size?: InputSizes;
	/**
	 * Add a multiline Input for longer text. Replaces the `input` element with a `textarea` element.
	 * With `multiline` enabled, you can also pass `rows` and `cols` props to the Input.
	 *
	 * @default false
	 */
	multiline?: boolean;
	/**
	 * Optional label rendered above the input.
	 */
	label?: string;
	/**
	 * Optional helper text rendered below the input.
	 */
	helperText?: string;
	/**
	 * If `true`, the input is marked invalid and `helperText` is shown as an
	 * error message with a warning sign. The field keeps its sunken edge.
	 *
	 * @default false
	 */
	error?: boolean;
	/**
	 * Theme-UI sx prop for additional styling
	 */
	sx?: ThemeUICSSObject;
}

type MultilineProps = BaseInputProps & {
	multiline: true;
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>;

type SingleLineProps = BaseInputProps & {
	multiline?: false;
};

export type InputProps = MultilineProps | SingleLineProps;

/**
 * A text input with four variants:
 * - Classic: sunken white Windows 95/98 field (default)
 * - Filled: raised grey, like a button
 * - Outlined: flat white, with a plain 1px border
 * - Terminal: dark background with green text
 *
 * @example
 * // Sunken Windows 95 field (default)
 * <Input placeholder="Enter text..." />
 *
 * // Raised input
 * <Input variant="filled" placeholder="Enter username..." />
 *
 * // Flat outlined style
 * <Input variant="outlined" placeholder="Search..." />
 *
 * // Terminal style
 * <Input variant="terminal" placeholder="C:\> _" />
 *
 * // Multiline classic dialog
 * <Input multiline variant="classic" rows={4} placeholder="Message..." />
 */
export const Input = forwardRef<
	HTMLInputElement | HTMLTextAreaElement,
	InputProps
>(
	(
		{
			id,
			className,
			variant = 'classic',
			size = 'medium',
			multiline = false,
			label,
			helperText,
			error = false,
			sx,
			'aria-describedby': describedBy,
			...rest
		},
		ref: ForwardedRef<HTMLInputElement | HTMLTextAreaElement>,
	) => {
		const Component = multiline ? 'textarea' : 'input';
		const generatedId = useId();
		const inputId = id ?? (label !== undefined ? generatedId : undefined);
		const helperId =
			helperText !== undefined ? `${generatedId}-helper` : undefined;

		const input = (
			<Sc.Input
				as={Component}
				// @ts-expect-error ref type widens when `as` polymorphism switches between input and textarea
				ref={ref}
				id={inputId}
				$variant={variant}
				$multiline={multiline}
				$size={size}
				$error={error}
				aria-invalid={error || undefined}
				aria-describedby={classNames(describedBy, helperId) || undefined}
				className={classNames(
					'input-root',
					'retro-input-root',
					`retro-input--${variant}`,
					className,
					commonClassNames,
				)}
				sx={sx}
				{...rest}
			/>
		);

		if (label === undefined && helperText === undefined && !error) {
			return input;
		}

		return (
			<Sc.InputContainer $variant={variant}>
				{label !== undefined && (
					<Sc.InputLabel
						htmlFor={inputId}
						$variant={variant}
						$required={!!rest.required}
					>
						{label}
					</Sc.InputLabel>
				)}
				{input}
				{(helperText !== undefined || error) && (
					<Sc.InputHelperText
						id={helperId}
						aria-hidden={helperText === undefined || undefined}
						$variant={variant}
						$error={error}
					>
						{helperText ?? '\u00a0'}
					</Sc.InputHelperText>
				)}
			</Sc.InputContainer>
		);
	},
);

Input.displayName = 'Input';
