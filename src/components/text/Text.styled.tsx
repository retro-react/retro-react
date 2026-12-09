import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { CSSProperties } from 'react';
import { RAINBOW_GRADIENT } from '../../constants/colors';
import { SYSTEM_FONT } from '../../constants/fonts';
import { reducedMotion } from '../../constants/states';
import { systemColor } from '../../constants/systemColors';
import { terminalBlink } from '../../utils/retroEffects';
import { fontSizeForVariant } from './responsiveVariants';
import { TextVariant } from './Text';

// Named colors that would not read as text on a light surface.
const TEXT_COLORS: Record<string, string> = {
	warn: '#808000',
	greyscale: '#808080',
};

export const Text = styled.div<{
	$align: CSSProperties['textAlign'];
	$blink: boolean;
	$color: string;
	$bevel: boolean;
	$variant: TextVariant;
}>`
	font-family: ${SYSTEM_FONT};

	text-align: ${(props) => props.$align};
	margin: 0;
	padding: 0;

	${(props) =>
		props.$blink
			? css`
					animation: ${terminalBlink} 1s linear infinite;
					${reducedMotion}
				`
			: ''}

	${(props) =>
		props.$bevel
			? `
				text-shadow:
					1px 1px 0 #ffffff,
					2px 2px 0 #808080;
				font-weight: bold;
			`
			: ''}

	${(props) => {
		return css`
			font-size: ${fontSizeForVariant(props.$variant)};
			font-weight: ${props.$variant.startsWith('h') ? '700' : '400'};
		`;
	}}
	
	color: ${(props) =>
		props.theme?.colors?.[props.$color] ??
		TEXT_COLORS[props.$color] ??
		systemColor(props.$color, props.theme)};
	${(props) =>
		props.$color === 'rainbow'
			? css`
					background: linear-gradient(to right, ${RAINBOW_GRADIENT.join(',')});
					-webkit-background-clip: text;
					-webkit-text-fill-color: transparent;
				`
			: ''}
`;
