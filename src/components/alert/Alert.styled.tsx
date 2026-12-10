import { css, keyframes } from '@emotion/react';
import styled from '@emotion/styled';
import { pressed, raised, raisedButton } from '../../constants/bevels';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { focusVisible, reducedMotion } from '../../constants/states';
import { SYS } from '../../constants/system';
import { systemColor } from '../../constants/systemColors';
import { glyph } from '../../themes/glyphs';
import type { AlertColor, AlertPosition } from './Alert';

const slideInLeft = keyframes`
	from {
		opacity: 0;
		transform: translateX(-100%);
	}
	to {
		opacity: 1;
		transform: translateX(0);
	}
`;

const slideInRight = keyframes`
	from {
		opacity: 0;
		transform: translateX(100%);
	}
	to {
		opacity: 1;
		transform: translateX(0);
	}
`;

export const Alert = styled.div<{
	$color: AlertColor;
	$isOpenProp?: boolean;
	$position?: AlertPosition;
	$hasCloseButton?: boolean;
}>`
	display: inline-flex;
	flex-direction: column;
	position: relative;
	padding: 8px ${({ $hasCloseButton }) => ($hasCloseButton ? 28 : 10)}px 8px
		14px;
	box-sizing: border-box;
	line-height: 1.3;
	font-size: ${FONT_SIZES.NORMAL};
	font-family: ${SYSTEM_FONT};
	font-weight: normal;
	${raised};
	background: ${SYS.buttonFace};
	color: ${SYS.buttonText};
	width: 100%;
	min-height: 32px;

	border-radius: 0;

	&::before {
		content: '';
		position: absolute;
		top: 2px;
		left: 2px;
		bottom: 2px;
		width: 4px;
		background: ${({ $color, theme }) => systemColor($color, theme)};
	}

	${({ $isOpenProp, $position }) =>
		$isOpenProp &&
		css`
			animation: ${
					$position === 'top-right' || $position === 'bottom-right'
						? slideInRight
						: slideInLeft
				}
				0.2s ease-out;
			${reducedMotion}
		`}
`;

export const Title = styled.div`
	font-weight: bold;
	margin-bottom: 4px;
	color: ${SYS.buttonText};
	font-family: ${SYSTEM_FONT};
`;

// The 8x7 X of a caption button.
const CLOSE_GLYPH = glyph(
	'close',
	`url("data:image/svg+xml,${encodeURIComponent(
		"<svg xmlns='http://www.w3.org/2000/svg' width='8' height='7' shape-rendering='crispEdges'><path d='M0 0h2v1h1v1h2V1h1V0h2v1H7v1H6v1H5v1h1v1h1v1h1v1H6V6H5V5H3v1H2v1H0V6h1V5h1V4h1V3H2V2H1V1H0z'/></svg>",
	)}")`,
);

// Drawn like the close button of a window caption.
export const CloseButton = styled.button<{ $color: AlertColor }>`
	position: absolute;
	top: 5px;
	right: 5px;
	box-sizing: border-box;
	width: 16px;
	height: 14px;
	margin: 0;
	padding: 0;
	${raisedButton};
	background: ${SYS.buttonFace} ${CLOSE_GLYPH} no-repeat 3px 2px;
	color: ${SYS.buttonText};

	&:active {
		${pressed};
		background-position: 4px 3px;
	}

	${focusVisible(-3)}
`;
