import styled from '@emotion/styled';
import { windowFrame } from '../../constants/bevels';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { SPACING } from '../../constants/spacing';
import { SYS } from '../../constants/system';

const POPOVER_WIDTH = '200px';
// Above modals (1001) so a popover opened inside a dialog stays visible.
const POPOVER_Z_INDEX = 1100;

export const PopoverContent = styled.div<{
	$top?: number;
	$left?: number;
}>`
	box-sizing: border-box;
	position: absolute;
	z-index: ${POPOVER_Z_INDEX};
	width: ${POPOVER_WIDTH};

	background: ${SYS.buttonFace};
	${windowFrame}

	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	color: ${SYS.buttonText};

	transform: translate(-50%, 10px);

	${({ $top }) => $top !== undefined && `top: ${$top}px;`}
	${({ $left }) => $left !== undefined && `left: ${$left}px;`}

	padding: ${SPACING.MD};

	line-height: 1.3;
`;
