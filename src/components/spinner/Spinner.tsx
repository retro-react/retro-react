/** @jsxImportSource theme-ui */
import { forwardRef } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './Spinner.styled';

export type SpinnerVariant = 'hourglass' | 'dots' | 'bars' | 'bar' | 'rotating';
export type SpinnerSize = 'small' | 'medium' | 'large';

export interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The variant of the spinner. `bar` is an alias of `bars`.
	 *
	 * @default 'hourglass'
	 */
	variant?: SpinnerVariant;
	/**
	 * The size of the spinner.
	 *
	 * @default 'medium'
	 */
	size?: SpinnerSize;
	/**
	 * Theme UI style object. Applied after the component's own styles.
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * A Windows 95 style loading indicator. The default variant is an hourglass.
 * It is a `status` region labelled "Loading". Pass `aria-label` to change
 * the label.
 *
 * @example
 * <Spinner variant="hourglass" size="medium" />
 * <Spinner variant="dots" size="small" />
 */
export const Spinner = forwardRef<HTMLDivElement, SpinnerProps>(
	(
		{ id, className, variant = 'hourglass', size = 'medium', sx, ...rest },
		ref,
	) => {
		return (
			<Sc.Wrapper
				ref={ref}
				id={id}
				className={classNames('spinner-root', className, commonClassNames)}
				sx={sx}
				role="status"
				aria-label="Loading"
				{...rest}
			>
				{variant === 'hourglass' && <Sc.HourglassSpinner $size={size} />}
				{variant === 'dots' && (
					<Sc.DotsSpinner $size={size}>
						<Sc.Dot $size={size} />
						<Sc.Dot $size={size} />
						<Sc.Dot $size={size} />
					</Sc.DotsSpinner>
				)}
				{(variant === 'bars' || variant === 'bar') && (
					<Sc.BarsSpinner $size={size}>
						<Sc.Bar $size={size} />
						<Sc.Bar $size={size} />
						<Sc.Bar $size={size} />
						<Sc.Bar $size={size} />
					</Sc.BarsSpinner>
				)}
				{variant === 'rotating' && <Sc.RotatingSpinner $size={size} />}
			</Sc.Wrapper>
		);
	},
);

Spinner.displayName = 'Spinner';
