import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { raised } from '../../constants/bevels';
import {
	VGA_BLACK,
	WIN31_BUTTON_FACE,
	WIN31_BUTTON_HIGHLIGHT,
	WIN31_BUTTON_SHADOW,
} from '../../constants/colors';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { disabledText, focusVisible } from '../../constants/states';

export const TabsWrapper = styled.div`
	display: flex;
	flex-direction: column;
	font-family: ${SYSTEM_FONT};
	color: ${VGA_BLACK};
`;

export const TabList = styled.div`
	display: flex;
	align-items: flex-end;
	/* Room for the selected tab, which is 2px taller and wider. */
	padding: 2px 2px 0;
	position: relative;
	z-index: 1;
`;

export const TabItem = styled.button<{
	$isActive: boolean;
}>`
	position: relative;
	box-sizing: border-box;
	height: 20px;
	margin: 0;
	padding: 3px 6px;

	/* Raised on the top, left and right. The panel below closes the tab. */
	border: 1px solid;
	border-color: #dfdfdf #000000 transparent #dfdfdf;
	border-bottom: 0;
	border-radius: 0;
	box-shadow:
		inset -1px 0 0 ${WIN31_BUTTON_SHADOW},
		inset 1px 1px 0 ${WIN31_BUTTON_HIGHLIGHT};
	/* Cuts one pixel off each top corner. */
	clip-path: polygon(
		1px 0,
		calc(100% - 1px) 0,
		calc(100% - 1px) 1px,
		100% 1px,
		100% calc(100% + 2px),
		0 calc(100% + 2px),
		0 1px,
		1px 1px
	);

	background: ${WIN31_BUTTON_FACE};
	color: ${VGA_BLACK};

	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	font-weight: normal;
	line-height: 13px;
	white-space: nowrap;
	cursor: pointer;
	transition: none;

	${(props) =>
		props.$isActive &&
		css`
			z-index: 1;
			height: 22px;
			margin: -2px -2px 0;
			padding: 3px 8px 5px;

			/* Covers the top edge of the panel under the selected tab. */
			&::after {
				content: '';
				position: absolute;
				left: 1px;
				right: 1px;
				bottom: -2px;
				height: 2px;
				background: ${WIN31_BUTTON_FACE};
			}
		`}

	${focusVisible(-3)}

	&:disabled {
		${disabledText}
		cursor: not-allowed;
	}
`;

export const TabContent = styled.div`
	box-sizing: border-box;
	padding: 12px;
	${raised}
	background: ${WIN31_BUTTON_FACE};
	color: ${VGA_BLACK};
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	line-height: 1.4;
	min-height: 100px;
`;
