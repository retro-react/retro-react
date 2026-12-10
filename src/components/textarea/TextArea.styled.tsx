import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { sunken } from '../../constants/bevels';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { classicScrollbars } from '../../constants/scrollbars';
import { disabledText } from '../../constants/states';
import { SYS } from '../../constants/system';
import { fieldError, fieldHelper, fieldLabel } from '../input/fieldStyles';
import type { TextAreaResize, TextAreaSize } from './TextArea';

const fontSizes: Record<TextAreaSize, string> = {
	small: FONT_SIZES.SMALL,
	medium: FONT_SIZES.NORMAL,
	large: FONT_SIZES.MEDIUM,
};

export const Root = styled.div`
	display: inline-flex;
	flex-direction: column;
	font-family: ${SYSTEM_FONT};
`;

export const Label = styled.label<{ $required: boolean; $disabled: boolean }>`
	${fieldLabel}

	${(props) => props.$disabled && disabledText}

	${(props) =>
		props.$required &&
		css`
			&::after {
				content: ' *';
			}
		`}
`;

export const TextArea = styled.textarea<{
	$size: TextAreaSize;
	$resize: TextAreaResize;
	$error: boolean;
}>`
	${sunken}
	box-sizing: border-box;
	min-width: 200px;
	min-height: 40px;
	margin: 0;
	padding: 3px 4px;
	background: ${SYS.window};
	color: ${SYS.windowText};
	font-family: ${SYSTEM_FONT};
	font-size: ${(props) => fontSizes[props.$size]};
	line-height: 1.3;
	resize: ${(props) => props.$resize};
	overflow: auto;
	/* A Windows text field shows focus with its caret alone. */
	outline: none;

	${classicScrollbars}

	&::placeholder {
		color: ${SYS.grayText};
		opacity: 1;
	}

	&:read-only {
		background-color: ${SYS.buttonFace};
	}

	&:disabled {
		background-color: ${SYS.buttonFace};
		${disabledText}
		cursor: not-allowed;
	}
`;

export const HelperText = styled.div<{ $error: boolean }>`
	${(props) => (props.$error ? fieldError : fieldHelper)}
`;
