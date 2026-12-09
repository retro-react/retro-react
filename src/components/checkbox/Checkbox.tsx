/** @jsxImportSource theme-ui */
import { forwardRef, useCallback, useEffect, useId, useRef } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './Checkbox.styled';

export type CheckboxColor =
	| 'primary'
	| 'secondary'
	| 'success'
	| 'error'
	| 'warn'
	| 'greyscale'
	| 'greyscale-dark';

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
	/**
	 * The color of the tick. The default draws the black Windows 95 tick. Any
	 * other value tints it.
	 *
	 * @default 'primary'
	 */
	color?: CheckboxColor;
	/**
	 * The label next to the Checkbox. With a label, `className` goes to the
	 * wrapper around the input and the label. Without one it goes to the input.
	 *
	 * @default undefined
	 */
	label?: string | React.ReactNode;
	/**
	 * Puts the checkbox in an indeterminate state.
	 * @default false
	 */
	indeterminate?: boolean;
	/**
	 * Theme-ui styling properties, applied to the native input.
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * Checkboxes are used to select one or more options from a list of options.
 *
 * @example
 * <Checkbox color="primary" />
 * <Checkbox color="primary" checked />
 * <Checkbox color="primary" disabled />
 */
export const Checkbox = forwardRef(
	(
		{
			id,
			className,
			color = 'primary',
			sx,
			label,
			indeterminate,
			...rest
		}: CheckboxProps,
		ref: React.Ref<HTMLInputElement>,
	) => {
		const generatedId = useId();
		id = id ?? generatedId;
		const localRef = useRef<HTMLInputElement | null>(null);

		const setRefs = useCallback(
			(node: HTMLInputElement | null) => {
				localRef.current = node;
				if (typeof ref === 'function') {
					ref(node);
				} else if (ref && typeof ref === 'object') {
					(ref as React.MutableRefObject<HTMLInputElement | null>).current =
						node;
				}
			},
			[ref],
		);

		useEffect(() => {
			if (localRef.current) {
				localRef.current.indeterminate = indeterminate ?? false;
			}
		}, [indeterminate]);

		const checkbox = (
			<Sc.Checkbox
				id={id}
				type="checkbox"
				className={
					label
						? undefined
						: classNames('checkbox-root', className, commonClassNames)
				}
				$color={color}
				sx={sx}
				ref={setRefs}
				{...rest}
			/>
		);

		if (label) {
			return (
				<Sc.CheckboxWrapper
					className={classNames('checkbox-root', className, commonClassNames)}
				>
					<Sc.CheckboxLabel
						htmlFor={id}
						$disabled={rest.disabled}
						className={commonClassNames}
					>
						{checkbox}
						<span>{label}</span>
					</Sc.CheckboxLabel>
				</Sc.CheckboxWrapper>
			);
		}

		return checkbox;
	},
);

Checkbox.displayName = 'Checkbox';
