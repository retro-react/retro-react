import styled from '@emotion/styled';
import { BLACK, WHITE } from '../../constants/colors';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { disabledText, focusVisible } from '../../constants/states';
import { SYS, SYS_FALLBACK } from '../../constants/system';
import { glyph } from '../../themes/glyphs';

const FACE = SYS_FALLBACK.buttonFace;
const GREY = SYS_FALLBACK.buttonShadow;

export const RadioGroup = styled.fieldset`
	border: none;
	padding: 0;
	margin: 0;

	display: flex;
	flex-direction: column;
	gap: 6px;

	font-family: ${SYSTEM_FONT};
`;

// Pixel art for the 12x12 round well, since CSS radii come out blurred. The
// built-in images are in Windows Standard; a colour scheme replaces them.
const well = (fill: string) =>
	`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12'%3E%3Cpath d='M8 0H4v1H2v1H1v2H0v4h1v2h1V8H1V4h1V2h2V1h4v1h2V1H8V0z' fill='%23808080'/%3E%3Cpath d='M8 1H4v1H2v2H1v4h1v1h1V8H2V4h1V3h1V2h4v1h2V2H8V1z' fill='%23000'/%3E%3Cpath fill-rule='evenodd' d='M9 3h1v1H9V3zm1 5V4h1v4h-1zm-2 2V9h1V8h1v2H8zm-4 0v1h4v-1H4zm0 0V9H2v1h2z' fill='%23dfdfdf'/%3E%3Cpath d='M11 2h-1v2h1v4h-1v2H8v1H4v-1H2v1h2v1h4v-1h2v-1h1V8h1V4h-1V2z' fill='%23fff'/%3E%3Cpath d='M4 2h4v1h1v1h1v4H9v1H8v1H4V9H3V8H2V4h1V3h1V2z' fill='${encodeURIComponent(
		fill,
	)}'/%3E%3C/svg%3E")`;

const dot = (fill: string) =>
	`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4'%3E%3Cpath d='M3 0H1v1H0v2h1v1h2V3h1V1H3V0z' fill='${encodeURIComponent(
		fill,
	)}'/%3E%3C/svg%3E")`;

export const Radio = styled.input`
	-webkit-appearance: none;
	-moz-appearance: none;
	appearance: none;
	border: none;
	border-radius: 0;
	margin: 0;
	padding: 0;

	display: inline-block;
	position: relative;
	flex-shrink: 0;
	height: 12px;
	width: 12px;

	cursor: pointer;

	background: ${glyph('radio', well(WHITE))} no-repeat;
	transition: none;

	&::after {
		content: '';
		position: absolute;
		top: 4px;
		left: 4px;
		width: 4px;
		height: 4px;
		background: ${glyph('radio-dot', dot(BLACK))} no-repeat;
		opacity: 0;
	}

	&:checked::after {
		opacity: 1;
	}

	&:active:not([disabled]) {
		background-image: ${glyph('radio-face', well(FACE))};
	}

	&:disabled {
		cursor: not-allowed;
		background-image: ${glyph('radio-face', well(FACE))};

		&::after {
			background-image: ${glyph('radio-dot-gray', dot(GREY))};
		}
	}

	${focusVisible(1)}

	/* With a label, the focus rectangle goes around the text, as in Windows. */
	&:focus-visible:has(+ label) {
		outline: none;
	}
`;

export const RadioWrapper = styled.div`
	display: flex;
	align-items: center;
	gap: 6px;

	cursor: pointer;
	line-height: 1;
`;

export const RadioLabel = styled.label`
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	color: ${SYS.buttonText};
	cursor: pointer;
	line-height: 13px;

	input:disabled + & {
		${disabledText}
		cursor: not-allowed;
	}

	input:focus-visible + & {
		outline: 1px dotted currentColor;
		outline-offset: 1px;
	}
`;
