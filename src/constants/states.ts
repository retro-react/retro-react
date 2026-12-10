import { css } from '@emotion/react';
import { GRAY_TEXT_SHADOW, SYS } from './system';

/**
 * Dotted focus rectangle, shown for keyboard focus only.
 * `offset` is negative to draw inside the control, as Windows 95 does.
 */
export const focusVisible = (offset = -4) => css`
	&:focus {
		outline: none;
	}

	&:focus-visible {
		outline: 1px dotted currentColor;
		outline-offset: ${offset}px;
	}
`;

/** Embossed grey text used for disabled labels. */
export const disabledText = css`
	color: ${SYS.grayText};
	text-shadow: 1px 1px 0 ${GRAY_TEXT_SHADOW};
`;

/**
 * Selection highlight, navy with white text unless a colour scheme says
 * otherwise. It maps to the system colours in forced-colors mode.
 */
export const selectedHighlight = css`
	background-color: ${SYS.highlight};
	color: ${SYS.highlightText};

	@media (forced-colors: active) {
		forced-color-adjust: none;
		background-color: Highlight;
		color: HighlightText;
	}
`;

/** Turns off animation and transitions for users who ask for less motion. */
export const reducedMotion = css`
	@media (prefers-reduced-motion: reduce) {
		animation: none;
		transition: none;
	}
`;
