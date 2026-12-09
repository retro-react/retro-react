import { css } from '@emotion/react';
import { WHITE, WIN31_BLUE, WIN31_BUTTON_SHADOW } from './colors';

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
	color: ${WIN31_BUTTON_SHADOW};
	text-shadow: 1px 1px 0 ${WHITE};
`;

/** Navy selection highlight that maps to system colours in high contrast. */
export const selectedHighlight = css`
	background-color: ${WIN31_BLUE};
	color: ${WHITE};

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
