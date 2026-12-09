/** @jsxImportSource theme-ui */
import { forwardRef, useId, useRef, useState } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './Select.styled';

export type SelectVariants = 'outlined' | 'filled' | 'terminal' | 'classic';
export type SelectSizes = 'small' | 'medium' | 'large';

export interface SelectProps extends Omit<
	React.SelectHTMLAttributes<HTMLSelectElement>,
	'size'
> {
	/**
	 * The label for the Select.
	 *
	 * @default undefined
	 */
	label?: string;
	/**
	 * The variant of the Select.
	 * - classic: sunken white Windows 95/98 drop-down list with an arrow button
	 * - filled: raised grey, like a button
	 * - outlined: flat white, with a plain 1px border and an arrow button
	 * - terminal: dark background with green text
	 *
	 * @default 'classic'
	 */
	variant?: SelectVariants;
	/**
	 * The size of the Select.
	 *
	 * @default 'medium'
	 */
	size?: SelectSizes;
	/**
	 * If disabled is passed, the Select will be disabled.
	 *
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * If required is passed, the Select will be required.
	 *
	 * @default false
	 */
	required?: boolean;
	/**
	 * Shows a button that clears the selection.
	 *
	 * @default true
	 */
	clearable?: boolean;
	/**
	 * The error message shown below the Select after a warning sign. It also
	 * marks the Select invalid for assistive technology.
	 *
	 * @default undefined
	 */
	errorMessage?: string;
	/**
	 * The options of the Select.
	 *
	 * @default undefined
	 */
	children?: React.ReactNode;
	/**
	 * Theme-ui styling properties, applied to the root wrapper.
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * A select dropdown with four variants:
 * - Classic: sunken white Windows 95/98 drop-down list (default)
 * - Filled: raised grey, like a button
 * - Outlined: flat white, with a plain 1px border
 * - Terminal: dark background with green text
 *
 * @example
 * // Sunken Windows 95 drop-down list (default)
 * <Select label="Choose option">
 *   <option value="1">Option 1</option>
 * </Select>
 *
 * // Raised select
 * <Select variant="filled" label="Select car">
 *   <option value="camaro">Camaro</option>
 * </Select>
 *
 * // Flat outlined style
 * <Select variant="outlined" label="Filter by">
 *   <option value="all">All</option>
 * </Select>
 *
 * // Terminal style
 * <Select variant="terminal" label="System">
 *   <option value="dos">MS-DOS</option>
 * </Select>
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
	(
		{
			id,
			className,
			variant = 'classic',
			size = 'medium',
			sx,
			label,
			children,
			disabled = false,
			errorMessage,
			required = false,
			clearable = true,
			onChange,
			value,
			defaultValue,
			'aria-describedby': describedBy,
			...rest
		},
		ref,
	) => {
		const isControlled = value !== undefined;
		const innerRef = useRef<HTMLSelectElement | null>(null);
		const [internalValue, setInternalValue] = useState(
			defaultValue !== undefined ? String(defaultValue) : '',
		);
		const selectValue = isControlled ? value : internalValue;

		const generatedId = useId();
		const selectId = id ?? generatedId;
		const errorId = `${selectId}-error`;

		const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
			if (!isControlled) {
				setInternalValue(event.target.value);
			}
			if (onChange) onChange(event);
		};

		const handleClear = () => {
			const select = innerRef.current;
			if (!select) return;
			// A native change event lets React run the normal onChange path.
			select.value = '';
			select.dispatchEvent(new Event('change', { bubbles: true }));
		};

		const ariaProps: React.AriaAttributes = {
			'aria-label': label ? undefined : 'Select an option',
			'aria-disabled': disabled || undefined,
			'aria-invalid': errorMessage ? true : undefined,
			'aria-required': required || undefined,
			// A consumer's description is kept next to the error message.
			'aria-describedby':
				classNames(describedBy, errorMessage ? errorId : undefined) ||
				undefined,
		};

		return (
			<Sc.SelectWrapper
				sx={sx}
				className={classNames('select-root', className, commonClassNames)}
			>
				{label && (
					<Sc.Label
						htmlFor={selectId}
						$variant={variant}
						className="select-label"
						title={label}
					>
						{label}
					</Sc.Label>
				)}
				<Sc.SelectContainer>
					<Sc.Select
						id={selectId}
						ref={(node: HTMLSelectElement | null) => {
							innerRef.current = node;
							if (typeof ref === 'function') {
								ref(node);
							} else if (ref) {
								ref.current = node;
							}
						}}
						$variant={variant}
						$size={size}
						className="select-input"
						disabled={disabled}
						required={required}
						value={selectValue ?? ''}
						onChange={handleChange}
						{...ariaProps}
						{...rest}
					>
						{children}
					</Sc.Select>
					{clearable && selectValue && !required && !disabled && (
						<Sc.ClearButton
							type="button"
							className="select-clear-button"
							onClick={handleClear}
							aria-label="Remove button"
						/>
					)}
				</Sc.SelectContainer>
				{errorMessage && (
					<Sc.Error id={errorId} className="select-error">
						{errorMessage}
					</Sc.Error>
				)}
			</Sc.SelectWrapper>
		);
	},
);

Select.displayName = 'Select';
