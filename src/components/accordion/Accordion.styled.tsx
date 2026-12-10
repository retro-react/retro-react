import { css, keyframes } from '@emotion/react';
import styled from '@emotion/styled';
import { pressed, raisedButton, sunken } from '../../constants/bevels';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import {
	disabledText,
	focusVisible,
	reducedMotion,
} from '../../constants/states';
import { SYS } from '../../constants/system';

const spin = keyframes`
	from {
		transform: rotate(0deg);
	}
	to {
		transform: rotate(360deg);
	}
`;

export const AccordionWrapper = styled.div`
	font-family: ${SYSTEM_FONT};
	margin-bottom: 2px;
	background-color: ${SYS.buttonFace};
`;

export const AccordionHeader = styled.button<{
	$disabled?: boolean;
	$loading?: boolean;
}>`
	display: flex;
	justify-content: space-between;
	align-items: center;
	box-sizing: border-box;
	min-height: 23px;
	margin: 0;
	background-color: ${SYS.buttonFace};
	${raisedButton};
	padding: 3px 6px;
	font-size: ${FONT_SIZES.NORMAL};
	font-weight: normal;
	font-family: ${SYSTEM_FONT};
	line-height: 13px;
	color: ${SYS.buttonText};
	width: 100%;
	cursor: ${(props) => (props.$disabled ? 'not-allowed' : 'pointer')};
	text-align: left;

	&:active:not(:disabled) {
		${pressed};
		padding: 4px 5px 2px 7px;
	}

	${focusVisible(-4)}

	&:disabled {
		cursor: not-allowed;
		${disabledText}
	}
`;

export const AccordionHeaderContent = styled.div`
	display: flex;
	align-items: center;
	gap: 6px;
	flex: 1;
	min-width: 0;
`;

export const AccordionIcon = styled.span`
	display: inline-flex;
	align-items: center;
	font-size: 11px;
	line-height: 1;
	flex-shrink: 0;
`;

export const AccordionTitle = styled.span`
	font-size: inherit;
	font-weight: inherit;
	color: inherit;
	flex: 1;
	min-width: 0;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
`;

export const AccordionToggleIcon = styled.span<{
	$isOpen: boolean;
	$loading?: boolean;
}>`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	font-size: 8px;
	line-height: 1;
	color: ${SYS.buttonText};
	margin-left: 8px;
	min-width: 12px;
	height: 12px;
	flex-shrink: 0;

	${(props) =>
		props.$loading &&
		css`
			animation: ${spin} 1s linear infinite;
			${reducedMotion}
		`}
`;

export const AccordionContent = styled.div<{
	$isOpen: boolean;
	$maxHeight: string;
	$animated?: boolean;
}>`
	overflow: hidden;
	max-height: ${(props) => (props.$isOpen ? props.$maxHeight : '0')};
	/* Hidden when closed so its content leaves the tab order. */
	visibility: ${(props) => (props.$isOpen ? 'visible' : 'hidden')};

	${(props) =>
		props.$animated &&
		css`
			transition:
				max-height 0.15s ease-out,
				visibility 0s linear ${props.$isOpen ? '0s' : '0.15s'};
			${reducedMotion}
		`}
`;

export const AccordionContentInner = styled.div`
	box-sizing: border-box;
	margin-top: 2px;
	padding: 6px 8px;
	background-color: ${SYS.window};
	${sunken}
	font-size: ${FONT_SIZES.NORMAL};
	line-height: 1.4;
	color: ${SYS.windowText};
`;

export const LoadingContent = styled.div`
	display: flex;
	align-items: center;
	gap: 8px;
	/* Status text, not a disabled control: grey on white is too faint. */
	color: ${SYS.windowText};
	font-style: italic;
	padding: 8px 0;
`;

export const LoadingSpinner = styled.span`
	display: inline-block;
	animation: ${spin} 1s linear infinite;
	${reducedMotion}
`;
