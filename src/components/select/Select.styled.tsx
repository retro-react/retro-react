import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { pressed, raised, raisedButton, sunken } from '../../constants/bevels';
import {
	VGA_BLACK,
	VGA_WHITE,
	WIN31_BLUE,
	WIN31_BUTTON_FACE,
	WIN31_BUTTON_SHADOW,
} from '../../constants/colors';
import { SYSTEM_FONT, TERMINAL_FONT } from '../../constants/fonts';
import { disabledText, focusVisible } from '../../constants/states';
import {
	arrowDown,
	CLOSE_GLYPH,
	dropButton,
	FIELD_SIZES,
	fieldBase,
	fieldError,
	fieldLabel,
} from '../input/fieldStyles';
import { SelectSizes, SelectVariants } from './Select';

// A 16px arrow button sits inside the edge at the right, as on a Windows
// drop-down list. While the list has focus its value is highlighted navy.
const withDropButton = (size: SelectSizes) => {
	const inner = FIELD_SIZES[size].height - 4;
	const highlight = (color: string) =>
		`linear-gradient(${color}, ${color}) 2px 2px / calc(100% - 20px) calc(100% - 4px) no-repeat`;
	return css`
		background:
			${dropButton(inner)} right 1px top 1px no-repeat,
			${highlight('transparent')},
			${VGA_WHITE};

		&:focus:not(:disabled) {
			outline: none;
			color: ${VGA_WHITE};
			background:
				${dropButton(inner)} right 1px top 1px no-repeat,
				${highlight(WIN31_BLUE)},
				${VGA_WHITE};
		}

		&:active:not(:disabled) {
			background:
				${dropButton(inner, 'pressed')} right 1px top 1px no-repeat,
				${highlight('transparent')},
				${VGA_WHITE};
			color: ${VGA_BLACK};
		}

		&:disabled {
			background:
				${dropButton(inner, 'disabled')} right 1px top 1px no-repeat,
				${WIN31_BUTTON_FACE};
			${disabledText}
			cursor: not-allowed;
		}

		@media (forced-colors: active) {
			&:focus:not(:disabled) {
				forced-color-adjust: none;
				background: Highlight;
				color: HighlightText;
			}
		}
	`;
};

const getSelectVariantStyles = (variant: SelectVariants, size: SelectSizes) => {
	switch (variant) {
		case 'filled':
			return css`
				${raised}
				background: ${arrowDown()} right 6px center no-repeat
					${WIN31_BUTTON_FACE};
				color: ${VGA_BLACK};

				${focusVisible(-3)}

				&:disabled {
					${disabledText}
					cursor: not-allowed;
				}
			`;

		case 'outlined':
			return css`
				border: 1px solid ${WIN31_BUTTON_SHADOW};
				box-shadow: none;
				color: ${VGA_BLACK};
				${withDropButton(size)}

				&:focus {
					border-color: ${VGA_BLACK};
				}
			`;

		case 'terminal':
			return css`
				${sunken}
				background: ${arrowDown('#90ee90')} right 6px center no-repeat #1a1a1a;
				color: #90ee90;
				font-family: ${TERMINAL_FONT};
				letter-spacing: 0.02em;

				${focusVisible(-3)}

				&:disabled {
					background-color: #0f0f0f;
					color: #444;
					cursor: not-allowed;
				}

				option {
					background: #1a1a1a;
					color: #90ee90;
				}
			`;

		case 'classic':
		default:
			return css`
				${sunken}
				color: ${VGA_BLACK};
				${withDropButton(size)}
			`;
	}
};

export const SelectContainer = styled.div`
	position: relative;
	display: inline-block;
	width: 100%;
	font-family: ${SYSTEM_FONT};
`;

export const Select = styled.select<{
	$variant: SelectVariants;
	$size: SelectSizes;
}>`
	${fieldBase}
	width: auto;
	min-width: ${(props) => (props.$size === 'small' ? '150px' : '200px')};
	height: ${(props) => FIELD_SIZES[props.$size].height}px;
	font-size: ${(props) => FIELD_SIZES[props.$size].fontSize};
	padding: 0 20px 0 4px;
	outline: none;
	cursor: default;

	option {
		font-family: ${SYSTEM_FONT};
		background: ${VGA_WHITE};
		color: ${VGA_BLACK};
		padding: 2px 6px;
	}

	${(props) => getSelectVariantStyles(props.$variant, props.$size)}
`;

export const ClearButton = styled.button`
	position: absolute;
	box-sizing: border-box;
	right: 18px;
	top: 2px;
	bottom: 2px;
	width: 16px;
	margin: 0;
	padding: 0;
	background: ${CLOSE_GLYPH} center no-repeat ${WIN31_BUTTON_FACE};
	${raisedButton}
	${focusVisible(-3)}
	color: ${VGA_BLACK};
	cursor: pointer;

	&:active:not(:disabled) {
		${pressed}
		background-position: calc(50% + 1px) calc(50% + 1px);
	}

	&:disabled {
		cursor: not-allowed;
	}
`;

export const SelectWrapper = styled.div`
	display: inline-flex;
	flex-direction: column;
	position: relative;
	font-family: ${SYSTEM_FONT};
`;

export const Label = styled.label<{
	$variant: SelectVariants;
}>`
	${fieldLabel}

	${({ $variant }) =>
		$variant === 'terminal' &&
		css`
			font-family: ${TERMINAL_FONT};
			color: #90ee90;
			text-shadow: 0 0 8px #90ee90;
		`}
`;

export const Error = styled.span`
	${fieldError}
`;
