import { Theme } from '@emotion/react';
import { BLACK, WHITE } from './colors';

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

const LIGHT = ['warn', 'greyscale'];

/** Fill for a colour name. A theme colour of the same name wins. */
export const systemColor = (color: string, theme?: Theme): string =>
	theme?.colors?.[color] ?? SYSTEM_COLORS[color] ?? color;

/** Text colour that reads on `systemColor(color)`. */
export const systemTextColor = (color: string): string =>
	LIGHT.includes(color) ? BLACK : WHITE;
