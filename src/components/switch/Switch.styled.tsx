import styled from '@emotion/styled';
import { raisedButton, sunken } from '../../constants/bevels';
import {
	VGA_BLACK,
	WHITE,
	WIN31_BUTTON_FACE,
	WIN31_BUTTON_SHADOW,
} from '../../constants/colors';
import { SYSTEM_FONT } from '../../constants/fonts';
import getColorScheme, { ComponentColors } from '../../utils/getColorScheme';
import { SwitchSize, SwitchVariant } from './Switch';

// The thumb fills the track height inside its 2px sunken edge.
const SIZES: Record<SwitchSize, { width: number; height: number }> = {
	small: { width: 32, height: 16 },
	medium: { width: 40, height: 20 },
	large: { width: 48, height: 24 },
};

export const Switch = styled.label<{ $size: SwitchSize; $disabled: boolean }>`
	position: relative;
	display: inline-block;
	flex-shrink: 0;
	font-family: ${SYSTEM_FONT};
	cursor: ${(props) => (props.$disabled ? 'not-allowed' : 'pointer')};
	width: ${({ $size }) => SIZES[$size].width}px;
	height: ${({ $size }) => SIZES[$size].height}px;
`;

export const SwitchInput = styled.input`
	opacity: 0;
	width: 0;
	height: 0;
	margin: 0;
	position: absolute;
`;

export const SwitchSlider = styled.span<{
	$variant: SwitchVariant;
	$size: SwitchSize;
	$color: ComponentColors | 'greyscale';
	$disabled: boolean;
}>`
	position: absolute;
	box-sizing: border-box;
	cursor: ${(props) => (props.$disabled ? 'not-allowed' : 'pointer')};
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background: ${(props) => (props.$disabled ? WIN31_BUTTON_FACE : WHITE)};
	${sunken}
	border-radius: ${({ $variant }) => ($variant === 'rounded' ? '20px' : '0')};
	transition: none;

	&:before {
		position: absolute;
		box-sizing: border-box;
		content: '';
		left: 1px;
		top: 1px;
		width: ${({ $size }) => SIZES[$size].height - 4}px;
		height: ${({ $size }) => SIZES[$size].height - 4}px;
		background: ${WIN31_BUTTON_FACE};
		${raisedButton}
		border-radius: ${({ $variant }) => ($variant === 'rounded' ? '50%' : '0')};
		transition: none;
	}

	input:checked + &:before {
		transform: translateX(
			${({ $size }) => SIZES[$size].width - SIZES[$size].height}px
		);
	}

	input:focus-visible + & {
		outline: 1px dotted ${VGA_BLACK};
		outline-offset: 1px;
	}

	input:checked + & {
		background: ${(props) =>
			props.$disabled || props.$color === 'greyscale'
				? WIN31_BUTTON_SHADOW
				: getColorScheme(props.$color, props.theme)};
	}
`;
