import { Theme } from '@emotion/react';
import {
	ERROR,
	HIGHLIGHT,
	PRIMARY,
	SECONDARY,
	SUCCESS,
	WARN,
	WIN31_BUTTON_FACE,
	WIN31_BUTTON_SHADOW,
} from '../constants/colors';

export type ComponentColors =
	'primary' | 'secondary' | 'success' | 'error' | 'warn';

export const colorOptions = [
	'primary',
	'secondary',
	'success',
	'error',
	'warn',
];

function getColorScheme(color: ComponentColors | string, theme?: Theme) {
	if (theme && theme.colors && theme.colors[color]) return theme.colors[color];

	switch (color) {
		case 'error':
			return ERROR;
		case 'success':
			return SUCCESS;
		case 'warn':
			return WARN;
		case 'secondary':
			return SECONDARY;
		case 'primary':
			return PRIMARY;
		case 'greyscale':
			return WIN31_BUTTON_FACE;
		case 'greyscale-dark':
			return WIN31_BUTTON_SHADOW;
		case 'highlight':
			return HIGHLIGHT;
		default:
			return color;
	}
}

export default getColorScheme;
