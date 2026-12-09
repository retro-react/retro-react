import styled from '@emotion/styled';
import { VGA_BLACK, WIN31_BUTTON_FACE } from '../../constants/colors';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { disabledText, selectedHighlight } from '../../constants/states';

export const Menubar = styled.div`
	display: flex;
	flex-wrap: wrap;
	padding: 0;
	background: ${WIN31_BUTTON_FACE};
	color: ${VGA_BLACK};
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
`;

export const MenubarMenu = styled.div`
	position: relative;
`;

export const Trigger = styled.button`
	display: block;
	margin: 0;
	box-sizing: border-box;
	height: 18px;
	padding: 2px 6px;
	border: 0;
	border-radius: 0;
	background: transparent;
	color: inherit;
	font: inherit;
	line-height: 14px;
	cursor: default;
	user-select: none;

	/* The navy bar is the focus indicator of a menu title. */
	&:focus {
		outline: none;
	}

	&[aria-expanded='true'],
	&:focus-visible {
		${selectedHighlight}
	}

	&:disabled {
		${disabledText}
	}
`;

export const Mnemonic = styled.span`
	text-decoration: underline;
`;

export const Dropdown = styled.div`
	position: absolute;
	top: 100%;
	left: 0;
	z-index: 10;

	.menu-item {
		white-space: nowrap;
	}
`;
