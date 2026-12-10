import { css, keyframes } from '@emotion/react';
import styled from '@emotion/styled';
import { statusField } from '../../constants/bevels';
import { SYSTEM_FONT } from '../../constants/fonts';
import { reducedMotion } from '../../constants/states';
import { SYS } from '../../constants/system';

const progressAnimation = keyframes`
	0% {
		background-position: 16px 0;
	}
	100% {
		background-position: 0 0;
	}
`;

export const ProgressBarWrapper = styled.div`
	position: relative;
	width: 100%;
	height: 100%;
	box-sizing: border-box;
	font-family: ${SYSTEM_FONT};
`;

export const ProgressBar = styled.div<{
	$value: number;
	$animated?: boolean;
}>`
	position: relative;
	box-sizing: border-box;
	width: 100%;
	height: 20px;
	background: ${SYS.buttonFace};
	${statusField}

	&::after {
		content: '';
		position: absolute;
		top: 1px;
		left: 1px;
		bottom: 1px;
		box-sizing: border-box;
		max-width: calc(100% - 2px);
		width: calc(${(props) => Math.min(Math.max(props.$value, 0), 100)}% - 2px);

		${(props) =>
			props.$animated
				? css`
						background-color: ${SYS.highlight};
						background-image: linear-gradient(
							-45deg,
							${SYS.buttonFace} 25%,
							transparent 25%,
							transparent 50%,
							${SYS.buttonFace} 50%,
							${SYS.buttonFace} 75%,
							transparent 75%,
							transparent
						);
						background-size: 16px 16px;
						animation: ${progressAnimation} 1s linear infinite;
						${reducedMotion}
					`
				: css`
						/* Navy blocks, 10px wide with 2px between them. Where
						   round() is supported the fill stops on a whole block. */
						width: round(
							up,
							calc(${Math.min(Math.max(props.$value, 0), 100)}% - 2px),
							12px
						);
						background: linear-gradient(
								90deg,
								${SYS.highlight} 0 10px,
								transparent 0
							)
							0 0 / 12px 100%;
					`}
	}

	${(props) =>
		props.$value <= 0 &&
		css`
			&::after {
				display: none;
			}
		`}
`;
