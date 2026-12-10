import { css, keyframes } from '@emotion/react';
import styled from '@emotion/styled';
import { pressed, raisedButton } from '../../constants/bevels';
import { BLACK, ERROR, SUCCESS, WARN, WHITE } from '../../constants/colors';
import { SYSTEM_FONT } from '../../constants/fonts';
import {
	disabledText,
	focusVisible,
	reducedMotion,
} from '../../constants/states';
import { SYS } from '../../constants/system';
import type { ButtonSize, ButtonVariant } from './Button';

const loading = keyframes`
	0%,
	33% {
		opacity: 0;
	}
	34%,
	66% {
		opacity: 0.5;
	}
	67%,
	100% {
		opacity: 1;
	}
`;

const SIZES: Record<
	ButtonSize,
	{ height: number; minWidth: number; padY: number; padX: number; font: number }
> = {
	small: { height: 21, minWidth: 60, padY: 2, padX: 8, font: 11 },
	medium: { height: 23, minWidth: 75, padY: 3, padX: 12, font: 11 },
	large: { height: 28, minWidth: 100, padY: 5, padX: 16, font: 12 },
};

// Only the label moves when a button is held: one pixel right and down.
const pressedPadding = (size: ButtonSize) => {
	const { padY, padX } = SIZES[size];
	return `${padY + 1}px ${padX - 1}px ${padY - 1}px ${padX + 1}px`;
};

const buttonPress = (size: ButtonSize, bevel: boolean) => css`
	&:active:not(:disabled) {
		${bevel && pressed}
		padding: ${pressedPadding(size)};
	}
`;

const colored = (background: string, color: string) => css`
	background: ${background};
	color: ${color};
	${raisedButton}
`;

const getVariantStyles = (variant: ButtonVariant) => {
	switch (variant) {
		case 'primary':
			return colored(SYS.highlight, SYS.highlightText);

		case 'secondary':
			return colored(SYS.buttonFace, SYS.buttonText);

		case 'success':
			return colored(SUCCESS, WHITE);

		case 'warning':
			return colored(WARN, BLACK);

		case 'error':
			return colored(ERROR, WHITE);

		case 'outline':
			return css`
				background: ${SYS.buttonFace};
				color: ${SYS.buttonText};
				border: 1px solid ${SYS.windowFrame};
			`;

		case 'flat':
		default:
			return css`
				background: transparent;
				color: ${SYS.buttonText};
				border: 1px solid transparent;

				/* Like a toolbar button, the edge shows under the pointer. */
				&:hover:not(:disabled),
				&:focus-visible:not(:disabled) {
					${raisedButton}
				}
			`;
	}
};

export const Button = styled.button<{
	$size: ButtonSize;
	variant: ButtonVariant;
	$isButtonGroup?: boolean;
	$disableClickEffect?: boolean;
}>`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	position: relative;
	box-sizing: border-box;
	margin: 0;

	min-width: ${(props) => SIZES[props.$size].minWidth}px;
	height: ${(props) => SIZES[props.$size].height}px;
	padding: ${(props) =>
		`${SIZES[props.$size].padY}px ${SIZES[props.$size].padX}px`};

	font-family: ${SYSTEM_FONT};
	font-size: ${(props) => SIZES[props.$size].font}px;
	font-weight: normal;
	text-align: center;
	line-height: 1;
	white-space: nowrap;

	border-radius: 0;
	cursor: pointer;

	box-shadow: none;
	transition: none;
	text-decoration: none;
	user-select: none;

	${focusVisible(-4)}

	${(props) => getVariantStyles(props.variant)}

	${(props) =>
		!props.$disableClickEffect &&
		buttonPress(props.$size, props.variant !== 'outline')}

	&:disabled {
		cursor: not-allowed;
		${disabledText}
		${(props) => props.variant !== 'flat' && `background: ${SYS.buttonFace};`}
		filter: none;
		transform: none;
	}

	/* Flat black borders of neighbours in a ButtonGroup share one line. */
	${(props) =>
		props.$isButtonGroup &&
		props.variant === 'outline' &&
		css`
			& + & {
				margin-left: -1px;
			}
		`}

	&[aria-busy='true'] {
		cursor: progress;
		position: relative;

		&::after {
			content: '...';
			position: absolute;
			right: 4px;
			animation: ${loading} 1s infinite;
			${reducedMotion}
		}
	}
`;
