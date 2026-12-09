import styled from '@emotion/styled';
import { pressed, raisedButton, sunken } from '../../constants/bevels';
import {
	VGA_BLACK,
	VGA_WHITE,
	WIN31_BUTTON_FACE,
	WIN31_BUTTON_SHADOW,
} from '../../constants/colors';
import { SYSTEM_FONT } from '../../constants/fonts';
import { disabledText } from '../../constants/states';
import {
	FIELD_SIZES,
	fieldError,
	fieldHelper,
	fieldLabel,
} from '../input/fieldStyles';
import type { NumberInputSize } from './NumberInput';

export const Root = styled.div`
	display: inline-flex;
	flex-direction: column;
	width: 120px;
	font-family: ${SYSTEM_FONT};
`;

export const Label = styled.label<{ $disabled: boolean }>`
	${fieldLabel}

	${(props) => props.$disabled && disabledText}
`;

export const Field = styled.div<{
	$size: NumberInputSize;
	$disabled: boolean;
	$readOnly?: boolean;
}>`
	${sunken}
	display: flex;
	align-items: stretch;
	box-sizing: border-box;
	width: 100%;
	height: ${(props) => FIELD_SIZES[props.$size].height}px;
	padding: 1px;
	background: ${(props) =>
		props.$disabled || props.$readOnly ? WIN31_BUTTON_FACE : VGA_WHITE};
	font-size: ${(props) => FIELD_SIZES[props.$size].fontSize};
`;

export const Input = styled.input`
	flex: 1;
	min-width: 0;
	margin: 0;
	/* 3px here plus the 1px inside the edge matches the 4px of other fields. */
	padding: 0 3px;
	border: 0;
	border-radius: 0;
	background: transparent;
	color: ${VGA_BLACK};
	font-family: ${SYSTEM_FONT};
	font-size: inherit;
	/* A Windows text field shows focus with its caret alone. */
	outline: none;

	&:disabled {
		${disabledText}
		cursor: not-allowed;
	}
`;

// The buttons share the height inside the edge. When it is odd, the upper
// button takes the extra pixel so neither lands on half a pixel.
export const Spin = styled.div<{ $size: NumberInputSize }>`
	display: flex;
	flex-direction: column;
	flex: none;
	width: 16px;

	& > :first-of-type {
		flex: none;
		height: ${(props) => Math.ceil((FIELD_SIZES[props.$size].height - 4) / 2)}px;
	}
`;

export const SpinButton = styled.button`
	${raisedButton}
	box-sizing: border-box;
	flex: 1;
	min-height: 0;
	margin: 0;
	padding: 0;
	display: flex;
	align-items: center;
	justify-content: center;
	background: ${WIN31_BUTTON_FACE};
	color: ${VGA_BLACK};
	cursor: pointer;
	touch-action: none;

	svg {
		display: block;
		fill: currentColor;
	}

	&:active:not(:disabled) {
		${pressed}

		svg {
			transform: translate(1px, 1px);
		}
	}

	&:disabled {
		color: ${WIN31_BUTTON_SHADOW};
		cursor: not-allowed;

		svg {
			filter: drop-shadow(1px 1px 0 ${VGA_WHITE});
		}
	}
`;

export const HelperText = styled.div<{ $error: boolean }>`
	${(props) => (props.$error ? fieldError : fieldHelper)}
`;
