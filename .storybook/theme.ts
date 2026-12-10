import { create } from 'storybook/theming';
import {
	PRIMARY,
	VGA_BLACK,
	VGA_WHITE,
	WIN31_BUTTON_FACE,
	WIN31_BUTTON_SHADOW,
} from '../src/constants/colors';

export default create({
	base: 'light',

	colorPrimary: PRIMARY,
	colorSecondary: PRIMARY,

	// Light chrome with navy accents
	appBg: VGA_WHITE,
	appContentBg: VGA_WHITE,
	appBorderColor: WIN31_BUTTON_SHADOW,
	appBorderRadius: 0,

	// Toolbar in title bar navy
	barBg: PRIMARY,
	barTextColor: VGA_WHITE,
	barSelectedColor: VGA_WHITE,
	barHoverColor: '#3030c0',

	fontBase: '"MS Sans Serif", "Tahoma", "Geneva", "Verdana", sans-serif',
	fontCode: '"Courier New", "Consolas", "Monaco", monospace',

	textColor: VGA_BLACK,
	textInverseColor: VGA_WHITE,
	textMutedColor: WIN31_BUTTON_SHADOW,

	inputBg: VGA_WHITE,
	inputBorder: WIN31_BUTTON_SHADOW,
	inputTextColor: VGA_BLACK,
	inputBorderRadius: 0,

	buttonBg: WIN31_BUTTON_FACE,
	buttonBorder: WIN31_BUTTON_SHADOW,
	booleanBg: WIN31_BUTTON_FACE,
	booleanSelectedBg: PRIMARY,

	// The brand renders as HTML: the pixel computer from retro-react/icons
	// (the same drawing as the favicon) and the package name.
	brandTitle:
		'<span style="display:inline-flex;align-items:center;gap:8px;font-weight:700;font-size:15px">' +
		'<img src="./favicon.svg" width="32" height="32" alt="" style="image-rendering:pixelated" />' +
		'retro-react</span>',
	brandUrl: 'https://github.com/retro-react/retro-react',
	brandTarget: '_blank',
});
