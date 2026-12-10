import styled from '@emotion/styled';
import { windowFrame } from '../../constants/bevels';
import { BLACK, WHITE } from '../../constants/colors';
import { SYSTEM_FONT } from '../../constants/fonts';
import { reducedMotion } from '../../constants/states';
import { SYS } from '../../constants/system';
import getColorScheme from '../../utils/getColorScheme';
import { DrawerDirection } from './Drawer';

// What a colour name of the colour scheme resolves to, with the text colour
// that goes with it. These are CSS variables, so their brightness cannot be
// measured here.
const SCHEME_TEXT: Record<string, string> = {
	[SYS.highlight]: SYS.highlightText,
	[SYS.buttonFace]: SYS.buttonText,
	[SYS.buttonShadow]: WHITE,
};

/** Black or white, whichever reads better on a hex background. */
const readableTextColor = (background: string) => {
	if (background in SCHEME_TEXT) return SCHEME_TEXT[background];
	const hex = /^#([0-9a-f]{6})$/i.exec(background)?.[1];
	if (!hex) return 'inherit';
	const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
	return r * 0.299 + g * 0.587 + b * 0.114 > 150 ? BLACK : WHITE;
};

export const DrawerContainer = styled.div<{
	$isOpen: boolean;
	$direction: DrawerDirection;
	$color?: string;
}>`
	z-index: 100;
	box-sizing: border-box;
	position: fixed;
	width: 300px;
	height: 100%;
	font-family: ${SYSTEM_FONT};
	${({ $color, theme }) => {
		// Without a colour the panel is plain grey window chrome.
		if (!$color) {
			return `
				background-color: ${SYS.buttonFace};
				color: ${SYS.buttonText};
			`;
		}
		const background = getColorScheme($color, theme);
		return `
			background-color: ${background};
			color: ${readableTextColor(background)};
		`;
	}}
	${windowFrame};
	transition: transform 0.15s ease-in-out;
	${reducedMotion}
	overflow: auto;

	/* The panel takes focus when it opens. It is not a control, so it shows
	   no focus rectangle. */
	&:focus {
		outline: none;
	}

	${({ $isOpen, $direction }) => {
		switch ($direction) {
			case 'left':
				return `
					top: 0;
					left: 0;
					transform: translateX(${!$isOpen ? '-110%' : '0'});
				`;
			case 'right':
				return `
					top: 0;
					right: 0;
					transform: translateX(${!$isOpen ? '110%' : '0'});
				`;
		}
	}};
`;

export const Backdrop = styled.div`
	z-index: 99;
	position: fixed;
	width: 100%;
	height: 100%;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background-color: transparent;
`;
