import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { raisedButton, sunken } from '../../constants/bevels';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { disabledText } from '../../constants/states';
import { SYS } from '../../constants/system';
import { glyph } from '../../themes/glyphs';
import { StepperVariant } from './Stepper';

// Marker colour of the current and completed steps, per variant.
const getStepperColor = (variant: StepperVariant) => {
	switch (variant) {
		case 'process':
			return '#008080';
		case 'warning':
			return '#800000';
		case 'success':
			return '#008000';
		default:
			return SYS.highlight;
	}
};

// Text on a marker. The default marker has the selection colours of the
// colour scheme; the other variants are fixed colours with white text.
const getStepperTextColor = (variant: StepperVariant) =>
	variant === 'process' || variant === 'warning' || variant === 'success'
		? '#ffffff'
		: SYS.highlightText;

// 7x7 pixel tick, the one a Windows 95 check box draws, in white.
const TICK = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='7' height='7' shape-rendering='crispEdges'%3E%3Cpath fill='%23fff' d='M6 0h1v3H6zM5 1h1v3H5zM4 2h1v3H4zM3 3h1v3H3zM2 4h1v3H2zM1 3h1v3H1zM0 2h1v3H0z'/%3E%3C/svg%3E")`;

export const StepperWrapper = styled.div`
	display: flex;
	align-items: flex-start;
	justify-content: flex-start;
	gap: 0;
	font-family: ${SYSTEM_FONT};
	padding: 8px;
`;

export const Step = styled.div<{
	$active: boolean;
	$completed: boolean;
	$variant: StepperVariant;
}>`
	box-sizing: border-box;
	width: 22px;
	height: 22px;
	display: flex;
	align-items: center;
	justify-content: center;
	background: ${SYS.buttonFace};
	color: ${SYS.buttonText};
	${raisedButton}
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	font-weight: normal;
	line-height: 1;
	position: relative;

	${({ $active, $variant }) =>
		$active &&
		css`
			${sunken}
			background: ${getStepperColor($variant)};
			color: ${getStepperTextColor($variant)};
			font-weight: bold;
		`}

	${({ $completed, $active, $variant }) =>
		$completed &&
		!$active &&
		css`
			background: ${getStepperColor($variant)}
				${
					getStepperTextColor($variant) === SYS.highlightText
						? glyph('step-tick', TICK)
						: TICK
				}
				no-repeat center;
		`}

	${({ $active, $completed }) => !$active && !$completed && disabledText}
`;

export const StepConnector = styled.div<{
	$variant: StepperVariant;
	$completed: boolean;
}>`
	flex: 1;
	box-sizing: border-box;
	height: 2px;
	min-width: 40px;
	margin: 10px 4px 0 4px;
	/* Etched line: grey over white. */
	border-top: 1px solid ${SYS.buttonShadow};
	border-bottom: 1px solid ${SYS.buttonHighlight};

	${({ $completed, $variant }) =>
		$completed &&
		`
		border-color: ${getStepperColor($variant)};
	`}
`;

export const StepLabel = styled.p<{
	$active: boolean;
	$completed: boolean;
	$variant: StepperVariant;
}>`
	margin: 4px 0 0 0;
	font-size: ${FONT_SIZES.NORMAL};
	font-family: ${SYSTEM_FONT};
	text-align: center;
	max-width: 120px;
	line-height: 1.2;
	word-break: break-word;
	color: ${SYS.buttonText};
	font-weight: ${({ $active }) => ($active ? 'bold' : 'normal')};

	${({ $active, $completed }) => !$active && !$completed && disabledText}
`;

export const StepWrapper = styled.div`
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: flex-start;
	position: relative;
	min-height: 44px;
`;
