import styled from '@emotion/styled';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { disabledText, selectedHighlight } from '../../constants/states';
import { DESKTOP_TEXT } from '../../constants/system';

export const DesktopIcon = styled.button`
	display: inline-flex;
	flex-direction: column;
	align-items: center;
	gap: 4px;
	box-sizing: border-box;
	width: 76px;
	margin: 0;
	padding: 2px;
	border: 0;
	border-radius: 0;
	background: transparent;
	/* White on a dark desktop and black on a light one, as in Windows. */
	color: ${DESKTOP_TEXT};
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.SMALL};
	line-height: 1.2;
	text-align: center;
	cursor: pointer;
	user-select: none;

	&:focus {
		outline: none;
	}

	/* Windows draws the focus rectangle around the label, not the whole icon,
	   so the shared focusVisible() helper does not fit here. */
	&[aria-pressed='true'] .desktopicon-label,
	&:focus-visible .desktopicon-label {
		outline: 1px dotted currentColor;
		outline-offset: -1px;
	}

	&[aria-pressed='true'] .desktopicon-label {
		${selectedHighlight}
	}

	&:disabled {
		cursor: not-allowed;
	}

	&:disabled .desktopicon-label {
		${disabledText}
	}
`;

export const DesktopIconImage = styled.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 32px;
	height: 32px;
	flex-shrink: 0;
`;

export const DesktopIconLabel = styled.span`
	max-width: 100%;
	padding: 1px 3px;
	overflow-wrap: break-word;
`;
