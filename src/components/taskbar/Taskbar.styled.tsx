import { css } from '@emotion/react';
import styled from '@emotion/styled';
import {
	pressed,
	raised,
	raisedButton,
	statusField,
} from '../../constants/bevels';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { DITHER } from '../../constants/patterns';
import {
	disabledText,
	focusVisible,
	selectedHighlight,
} from '../../constants/states';
import { SYS } from '../../constants/system';
import { Glyph } from '../menu/menuShared';
import type { TaskbarPosition } from './Taskbar';

const buttonBase = css`
	display: inline-flex;
	align-items: center;
	gap: 4px;
	box-sizing: border-box;
	height: 22px;
	margin: 0;
	padding: 0 4px;
	${raisedButton}
	background: ${SYS.buttonFace};
	color: ${SYS.buttonText};
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	line-height: 1;
	cursor: pointer;
	user-select: none;

	${focusVisible(-4)}

	&:disabled {
		${disabledText}
		cursor: not-allowed;
	}
`;

const buttonPressed = css`
	${pressed}
	padding: 1px 3px 0 5px;
`;

export const Taskbar = styled.div<{ $position: TaskbarPosition }>`
	position: ${({ $position }) => $position};
	${({ $position }) =>
		$position !== 'static' &&
		css`
			left: 0;
			right: 0;
			bottom: 0;
			z-index: 300;
		`}
	display: flex;
	align-items: center;
	gap: 3px;
	box-sizing: border-box;
	min-height: 28px;
	padding: 2px;
	/* Only the top edge of the taskbar is on screen. */
	border: 0;
	border-top: 1px solid ${SYS.buttonLight};
	box-shadow: inset 0 1px 0 ${SYS.buttonHighlight};
	background: ${SYS.buttonFace};
	color: ${SYS.buttonText};
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	user-select: none;
`;

export const StartButton = styled.button`
	${buttonBase}
	flex-shrink: 0;
	font-weight: bold;

	&:active:not(:disabled),
	&[aria-expanded='true'] {
		${buttonPressed}
	}
`;

export const ButtonIcon = styled.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 16px;
	height: 16px;
	flex-shrink: 0;
`;

export const StartMenu = styled.div`
	position: relative;
	display: inline-flex;
	flex-shrink: 0;
`;

export const StartMenuPopup = styled.div`
	position: absolute;
	left: 0;
	bottom: 100%;
	/* Rests on the top edge of the taskbar. */
	margin-bottom: 3px;
	display: flex;
	box-sizing: border-box;
	min-width: 180px;
	padding: 2px;
	${raised}
	background: ${SYS.menu};
	color: ${SYS.menuText};
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	z-index: 1;
`;

export const StartMenuBanner = styled.div`
	display: flex;
	align-items: center;
	flex-shrink: 0;
	box-sizing: border-box;
	width: 21px;
	padding: 4px 0;
	background: ${SYS.activeTitle};
	color: ${SYS.activeTitleText};
	font-size: ${FONT_SIZES.LARGE};
	font-weight: bold;
	line-height: 21px;
	white-space: nowrap;
	/* Reads bottom to top, starting at the bottom edge. */
	writing-mode: vertical-rl;
	transform: rotate(180deg);
`;

export const StartMenuList = styled.ul`
	flex: 1;
	min-width: 0;
	margin: 0;
	padding: 0;
	list-style: none;

	&:focus {
		outline: none;
	}
`;

export const StartMenuItem = styled.li`
	position: relative;
	display: flex;
	align-items: center;
	gap: 8px;
	box-sizing: border-box;
	min-height: 36px;
	padding: 2px 24px 2px 6px;
	color: ${SYS.menuText};
	white-space: nowrap;
	cursor: default;

	/* The navy bar is the focus indicator of a menu row. */
	&:focus {
		outline: none;
	}

	&:hover,
	&:focus,
	&[aria-expanded='true'] {
		${selectedHighlight}
	}

	&[aria-disabled='true'] {
		${disabledText}
		background-color: transparent;
		cursor: default;
	}
`;

/* Submenu arrow at the right edge of a Start menu row. */
export const StartMenuArrow = styled(Glyph)`
	right: 8px;
`;

export const StartMenuItemIcon = styled.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 32px;
	height: 32px;
	flex-shrink: 0;
`;

export const StartMenuSeparator = styled.li`
	height: 0;
	margin: 3px 1px;
	border-top: 1px solid ${SYS.buttonShadow};
	border-bottom: 1px solid ${SYS.buttonHighlight};
`;

export const TaskbarButton = styled.button`
	${buttonBase}
	flex: 0 1 160px;
	min-width: 0;
	text-align: left;

	&:active:not(:disabled) {
		${buttonPressed}
	}

	&[aria-pressed='true'] {
		${buttonPressed}
		background-image: ${DITHER};
		font-weight: bold;
	}
`;

export const TaskbarButtonLabel = styled.span`
	flex: 1;
	min-width: 0;
	overflow: hidden;
	white-space: nowrap;
	text-overflow: ellipsis;
	/* Keeps descenders inside the clipped box. */
	line-height: 1.3;
`;

export const TaskbarTray = styled.div`
	display: flex;
	align-items: center;
	gap: 4px;
	flex-shrink: 0;
	box-sizing: border-box;
	height: 22px;
	margin-left: auto;
	padding: 0 8px;
	${statusField}
	background: ${SYS.buttonFace};
`;

export const TaskbarClock = styled.time`
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	color: ${SYS.buttonText};
	white-space: nowrap;
`;
