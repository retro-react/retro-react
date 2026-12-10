import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { CRT_GREEN } from '../../constants/colors';
import { TERMINAL_FONT } from '../../constants/fonts';
import { SYS } from '../../constants/system';
import {
	fieldBase,
	fieldError,
	fieldHelper,
	fieldLabel,
	fieldSize,
	fieldVariant,
	isFieldSize,
} from './fieldStyles';
import { InputSizes, InputVariants } from './Input';

export const Input = styled.input<{
	$variant: InputVariants;
	$size: InputSizes;
	$multiline: boolean;
	$error?: boolean;
}>`
	${fieldBase}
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
				`}

	${(props) =>
		props.$multiline &&
		css`
			height: auto;
			resize: vertical;
			min-height: 60px;
			line-height: 1.3;
		`}
`;

export const InputContainer = styled.div<{
	$variant: InputVariants;
}>`
	display: flex;
	flex-direction: column;
	width: auto;
	position: relative;

	${(props) =>
		props.$variant === 'terminal' &&
		css`
			background: ${SYS.buttonText};
			padding: 4px;
			border: 4px solid #333;
		`}
`;

export const InputLabel = styled.label<{
	$variant: InputVariants;
	$required: boolean;
}>`
	${fieldLabel}

	${(props) =>
		props.$variant === 'terminal' &&
		css`
			color: ${CRT_GREEN};
			font-family: ${TERMINAL_FONT};
			text-shadow: 0 0 8px ${CRT_GREEN};
		`}

	${(props) =>
		props.$required &&
		css`
			&::after {
				content: ' *';
			}
		`}
`;

export const InputHelperText = styled.div<{
	$variant: InputVariants;
	$error: boolean;
}>`
	${(props) => (props.$error ? fieldError : fieldHelper)}

	${(props) =>
		props.$variant === 'terminal' &&
		css`
			color: ${CRT_GREEN};
			font-family: ${TERMINAL_FONT};
			opacity: 0.7;
		`}
`;
