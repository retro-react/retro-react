import { css, keyframes } from '@emotion/react';
import styled from '@emotion/styled';
import { statusField } from '../../constants/bevels';
import { WHITE, WIN31_BLUE, WIN31_BUTTON_FACE } from '../../constants/colors';
import { reducedMotion } from '../../constants/states';
import type { SkeletonEffect, SkeletonShape } from './Skeleton';

const scroll = keyframes`
  0% {
    background-position: 0 0;
  }
  100% {
    background-position: 0 4px;
  }
`;

const march = keyframes`
  0% {
    background-position: 0 0;
  }
  100% {
    background-position: 12px 0;
  }
`;

// White and grey checkerboard, the pattern Windows uses for scrollbar tracks.
const DITHER = `url("data:image/svg+xml,${encodeURIComponent(
	`<svg xmlns='http://www.w3.org/2000/svg' width='2' height='2' shape-rendering='crispEdges'><rect width='2' height='2' fill='${WIN31_BUTTON_FACE}'/><rect width='1' height='1' fill='${WHITE}'/><rect x='1' y='1' width='1' height='1' fill='${WHITE}'/></svg>`,
)}")`;

const toCssSize = (value: string | number) =>
	typeof value === 'number' ? `${value}px` : value;

export const StyledSkeleton = styled.div<{
	$shape: SkeletonShape;
	$height: string | number;
	$effect: SkeletonEffect;
}>`
	height: ${(props) => toCssSize(props.$height)};
	width: 100%;
	max-width: 100%;
	box-sizing: border-box;

	background-color: ${WIN31_BUTTON_FACE};
	${statusField}

	margin-bottom: 8px;
	position: relative;
	overflow: hidden;

	${(props) =>
		props.$shape === 'circle' &&
		css`
			width: ${toCssSize(props.$height)};
			border-radius: 50%;
			flex-shrink: 0;
		`};

	/* Still white and grey dither */
	${(props) =>
		props.$effect === 'dither' &&
		css`
			background-image: ${DITHER};
		`};

	/* White and grey lines that scroll down */
	${(props) =>
		props.$effect === 'scanlines' &&
		css`
			background-image: repeating-linear-gradient(
				to bottom,
				${WHITE} 0 2px,
				${WIN31_BUTTON_FACE} 2px 4px
			);
			animation: ${scroll} 1s infinite steps(4);
			${reducedMotion}
		`};

	/* Navy blocks like a progress bar, moving to the right */
	${(props) =>
		props.$effect === 'processing' &&
		css`
			&::after {
				content: '';
				position: absolute;
				inset: 1px;
				background: linear-gradient(90deg, ${WIN31_BLUE} 0 10px, transparent 0)
					0 0 / 12px 100%;
				animation: ${march} 0.6s infinite steps(6);
				${reducedMotion}
			}
		`};
`;
