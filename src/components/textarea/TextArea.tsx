/** @jsxImportSource theme-ui */
import { forwardRef, useId } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './TextArea.styled';

export type TextAreaSize = 'small' | 'medium' | 'large';
export type TextAreaResize = 'none' | 'vertical' | 'horizontal' | 'both';

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
	/**
	 * Label rendered above the field.
	 *
	 * @default undefined
	 */
	label?: string;
	/**
	 * Helper text rendered below the field. Shown in the error colour when
	 * `error` is set.
	 *
	 * @default undefined
	 */
	helperText?: string;
	/**
	 * Renders the field in an error state and marks it invalid.
	 *
	 * @default false
	 */
	error?: boolean;
	/**
	 * Number of visible text lines.
	 *
	 * @default 4
	 */
	rows?: number;
	/**
	 * Which directions the user can drag the field to resize it.
	 *
	 * @default 'vertical'
	 */
	resize?: TextAreaResize;
	/**
	 * Text size of the field.
	 *
	 * @default 'medium'
	 */
	size?: TextAreaSize;
	/**
	 * Theme-ui styling properties, applied to the root wrapper.
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * A sunken white multi-line text field with Windows 95 scrollbars. The ref and
 * any extra props go to the native `textarea`.
 *
 * @example
 * <TextArea label="Comments" rows={5} helperText="Up to 500 characters." />
 */
export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
	(
		{
			id,
			className,
			label,
			helperText,
			error = false,
			rows = 4,
			resize = 'vertical',
			size = 'medium',
			sx,
			'aria-describedby': describedBy,
			...rest
		},
		ref,
	) => {
		const generatedId = useId();
		const textareaId = id ?? generatedId;
		const helperId =
			helperText !== undefined ? `${textareaId}-helper` : undefined;

		return (
			<Sc.Root
				sx={sx}
				className={classNames('textarea-root', className, commonClassNames)}
			>
				{label !== undefined && (
					<Sc.Label
						htmlFor={textareaId}
						$required={!!rest.required}
						$disabled={!!rest.disabled}
						className="textarea-label"
					>
						{label}
					</Sc.Label>
				)}
				<Sc.TextArea
					ref={ref}
					id={textareaId}
					rows={rows}
					$size={size}
					$resize={resize}
					$error={error}
					aria-invalid={error || undefined}
					aria-describedby={classNames(describedBy, helperId) || undefined}
					className="textarea-input"
					{...rest}
				/>
				{(helperText !== undefined || error) && (
					<Sc.HelperText
						id={helperId}
						aria-hidden={helperText === undefined || undefined}
						$error={error}
						className="textarea-helper"
					>
						{helperText ?? '\u00a0'}
					</Sc.HelperText>
				)}
			</Sc.Root>
		);
	},
);

TextArea.displayName = 'TextArea';
