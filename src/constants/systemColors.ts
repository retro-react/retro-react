import { Theme } from '@emotion/react';
import getColorScheme, { themeOverride } from '../utils/getColorScheme';
import { BLACK, WHITE } from './colors';
import { SYS } from './system';

/**
 * The library colour names mapped to the 16-colour Windows palette, for
 * components that have no Windows counterpart and still have to sit next to
 * real controls.
 */
export const SYSTEM_COLORS: Record<string, string> = {
	primary: '#000080',
	secondary: '#800080',
	success: '#008000',
	error: '#800000',
	warn: '#ffff00',
	highlight: '#008080',
	greyscale: '#c0c0c0',
	'greyscale-dark': '#808080',
};

// Fills that take black text. White on the 50% grey of `greyscale-dark` is
// below a 4.5:1 contrast.
const DARK_TEXT = ['warn', 'greyscale', 'greyscale-dark'];

/** Fill for a colour name. A theme colour of the same name wins. */
export const systemColor = (color: string, theme?: Theme): string => {
	const resolved = getColorScheme(color, theme);
	return resolved === color ? (SYSTEM_COLORS[color] ?? color) : resolved;
};

/**
 * Text colour that reads on `systemColor(color)`. `primary` and `greyscale`
 * follow the colour scheme unless the theme overrides them.
 */
export const systemTextColor = (color: string, theme?: Theme): string => {
	if (!themeOverride(color, theme)) {
		if (color === 'primary') return SYS.highlightText;
		if (color === 'greyscale') return SYS.buttonText;
	}
	return DARK_TEXT.includes(color) ? BLACK : WHITE;
};
