import styled from '@emotion/styled';
import { windowFrame } from '../../constants/bevels';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { reducedMotion } from '../../constants/states';
import { SYS } from '../../constants/system';
import {
	ComponentColors,
	getTitleColor,
	getTitleTextColor,
} from '../../utils/getColorScheme';
import { captionButton, titleBar, titleText } from '../window/Window.styled';

export const Modal = styled.div<{
	$color: ComponentColors | string;
	$open: boolean;
}>`
	position: fixed;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	z-index: 1001;

	min-width: 300px;
	max-width: 90vw;
	max-height: 90vh;

	box-sizing: border-box;
	display: flex;
	flex-direction: column;
	${windowFrame}
	/* Same frame as Window. */
	padding: 2px;
	background: ${SYS.buttonFace};

	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	color: ${SYS.buttonText};

	opacity: ${(props) => (props.$open ? 1 : 0)};
	visibility: ${(props) => (props.$open ? 'visible' : 'hidden')};
	transition:
		opacity 0.1s linear,
		visibility 0.1s linear;
	${reducedMotion}

	@media (max-width: 480px) {
		top: 10px;
		left: 10px;
		right: 10px;
		width: calc(100vw - 20px);
		max-width: none;
		transform: none;
	}
`;

export const ModalTitleBar = styled.div<{
	$color: ComponentColors | string;
}>`
	${titleBar}
	color: ${(props) => getTitleTextColor(props.$color, props.theme)};
	background: ${(props) => getTitleColor(props.$color, props.theme)};
`;

export const ModalTitle = styled.span`
	${titleText}
`;

export const ModalContent = styled.div`
	padding: 12px;
	background: ${SYS.buttonFace};
	color: ${SYS.buttonText};
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	line-height: 1.4;

	flex: 1;
	min-height: 0;
	overflow-y: auto;
`;

export const CloseButton = styled.button`
	${captionButton}
`;

export const ModalBackdrop = styled.div<{
	$open: boolean;
}>`
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	/* Windows 95 does not dim what is behind a dialog. The layer only
	   blocks clicks. */
	background-color: transparent;
	z-index: 1000;

	opacity: ${(props) => (props.$open ? 1 : 0)};
	visibility: ${(props) => (props.$open ? 'visible' : 'hidden')};
	transition:
		opacity 0.1s linear,
		visibility 0.1s linear;
	${reducedMotion}
`;
