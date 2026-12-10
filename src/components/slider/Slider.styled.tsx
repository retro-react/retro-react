import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { sunken } from '../../constants/bevels';
import { SYSTEM_FONT } from '../../constants/fonts';
import { disabledText, focusVisible } from '../../constants/states';
import { SYS, SYS_FALLBACK } from '../../constants/system';
import { glyph } from '../../themes/glyphs';
import { fieldLabel } from '../input/fieldStyles';

const THUMB_WIDTH = 11;
const THUMB_HEIGHT = 21;

// The 11x21 trackbar thumb with its point at the bottom. A disabled thumb
// has a dithered face. The built-in images are in Windows Standard; a colour
// scheme replaces them.
const thumb = (disabled = false) =>
	`url("data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns='http://www.w3.org/2000/svg' width='11' height='21'>` +
			`<defs><pattern id='d' width='2' height='2' patternUnits='userSpaceOnUse'><path d='M0 0h1v1H0zM1 1h1v1H1z' fill='#fff'/></pattern></defs>` +
			`<path d='M0 0v16h2v2h2v2h1v-1H3v-2H1V1h9V0z' fill='#fff'/>` +
			`<path d='M1 1v15h1v1h1v1h1v1h2v-1h1v-1h1v-1h1V1z' fill='${SYS_FALLBACK.buttonFace}'/>` +
			(disabled
				? `<path d='M1 1v15h1v1h1v1h1v1h2v-1h1v-1h1v-1h1V1z' fill='url(#d)'/>`
				: '') +
			`<path d='M9 1h1v15H8v2H6v2H5v-1h2v-2h2z' fill='${SYS_FALLBACK.buttonShadow}'/>` +
			`<path d='M10 0h1v16H9v2H7v2H5v1h1v-2h2v-2h2z' fill='#000'/>` +
			`</svg>`,
	)}")`;

// Where the centre of the thumb sits for a value at `percent` of the range.
const thumbCentre = (percent: number) =>
	`calc(${percent / 100} * (100% - ${THUMB_WIDTH}px) + ${(THUMB_WIDTH - 1) / 2}px)`;

export const SliderWrapper = styled.div<{
	$hasTicks?: boolean;
	$hasMarks?: boolean;
}>`
	position: relative;
	width: 100%;
	font-family: ${SYSTEM_FONT};
	padding-bottom: ${(props) =>
		props.$hasMarks ? '20px' : props.$hasTicks ? '6px' : '0'};
`;

export const SliderLabel = styled.label<{ $disabled?: boolean }>`
	${fieldLabel}
	${(props) => props.$disabled && disabledText}
`;

const track = css`
	box-sizing: border-box;
	width: 100%;
	height: 4px;
	background: ${SYS.buttonDkShadow};
	${sunken}
`;

const thumbStyles = css`
	box-sizing: border-box;
	width: ${THUMB_WIDTH}px;
	height: ${THUMB_HEIGHT}px;
	border: 0;
	border-radius: 0;
	box-shadow: none;
	background: ${glyph('thumb', thumb())} no-repeat;
`;

export const Slider = styled.input<{
	disabled: boolean;
}>`
	-webkit-appearance: none;
	appearance: none;
	display: block;
	width: 100%;
	height: 24px;
	margin: 0;
	padding: 0;
	${focusVisible(1)}
	background: transparent;
	cursor: ${(props) => (props.disabled ? 'not-allowed' : 'default')};
	position: relative;
	z-index: 1;

	&::-webkit-slider-runnable-track {
		${track}
	}

	&::-moz-range-track {
		${track}
	}

	&::-webkit-slider-thumb {
		-webkit-appearance: none;
		appearance: none;
		${thumbStyles}
		/* The channel crosses the thumb 8px below its top edge. */
		margin-top: -9px;
	}

	&::-moz-range-thumb {
		${thumbStyles}
		transform: translateY(0.5px);
	}

	&:disabled::-webkit-slider-thumb {
		background-image: ${glyph('thumb-disabled', thumb(true))};
	}

	&:disabled::-moz-range-thumb {
		background-image: ${glyph('thumb-disabled', thumb(true))};
	}
`;

export const Tooltip = styled.div<{
	$leftPosition: number;
}>`
	font-family: ${SYSTEM_FONT};
	position: absolute;
	bottom: 100%;
	left: ${(props) => props.$leftPosition}%;
	transform: translate(-50%, -4px);
	background: ${SYS.infoBk};
	border: 1px solid ${SYS.windowFrame};
	padding: 2px 3px;
	font-size: 11px;
	line-height: 13px;
	color: ${SYS.infoText};
	pointer-events: none;
	white-space: nowrap;
	z-index: 10;
	text-align: center;

	${(props) =>
		props.$leftPosition < 10 &&
		`
		left: 10%;
		transform: translate(-10%, -4px);
	`}

	${(props) =>
		props.$leftPosition > 90 &&
		`
		left: 90%;
		transform: translate(-90%, -4px);
	`}
`;

// Tick marks sit under the thumb's point, as on a Windows trackbar.
export const TickContainer = styled.div`
	position: absolute;
	top: 25px;
	left: 0;
	right: 0;
	height: 4px;
	pointer-events: none;
`;

export const Tick = styled.div<{
	$position: number;
}>`
	position: absolute;
	left: ${(props) => thumbCentre(props.$position)};
	width: 1px;
	height: 4px;
	background: ${SYS.buttonText};
`;

export const MarksContainer = styled.div<{ $disabled?: boolean }>`
	position: absolute;
	top: 31px;
	left: 0;
	right: 0;
	height: 13px;
	pointer-events: none;
	color: ${SYS.buttonText};
	${(props) => props.$disabled && disabledText}
`;

export const Mark = styled.div<{
	$position: number;
}>`
	position: absolute;
	left: ${(props) => thumbCentre(props.$position)};
	top: 0;
	transform: translateX(-50%);
	font-family: ${SYSTEM_FONT};
	font-size: 11px;
	line-height: 13px;
	white-space: nowrap;
	text-align: center;
	z-index: 5;
`;
