import { css } from '@emotion/react';
import { raised, sunken } from '../../constants/bevels';
import { BLACK } from '../../constants/colors';
import { SYSTEM_FONT, TERMINAL_FONT } from '../../constants/fonts';
import { disabledText, focusVisible } from '../../constants/states';
import { SYS, SYS_FALLBACK } from '../../constants/system';
import {
	type DropButtonHeight,
	type DropButtonState,
	glyph,
} from '../../themes/glyphs';

// Metrics and looks shared by the single-line fields (Input, PasswordInput,
// Select, Autocomplete, NumberInput, DatePicker), so they line up in a row.

export type FieldSize = 'small' | 'medium' | 'large';
export type FieldVariant = 'classic' | 'filled' | 'outlined' | 'terminal';

/** Outer height, including the 2px edge on each side. */
export const FIELD_SIZES: Record<
	FieldSize,
	{ height: number; fontSize: string; padding: string }
> = {
	small: { height: 21, fontSize: '11px', padding: '2px 4px' },
	medium: { height: 23, fontSize: '11px', padding: '3px 4px' },
	large: { height: 26, fontSize: '11px', padding: '4px 4px' },
};

export const isFieldSize = (size: string): size is FieldSize =>
	size in FIELD_SIZES;

// The built-in images are drawn in Windows Standard. A colour scheme
// replaces them through the glyph variables.
const FACE = SYS_FALLBACK.buttonFace;
const GREY = SYS_FALLBACK.buttonShadow;

const svg = (width: number, height: number, body: string) =>
	`url("data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}'>${body}</svg>`,
	)}")`;

const DOWN_PATH = 'h7v1h-1v1h-1v1h-1v1h-1v-1h-1v-1h-1v-1h-1z';

/**
 * 7x4 pixel triangle pointing down. Without a colour it is the black arrow
 * of a button, which a colour scheme redraws in its button text colour.
 */
export const arrowDown = (color?: string) =>
	color
		? svg(7, 4, `<path d='M0 0${DOWN_PATH}' fill='${color}'/>`)
		: glyph(
				'arrow-down',
				svg(7, 4, `<path d='M0 0${DOWN_PATH}' fill='${BLACK}'/>`),
			);

/** 8x7 pixel X used on small clear buttons. */
export const CLOSE_GLYPH = glyph(
	'close',
	svg(
		8,
		7,
		`<path d='M0 0h2v1h1v1h2V1h1V0h2v1H7v1H6v1H5v1h1v1h1v1h1v1H6V6H5V5H3v1H2v1H0V6h1V5h1V4h1V3H2V2H1V1H0V0z' fill='${BLACK}'/>`,
	),
);

/**
 * 11x10 yellow warning triangle shown before an error message. It is an
 * icon, so it keeps its colours in every colour scheme.
 */
export const WARNING_GLYPH = svg(
	11,
	10,
	`<path d='M5 0h1v1h1v2h1v2h1v2h1v2h1v1H0V9h1V7h1V5h1V3h1V1h1z' fill='#000'/>` +
		`<path d='M5 1h1v2h1v2h1v2h1v2H2V7h1V5h1V3h1z' fill='#ffff00'/>` +
		`<path d='M5 3h1v3H5zM5 7h1v1H5z' fill='#000'/>`,
);

/**
 * The 16px wide arrow button of a drop-down list, drawn as a background so
 * it also works on a native select. `height` is the field height less its
 * 2px edges.
 */
export const dropButton = (height: number, state: DropButtonState = 'rest') =>
	glyph(
		`drop-${height as DropButtonHeight}-${state}`,
		builtInDropButton(height, state),
	);

// The drop button in Windows Standard, for when no colour scheme is applied.
const builtInDropButton = (height: number, state: DropButtonState) => {
	const y = Math.floor((height - 4) / 2);
	if (state === 'pressed') {
		return svg(
			16,
			height,
			`<path d='M0 0h16v${height}H0z' fill='${GREY}'/>` +
				`<path d='M1 1h14v${height - 2}H1z' fill='${FACE}'/>` +
				`<path d='M5 ${y + 1}${DOWN_PATH}' fill='#000'/>`,
		);
	}
	return svg(
		16,
		height,
		`<path d='M0 0h15v1H1v${height - 2}H0z' fill='#fff'/>` +
			`<path d='M1 1h13v1H2v${height - 4}H1z' fill='#dfdfdf'/>` +
			`<path d='M15 0h1v${height}H0v-1h15z' fill='#000'/>` +
			`<path d='M14 1h1v${height - 2}H1v-1h13z' fill='#808080'/>` +
			`<path d='M2 2h12v${height - 4}H2z' fill='${FACE}'/>` +
			(state === 'disabled'
				? `<path d='M5 ${y + 1}${DOWN_PATH}' fill='#fff'/>` +
					`<path d='M4 ${y}${DOWN_PATH}' fill='${GREY}'/>`
				: `<path d='M4 ${y}${DOWN_PATH}' fill='#000'/>`),
	);
};

/** Reset shared by every field element. */
export const fieldBase = css`
	box-sizing: border-box;
	margin: 0;
	border-radius: 0;
	font-family: ${SYSTEM_FONT};
	font-size: 11px;
	line-height: normal;
	transition: none;
	-webkit-appearance: none;
	appearance: none;
`;

export const fieldSize = (size: FieldSize) => css`
	height: ${FIELD_SIZES[size].height}px;
	padding: ${FIELD_SIZES[size].padding};
	font-size: ${FIELD_SIZES[size].fontSize};
`;

const placeholder = css`
	&::placeholder {
		color: ${SYS.grayText};
		font-style: normal;
		opacity: 1;
	}
`;

// A read-only field turns grey through this property rather than its own
// background-color, so a background set through sx still wins. Emotion puts
// sx into the field's main rule, which a :read-only rule would beat.
const READ_ONLY_FACE = '--retro-field-read-only-face';
const fieldFace = (face: string) => `var(${READ_ONLY_FACE}, ${face})`;

const greyWhenInactive = css`
	&:read-only:not(select) {
		${READ_ONLY_FACE}: ${SYS.buttonFace};
	}

	&:disabled {
		background-color: ${SYS.buttonFace};
		${disabledText}
		cursor: not-allowed;
	}
`;

/**
 * The look of a text field for each variant. A Windows text field shows
 * focus with its caret alone, so the classic and outlined looks draw no
 * focus rectangle.
 */
export const fieldVariant = (variant: FieldVariant) => {
	switch (variant) {
		case 'filled':
			return css`
				${raised}
				background-color: ${SYS.buttonFace};
				color: ${SYS.buttonText};
				${placeholder}
				${focusVisible(-3)}
				${greyWhenInactive}
			`;
		case 'outlined':
			return css`
				border: 1px solid ${SYS.buttonShadow};
				box-shadow: none;
				background-color: ${fieldFace(SYS.window)};
				color: ${SYS.windowText};
				${placeholder}
				outline: none;

				&:focus {
					outline: none;
					border-color: ${SYS.windowFrame};
				}

				${greyWhenInactive}
			`;
		case 'terminal':
			return css`
				${sunken}
				background-color: #1a1a1a;
				color: #90ee90;
				font-family: ${TERMINAL_FONT};
				letter-spacing: 0.02em;

				&::placeholder {
					color: rgba(144, 238, 144, 0.4);
					font-style: normal;
					opacity: 1;
				}

				${focusVisible(-3)}

				&:disabled {
					background-color: #0f0f0f;
					color: #444;
					cursor: not-allowed;
				}
			`;
		case 'classic':
		default:
			return css`
				${sunken}
				background-color: ${fieldFace(SYS.window)};
				color: ${SYS.windowText};
				${placeholder}
				outline: none;
				${greyWhenInactive}
			`;
	}
};

export const fieldLabel = css`
	display: block;
	margin-bottom: 3px;
	font-family: ${SYSTEM_FONT};
	font-size: 11px;
	font-weight: normal;
	line-height: 13px;
	color: ${SYS.buttonText};
`;

export const fieldHelper = css`
	margin-top: 3px;
	font-family: ${SYSTEM_FONT};
	font-size: 11px;
	line-height: 13px;
	color: ${SYS.buttonText};
`;

/** Error text below a field: black system text after a warning triangle. */
export const fieldError = css`
	${fieldHelper}
	padding-left: 15px;
	background: ${WARNING_GLYPH} no-repeat 0 1px;
`;
