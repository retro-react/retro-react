import styled from '@emotion/styled';
import { statusField } from '../../constants/bevels';
import { BLACK, WIN31_BUTTON_FACE } from '../../constants/colors';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { SIZE_GRIP } from '../window/Window.styled';

export const StatusBar = styled.div<{ $sizeGrip: boolean }>`
	display: flex;
	align-items: stretch;
	gap: 2px;
	box-sizing: border-box;
	padding: 2px 0 0;
	background: ${WIN31_BUTTON_FACE};
	color: ${BLACK};
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	${({ $sizeGrip }) =>
		$sizeGrip &&
		`
		padding-right: 14px;
		background-image: ${SIZE_GRIP};
		background-repeat: no-repeat;
		background-position: right bottom;
	`}
`;

export const StatusBarField = styled.div<{ $grow: boolean }>`
	flex: ${({ $grow }) => ($grow ? '1 1 0' : '0 0 auto')};
	min-width: 0;
	box-sizing: border-box;
	min-height: 18px;
	padding: 1px 3px;
	${statusField}
	line-height: 14px;
	overflow: hidden;
	white-space: nowrap;
	text-overflow: ellipsis;
`;
