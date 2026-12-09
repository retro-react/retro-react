import styled from '@emotion/styled';
import { raised } from '../../constants/bevels';
import {
	BLACK,
	WIN31_BUTTON_FACE,
	WIN31_BUTTON_HIGHLIGHT,
	WIN31_BUTTON_SHADOW,
} from '../../constants/colors';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { disabledText, selectedHighlight } from '../../constants/states';

export const MenuContainer = styled.div`
	position: relative;
	display: inline-block;
	box-sizing: border-box;
	${raised}
	/* One pixel of face between the edge and the rows, as in Windows 95. */
	padding: 2px;
	background-color: ${WIN31_BUTTON_FACE};
	color: ${BLACK};
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	min-width: 150px;
`;

export const MenuStyled = styled.ul`
	list-style: none;
	margin: 0;
	padding: 0;
`;

/* A separator is an etched line in a 9px tall block. */
export const MenuItemDivider = styled.li`
	height: 0;
	margin: 3px 1px;
	padding: 0;
	border: none;
	border-top: 1px solid ${WIN31_BUTTON_SHADOW};
	border-bottom: 1px solid ${WIN31_BUTTON_HIGHLIGHT};
`;

export const MenuItem = styled.li`
	box-sizing: border-box;
	min-height: 17px;
	padding: 2px 16px;
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	line-height: 13px;
	background-color: transparent;
	color: ${BLACK};
	cursor: default;
	position: relative;

	/* The navy bar is the focus indicator of a menu row. */
	&:focus {
		outline: none;
	}

	&:hover,
	&:active,
	&:focus-visible {
		${selectedHighlight}
	}

	&[aria-disabled='true'] {
		${disabledText}
		cursor: default;

		&:hover,
		&:active,
		&:focus-visible {
			background-color: transparent;
			color: ${WIN31_BUTTON_SHADOW};
		}
	}
`;
