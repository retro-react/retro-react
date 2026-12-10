import styled from '@emotion/styled';
import { Flex } from 'theme-ui';
import { sunken } from '../../constants/bevels';
import { BLACK } from '../../constants/colors';
import { SYSTEM_FONT } from '../../constants/fonts';
import { DITHER } from '../../constants/patterns';
import { disabledText, focusVisible } from '../../constants/states';
import { SYS, SYS_FALLBACK } from '../../constants/system';
import { glyph } from '../../themes/glyphs';
import getColorScheme from '../../utils/getColorScheme';
import type { CheckboxColor } from './Checkbox';

// The 7x7 pixel tick of a Windows 95 check box.
const tick = (color: string) =>
	`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='7' height='7'%3E%3Cpath d='M7 0H6v1H5v1H4v1H3v1H2V3H1V2H0v3h1v1h1v1h1V6h1V5h1V4h1V3h1V0z' fill='${encodeURIComponent(
		color,
	)}'/%3E%3C/svg%3E")`;

const GREY = SYS_FALLBACK.buttonShadow;

// An image cannot read a CSS variable, so a colour that follows the colour
// scheme is drawn in its Windows Standard value.
const tickColor = (color: string) =>
	/^var\(--[\w-]+, (.+)\)$/.exec(color)?.[1] ?? color;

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
	background-color: ${SYS.window};
	${sunken}

	&::before {
		content: '';
		position: absolute;
		top: 2px;
		left: 2px;
		width: 7px;
		height: 7px;
		opacity: 0;
		/* The tick is black, or the text colour of the colour scheme, unless a
		   colour other than the default is asked for. */
		background-image: ${(props) =>
			props.$color === 'primary'
				? glyph('tick', tick(BLACK))
				: tick(tickColor(getColorScheme(props.$color, props.theme)))};
	}

	&:checked::before {
		opacity: 1;
	}

	/* Third state: a dithered box with a grey tick. */
	&:indeterminate {
		background-color: ${SYS.buttonFace};
		background-image: ${DITHER};

		&::before {
			opacity: 1;
			background-image: ${glyph('tick-gray', tick(GREY))};
		}
	}

	&:active:not([disabled]) {
		background-color: ${SYS.buttonFace};
		background-image: none;
	}

	${focusVisible(1)}

	&:disabled {
		cursor: not-allowed;
		background-color: ${SYS.buttonFace};
		background-image: none;

		&::before {
			background-image: ${glyph('tick-gray', tick(GREY))};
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
	color: ${SYS.buttonText};
	${(props) => props.$disabled && disabledText}
	${(props) => props.$disabled && 'cursor: not-allowed;'}

	&:active input:not([disabled]) {
		background-color: ${SYS.buttonFace};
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
