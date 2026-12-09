import { css, keyframes } from '@emotion/react';
import styled from '@emotion/styled';
import { WIN31_BUTTON_FACE } from '../../constants/colors';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { reducedMotion } from '../../constants/states';
import { systemColor, systemTextColor } from '../../constants/systemColors';
import { ComponentColors } from '../../utils/getColorScheme';
import { BadgeSize } from './Badge';

interface BadgeProps {
	$color: ComponentColors | 'highlight';
	$pulsate?: boolean;
	$size: BadgeSize;
}

const pulsate = keyframes`
	0%, 100% {
		transform: scale(1);
	}
	50% {
		transform: scale(1.1);
	}
`;

export const Badge = styled.span<BadgeProps>`
	position: absolute;
	top: -20%;
	right: -20%;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	font-family: ${SYSTEM_FONT};
	font-weight: normal;
	line-height: 1;
	box-sizing: border-box;
	background: ${({ $color, theme }) => systemColor($color, theme)};
	color: ${({ $color }) => systemTextColor($color)};
	border: 1px solid ${WIN31_BUTTON_FACE};
	border-radius: 0;
	padding: 0 2px;

	${({ $pulsate }) =>
		$pulsate &&
		css`
			animation: ${pulsate} 1.5s infinite;
			${reducedMotion}
		`}

	${({ $size }) => {
		switch ($size) {
			case 'small':
				return `
					min-width: 13px;
					min-height: 13px;
					font-size: 9px;
					top: -10%;
					right: -10%;
				`;
			case 'medium':
				return `
					min-width: 16px;
					min-height: 16px;
					font-size: ${FONT_SIZES.NORMAL};
					top: -15%;
					right: -15%;
				`;
			case 'large':
				return `
					min-width: 20px;
					min-height: 20px;
					font-size: ${FONT_SIZES.MEDIUM};
					top: -20%;
					right: -20%;
				`;
		}
	}};
`;
