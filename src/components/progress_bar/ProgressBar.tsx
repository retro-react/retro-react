/** @jsxImportSource theme-ui */
import { forwardRef } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './ProgressBar.styled';

export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The value of the Progress Bar (0-100).
	 *
	 * @default 0
	 */
	value?: number;
	/**
	 * Moves the stripes from left to right (the "barber pole" effect).
	 *
	 * @default false
	 */
	animated?: boolean;
	/**
	 * Theme UI style object. Applied after the component's own styles.
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * Windows 95 style progress bar with an inset border and a diagonal stripe fill.
 * Set `animated` to move the stripes (the "barber pole" effect).
 * Use the `sx` prop to customize styling.
 *
 * `id`, `sx`, `aria-label`, `aria-labelledby`, `aria-describedby` and
 * `aria-valuetext` go to the inner `progressbar` element. `ref`, `className`
 * and all other props go to the wrapper. Give it a label with `aria-label`
 * or `aria-labelledby`.
 *
 * @example
 * <ProgressBar aria-label="Copying files" value={50} />
 * <ProgressBar aria-label="Installing" value={75} animated />
 */
export const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(
	(
		{
			id,
			className,
			value = 0,
			animated = false,
			sx,
			'aria-label': ariaLabel,
			'aria-labelledby': ariaLabelledBy,
			'aria-describedby': ariaDescribedBy,
			'aria-valuetext': ariaValueText,
			...rest
		},
		ref,
	) => {
		return (
			<Sc.ProgressBarWrapper
				ref={ref}
				className={classNames('progress-bar-wrapper', className)}
				{...rest}
			>
				<Sc.ProgressBar
					$value={value}
					$animated={animated}
					id={id}
					sx={sx}
					className={classNames('progress-bar-root', commonClassNames)}
					role="progressbar"
					aria-valuenow={Math.min(Math.max(value, 0), 100)}
					aria-valuemin={0}
					aria-valuemax={100}
					aria-label={ariaLabel}
					aria-labelledby={ariaLabelledBy}
					aria-describedby={ariaDescribedBy}
					aria-valuetext={ariaValueText}
				/>
			</Sc.ProgressBarWrapper>
		);
	},
);

ProgressBar.displayName = 'ProgressBar';
