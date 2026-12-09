import styled from '@emotion/styled';
import { sunken } from '../../constants/bevels';
import {
	VGA_BLACK,
	VGA_WHITE,
	WIN31_BUTTON_FACE,
	WIN31_BUTTON_SHADOW,
} from '../../constants/colors';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { focusVisible, selectedHighlight } from '../../constants/states';

export const Root = styled.div`
	display: inline-block;
	padding: 8px;
	background: ${WIN31_BUTTON_FACE};
	color: ${VGA_BLACK};
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.SMALL};
`;

export const Header = styled.div`
	display: flex;
	align-items: flex-start;
	gap: 6px;
	margin-bottom: 6px;

	.select-root {
		flex: 1;
		min-width: 0;
	}

	.select-input {
		box-sizing: border-box;
		width: 100%;
		min-width: 0;
	}

	.numberinput-root {
		flex: none;
		width: 64px;
	}
`;

export const Calendar = styled.div`
	${sunken}
	padding: 1px;
	background: ${VGA_WHITE};
`;

export const Grid = styled.table`
	border-collapse: collapse;
	border-spacing: 0;
	width: 100%;
	font: inherit;
`;

// Fixed height so the empty sixth week keeps its row.
export const Cell = styled.td`
	height: 20px;
	padding: 0;
`;

export const Weekday = styled.th`
	height: 18px;
	padding: 0;
	text-align: center;
	background: ${WIN31_BUTTON_FACE};
	color: ${VGA_BLACK};
	font-weight: normal;
`;

export const Day = styled.button<{ $selected: boolean }>`
	display: block;
	width: 100%;
	min-width: 26px;
	height: 20px;
	margin: 0;
	padding: 0;
	border: 0;
	border-radius: 0;
	background: transparent;
	color: ${VGA_BLACK};
	font: inherit;
	cursor: default;

	${focusVisible(-1)}

	&:disabled {
		color: ${WIN31_BUTTON_SHADOW};
	}

	${(props) => props.$selected && selectedHighlight}
`;
