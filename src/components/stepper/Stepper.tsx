/** @jsxImportSource theme-ui */
import React, { forwardRef } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import {
	Step,
	StepConnector,
	StepLabel,
	StepperWrapper,
	StepWrapper,
} from './Stepper.styled';

export type StepperVariant = 'default' | 'process' | 'warning' | 'success';

export interface StepperProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * Zero-based index of the active step. Steps before it are shown as
	 * completed.
	 */
	activeStep: number;
	/**
	 * The labels of the steps, in order.
	 */
	steps: Array<string>;
	/**
	 * The visual variant of the Stepper.
	 * Sets the colour of the current and completed step markers.
	 * - default: Navy
	 * - process: Teal
	 * - warning: Maroon
	 * - success: Green
	 *
	 * @default 'default'
	 */
	variant?: StepperVariant;
	/**
	 * Whether to show labels for each step under the step number.
	 *
	 * @default true
	 */
	showLabels?: boolean;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * Shows progress through a numbered sequence of steps, in Windows 95 style.
 *
 * Active, completed and inactive steps look different, and connectors
 * between them show how far along the process is. Step labels are optional.
 * Variants: default, process, warning, success.
 *
 * @example
 * // Basic process stepper
 * <Stepper
 *   variant="process"
 *   activeStep={2}
 *   steps={["Select Service", "Choose Time", "Confirm Booking", "Complete"]}
 * />
 */
export const Stepper = forwardRef<HTMLDivElement, StepperProps>(
	(
		{
			id,
			className,
			activeStep,
			steps,
			variant = 'default',
			showLabels = true,
			sx = {},
			...rest
		},
		ref,
	) => {
		return (
			<StepperWrapper
				id={id}
				ref={ref}
				sx={sx}
				className={classNames('stepper-root', className, commonClassNames)}
				role="list"
				{...rest}
			>
				{steps.map((step, index) => (
					<React.Fragment key={index}>
						<StepWrapper
							role="listitem"
							aria-current={index === activeStep ? 'step' : undefined}
							aria-label={showLabels ? undefined : step}
						>
							<Step
								$active={index === activeStep}
								$completed={index < activeStep}
								$variant={variant}
							>
								{index < activeStep ? '' : index + 1}
							</Step>
							{showLabels && (
								<StepLabel
									$active={index === activeStep}
									$completed={index < activeStep}
									$variant={variant}
									title={step}
								>
									{step}
								</StepLabel>
							)}
						</StepWrapper>
						{index < steps.length - 1 && (
							<StepConnector
								role="presentation"
								$variant={variant}
								$completed={index < activeStep}
							/>
						)}
					</React.Fragment>
				))}
			</StepperWrapper>
		);
	},
);

Stepper.displayName = 'Stepper';
