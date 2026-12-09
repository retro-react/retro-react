import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { pressed, raisedButton } from '../../constants/bevels';
import { VGA_BLACK, WIN31_BUTTON_FACE } from '../../constants/colors';
import { SYSTEM_FONT } from '../../constants/fonts';
import { disabledText, focusVisible } from '../../constants/states';
import {
	fieldBase,
	fieldSize,
	fieldVariant,
	isFieldSize,
} from '../input/fieldStyles';
import { PasswordInputSizes, PasswordInputVariants } from './PasswordInput';

export const PasswordInputContainer = styled.div`
	position: relative;
	display: inline-flex;
	align-items: center;
	font-family: ${SYSTEM_FONT};
`;

export const PasswordInputField = styled.input<{
	$variant: PasswordInputVariants;
	$size: PasswordInputSizes;
	$hasToggle?: boolean;
}>`
	${fieldBase}
	flex: 1 1 auto;
	${(props) => fieldVariant(props.$variant)}

	${(props) =>
		isFieldSize(props.$size)
			? css`
					${fieldSize(props.$size)}
					min-width: ${props.$size === 'small' ? '150px' : '200px'};
				`
			: css`
					font-size: ${props.$size};
					padding: 3px 4px;
					min-width: 200px;
				`}

	/* Room for the 16px toggle button inside the edge. */
	${(props) => props.$hasToggle !== false && 'padding-right: 20px;'}
`;

export const PasswordToggleButton = styled.button<{
	$variant: PasswordInputVariants;
}>`
	position: absolute;
	box-sizing: border-box;
	right: 2px;
	top: 2px;
	bottom: 2px;
	width: 16px;
	margin: 0;
	padding: 0;
	${raisedButton}
	background: ${WIN31_BUTTON_FACE};
	font-family: ${SYSTEM_FONT};
	font-size: 9px;
	line-height: 1;
	color: ${VGA_BLACK};
	cursor: pointer;
	display: flex;
	align-items: center;
	justify-content: center;
	${focusVisible(-3)}

	${(props) =>
		props.$variant === 'terminal' &&
		css`
			background: #333;
			color: #90ee90;
		`}

	&:active:not(:disabled),
	&[aria-pressed='true'] {
		${pressed}
		padding: 1px 0 0 1px;
	}

	&:disabled {
		${disabledText}
		cursor: not-allowed;
	}
`;
