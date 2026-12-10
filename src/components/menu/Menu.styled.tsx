import styled from '@emotion/styled';
import { raised } from '../../constants/bevels';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { disabledText, selectedHighlight } from '../../constants/states';
import { SYS } from '../../constants/system';
import { Glyph } from './menuShared';

export const MenuContainer = styled.div`
	position: relative;
	display: inline-block;
	box-sizing: border-box;
	${raised}
	/* One pixel of face between the edge and the rows, as in Windows 95. */
	padding: 2px;
	background-color: ${SYS.menu};
	color: ${SYS.menuText};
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
	border-top: 1px solid ${SYS.buttonShadow};
	border-bottom: 1px solid ${SYS.buttonHighlight};
`;

export const MenuItem = styled.li<{ $gutter?: boolean; $extended?: boolean }>`
	box-sizing: border-box;
	min-height: 17px;
	padding: 2px 16px;
	${({ $extended }) =>
		$extended &&
		`
		display: flex;
		align-items: center;
	`}
	/* A menu with icons leaves a 16px column for them. */
	${({ $gutter }) =>
		$gutter &&
		`
		min-height: 20px;
		padding-left: 24px;
	`}
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	line-height: 13px;
	background-color: transparent;
	color: ${SYS.menuText};
	cursor: default;
	position: relative;

	/* The navy bar is the focus indicator of a menu row. */
	&:focus {
		outline: none;
	}

	&:hover,
	&:active,
	&:focus-visible,
	&[aria-expanded='true'] {
		${selectedHighlight}
	}

	&[aria-disabled='true'] {
		${disabledText}
		cursor: default;

		&:hover,
		&:active,
		&:focus-visible,
		&[aria-expanded='true'] {
			background-color: transparent;
			color: ${SYS.grayText};
		}
	}
`;

export const ItemLabel = styled.span`
	flex: 1 0 auto;
`;

export const Shortcut = styled.span`
	flex-shrink: 0;
	padding-left: 24px;
`;

/* The check mark or bullet, centred in the margin or the icon column. */
export const CheckGlyph = styled(Glyph)<{ $left: number }>`
	left: ${({ $left }) => $left}px;
`;

/* Submenu arrow at the right edge. */
export const ArrowGlyph = styled(Glyph)`
	right: 6px;
`;

export const ItemIcon = styled.span`
	position: absolute;
	top: 0;
	bottom: 0;
	left: 3px;
	display: flex;
	align-items: center;
	justify-content: center;
	width: 16px;

	& > svg,
	& > img {
		display: block;
		max-width: 16px;
		max-height: 16px;
	}
`;

/* Holds a submenu after its item. It takes no room in the list. */
export const SubmenuSlot = styled.li`
	display: contents;
`;
