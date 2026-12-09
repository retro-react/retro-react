import styled from '@emotion/styled';
import {
	BLACK,
	WIN31_BUTTON_FACE,
	WIN31_BUTTON_HIGHLIGHT,
	WIN31_BUTTON_SHADOW,
} from '../../constants/colors';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { DITHER } from '../../constants/patterns';
import { disabledText, focusVisible } from '../../constants/states';
import type { ToolbarSize } from './Toolbar';

// Width and height of a button. Medium is the 24x22 Windows 95 toolbar
// button, which holds a 16x15 image.
const BUTTON_SIZES: Record<ToolbarSize, [string, string]> = {
	small: ['22px', '20px'],
	medium: ['24px', '22px'],
	large: ['40px', '38px'],
};

export const Toolbar = styled.div<{ $size: ToolbarSize }>`
	--toolbar-button-size: ${({ $size }) => BUTTON_SIZES[$size][0]};
	--toolbar-button-height: ${({ $size }) => BUTTON_SIZES[$size][1]};
	display: flex;
	align-items: center;
	flex-wrap: wrap;
	gap: 0;
	box-sizing: border-box;
	padding: 2px;
	background: ${WIN31_BUTTON_FACE};
	color: ${BLACK};
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	user-select: none;
`;

export const ToolbarButton = styled.button`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: 4px;
	box-sizing: border-box;
	min-width: var(--toolbar-button-size, 24px);
	height: var(--toolbar-button-height, 22px);
	margin: 0;
	padding: 2px 3px;
	/* Flat until hovered: the edge only swaps in its colours. */
	border: 1px solid transparent;
	border-radius: 0;
	background: transparent;
	color: ${BLACK};
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	line-height: 1;
	cursor: pointer;

	${focusVisible(-3)}

	/* The thin one-line edge of a flat toolbar button. */
	&:hover:not(:disabled),
	&:focus-visible {
		border-color: ${WIN31_BUTTON_HIGHLIGHT} ${WIN31_BUTTON_SHADOW}
			${WIN31_BUTTON_SHADOW} ${WIN31_BUTTON_HIGHLIGHT};
	}

	&:active:not(:disabled),
	&[aria-pressed='true'] {
		border-color: ${WIN31_BUTTON_SHADOW} ${WIN31_BUTTON_HIGHLIGHT}
			${WIN31_BUTTON_HIGHLIGHT} ${WIN31_BUTTON_SHADOW};
		padding: 3px 2px 1px 4px;
	}

	/* A button that stays down is filled with the white and grey dither. */
	&[aria-pressed='true']:not(:hover):not(:active) {
		background-image: ${DITHER};
	}

	&:disabled {
		${disabledText}
		cursor: not-allowed;
	}
`;

export const ToolbarSeparator = styled.div`
	align-self: stretch;
	width: 0;
	margin: 2px 3px;
	border-left: 1px solid ${WIN31_BUTTON_SHADOW};
	border-right: 1px solid ${WIN31_BUTTON_HIGHLIGHT};
`;
