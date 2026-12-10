import { Theme } from '@emotion/react';
import {
	ERROR,
	HIGHLIGHT,
	PRIMARY,
	SECONDARY,
	SUCCESS,
	WARN,
	WHITE,
	WIN31_BUTTON_FACE,
	WIN31_BUTTON_SHADOW,
} from '../constants/colors';
import { SYS } from '../constants/system';

export type ComponentColors =
	'primary' | 'secondary' | 'success' | 'error' | 'warn';

export const colorOptions = [
	'primary',
	'secondary',
	'success',
	'error',
	'warn',
];

// The three colour names that belong to the colour scheme. `primary` is the
// selection colour, so a scheme changes title bars, selection and primary
// controls together. Each pairs the value `defaultTheme` has with the system
// colour drawn in its place.
const SCHEME_COLORS: Record<string, [themeDefault: string, system: string]> = {
	primary: [PRIMARY, SYS.highlight],
	greyscale: [WIN31_BUTTON_FACE, SYS.buttonFace],
	'greyscale-dark': [WIN31_BUTTON_SHADOW, SYS.buttonShadow],
};

/**
 * The value a consumer's theme gives a colour name, if it gives one. For the
 * names that belong to the colour scheme, the value `defaultTheme` has does
 * not count: passing `defaultTheme` to `ThemeProvider` must not pin them.
 */
export const themeOverride = (
	color: string,
	theme?: Theme,
): string | undefined => {
	const themed: string | undefined = theme?.colors?.[color];
	if (!themed) return undefined;
	const schemeColor = SCHEME_COLORS[color];
	return schemeColor && themed.toLowerCase() === schemeColor[0].toLowerCase()
		? undefined
		: themed;
};

function getColorScheme(color: ComponentColors | string, theme?: Theme) {
	const themed = themeOverride(color, theme);
	if (themed) return themed;
	if (color in SCHEME_COLORS) return SCHEME_COLORS[color][1];

	switch (color) {
		case 'error':
			return ERROR;
		case 'success':
			return SUCCESS;
		case 'warn':
			return WARN;
		case 'secondary':
			return SECONDARY;
		case 'highlight':
			return HIGHLIGHT;
		default:
			return color;
	}
}

/** True when `primary` stands for the colour scheme, not a theme override. */
const isSchemePrimary = (color: string, theme?: Theme) =>
	color === 'primary' && !themeOverride(color, theme);

/**
 * Background of a title bar. The default `primary` is the scheme's
 * ActiveTitle; any other colour, or a `primary` set in the theme, is used as
 * given.
 */
export const getTitleColor = (color: string, theme?: Theme) =>
	isSchemePrimary(color, theme)
		? SYS.activeTitle
		: getColorScheme(color, theme);

/** Text on a title bar drawn with `getTitleColor`. */
export const getTitleTextColor = (color: string, theme?: Theme) =>
	isSchemePrimary(color, theme) ? SYS.activeTitleText : WHITE;

export default getColorScheme;
