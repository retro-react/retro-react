import styled from '@emotion/styled';
import { Flex } from 'theme-ui';
import { sunken } from '../../constants/bevels';
import {
	VGA_BLACK,
	WHITE,
	WIN31_BUTTON_FACE,
	WIN31_BUTTON_SHADOW,
} from '../../constants/colors';
import { SYSTEM_FONT } from '../../constants/fonts';
import { DITHER } from '../../constants/patterns';
import { disabledText, focusVisible } from '../../constants/states';
import getColorScheme from '../../utils/getColorScheme';
import type { CheckboxColor } from './Checkbox';

// The 7x7 pixel tick of a Windows 95 check box.
const tick = (color: string) =>
	`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='7' height='7'%3E%3Cpath d='M7 0H6v1H5v1H4v1H3v1H2V3H1V2H0v3h1v1h1v1h1V6h1V5h1V4h1V3h1V0z' fill='${encodeURIComponent(
		color,
	)}'/%3E%3C/svg%3E")`;

export const Checkbox = styled.input<{
	$color: CheckboxColor;
}>`
	-webkit-appearance: none;
	-moz-appearance: none;
	appearance: none;
	margin: 0;

	position: relative;
	flex-shrink: 0;
	box-sizing: border-box;
	height: 13px;
	width: 13px;
	cursor: pointer;
	background-color: ${WHITE};
	${sunken}

	&::before {
		content: '';
		position: absolute;
		top: 2px;
		left: 2px;
		width: 7px;
		height: 7px;
		opacity: 0;
		/* The tick is black unless a colour other than the default is asked for. */
		background-image: ${(props) =>
			tick(
				props.$color === 'primary'
					? VGA_BLACK
					: getColorScheme(props.$color, props.theme),
			)};
	}

	&:checked::before {
		opacity: 1;
	}

	/* Third state: a dithered box with a grey tick. */
	&:indeterminate {
		background-color: ${WIN31_BUTTON_FACE};
		background-image: ${DITHER};

		&::before {
			opacity: 1;
			background-image: ${tick(WIN31_BUTTON_SHADOW)};
		}
	}

	&:active:not([disabled]) {
		background-color: ${WIN31_BUTTON_FACE};
		background-image: none;
	}

	${focusVisible(1)}

	&:disabled {
		cursor: not-allowed;
		background-color: ${WIN31_BUTTON_FACE};
		background-image: none;

		&::before {
			background-image: ${tick(WIN31_BUTTON_SHADOW)};
		}
	}
`;

export const CheckboxWrapper = styled(Flex)`
	align-items: center;
`;

export const CheckboxLabel = styled.label<{
	$disabled?: boolean;
}>`
	display: inline-flex;
	align-items: center;
	cursor: pointer;
	gap: 6px;
	font-family: ${SYSTEM_FONT};
	font-size: 11px;
	line-height: 13px;
	color: ${VGA_BLACK};
	${(props) => props.$disabled && disabledText}
	${(props) => props.$disabled && 'cursor: not-allowed;'}

	&:active input:not([disabled]) {
		background-color: ${WIN31_BUTTON_FACE};
		background-image: none;
	}

	/* With a label, the focus rectangle goes around the text, as in Windows. */
	input:focus-visible {
		outline: none;
	}

	input:focus-visible + span {
		outline: 1px dotted currentColor;
		outline-offset: 1px;
	}
`;
