import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { CSSProperties } from 'react';
import { RAINBOW_GRADIENT } from '../../constants/colors';
import { SYSTEM_FONT } from '../../constants/fonts';
import { reducedMotion } from '../../constants/states';
import { SYS } from '../../constants/system';
import { systemColor } from '../../constants/systemColors';
import { themeOverride } from '../../utils/getColorScheme';
import { terminalBlink } from '../../utils/retroEffects';
import { fontSizeForVariant } from './responsiveVariants';
import { TextVariant } from './Text';

// Named colors that would not read as text on a light surface.
const TEXT_COLORS: Record<string, string> = {
	warn: '#808000',
	greyscale: SYS.grayText,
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
					1px 1px 0 ${SYS.buttonHighlight},
					2px 2px 0 ${SYS.buttonShadow};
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
		// The default black stands for the text colour of the colour scheme.
		props.$color === '#000000'
			? SYS.buttonText
			: (themeOverride(props.$color, props.theme) ??
				TEXT_COLORS[props.$color] ??
				systemColor(props.$color, props.theme))};
	${(props) =>
		props.$color === 'rainbow'
			? css`
					background: linear-gradient(to right, ${RAINBOW_GRADIENT.join(',')});
					-webkit-background-clip: text;
					-webkit-text-fill-color: transparent;
				`
			: ''}
`;
