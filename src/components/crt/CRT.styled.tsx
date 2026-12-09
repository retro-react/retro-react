import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { CRT_GREEN, VGA_BLACK, VGA_BLUE } from '../../constants/colors';
import { CRT_FONT } from '../../constants/fonts';
import { reducedMotion } from '../../constants/states';
import { crtFlicker, scanlines } from '../../utils/retroEffects';
import { CRTPhosphor } from './CRT';

const phosphorColors: Record<CRTPhosphor, string> = {
	green: CRT_GREEN,
	amber: '#FFB000', // Classic amber terminal color
	white: '#FFFFFF', // White phosphor
	blue: VGA_BLUE,
};

export const CRTContainer = styled.div<{
	$flicker: boolean;
}>`
	position: relative;
	background: #1a1a1a;
	border: 20px solid #2a2a2a;
	border-radius: 10px;
	padding: 20px;
	box-shadow:
		inset 0 0 20px rgba(0, 0, 0, 0.8),
		0 0 40px rgba(0, 0, 0, 0.6);

	/* CRT monitor bezel styling */
	&::before {
		content: '';
		position: absolute;
		top: -20px;
		left: -20px;
		right: -20px;
		bottom: -20px;
		background: linear-gradient(135deg, #3a3a3a, #1a1a1a);
		border-radius: 10px;
		z-index: -1;
	}

	${(props) =>
		props.$flicker &&
		css`
			animation: ${crtFlicker} 0.15s infinite linear;
			${reducedMotion}
		`}
`;

export const CRTScreen = styled.div<{
	$curvature: boolean;
}>`
	position: relative;
	background: ${VGA_BLACK};
	min-height: 200px;
	border: 2px solid #333;
	overflow: hidden;

	${(props) =>
		props.$curvature &&
		`
		border-radius: 8px;

		&::before {
			content: '';
			position: absolute;
			top: 0;
			left: 0;
			right: 0;
			bottom: 0;
			background: radial-gradient(
				ellipse at center,
				transparent 60%,
				rgba(0, 0, 0, 0.4) 100%
			);
			pointer-events: none;
			z-index: 10;
		}
	`}
`;

export const CRTContent = styled.div<{
	$phosphor?: CRTPhosphor;
	$glowIntensity?: number;
}>`
	position: relative;
	padding: 16px;
	font-family: ${CRT_FONT};
	font-size: 14px;
	line-height: 1.2;
	color: ${(props) => phosphorColors[props.$phosphor || 'green']};
	z-index: 5;
	white-space: pre-wrap;

	/* Phosphor glow effect */
	text-shadow: ${(props) => {
		const intensity = props.$glowIntensity ?? 0.5;
		const blur = (multiplier: number) =>
			`${Math.max(0, multiplier * intensity * 2)}px`;
		return `0 0 ${blur(3)} currentColor, 0 0 ${blur(6)} currentColor,
		0 0 ${blur(9)} currentColor, 0 0 ${blur(12)} currentColor`;
	}};

	/* Letter spacing for authentic feel */
	letter-spacing: 0.05em;

	/* Ensure proper contrast and readability */
	text-rendering: optimizeLegibility;
`;

export const ScanlineOverlay = styled.div`
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background: repeating-linear-gradient(
		0deg,
		transparent,
		transparent 2px,
		rgba(0, 0, 0, 0.3) 2px,
		rgba(0, 0, 0, 0.3) 4px
	);
	pointer-events: none;
	z-index: 8;

	/* Slow sweep: a fast one strobes. */
	animation: ${scanlines} 8s infinite linear;
	${reducedMotion}
`;
