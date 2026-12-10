import styled from '@emotion/styled';
import { pressed, raised, raisedButton, sunken } from '../../constants/bevels';
import { SYSTEM_FONT } from '../../constants/fonts';
import { focusVisible, reducedMotion } from '../../constants/states';
import { SYS } from '../../constants/system';
import { glyph } from '../../themes/glyphs';

export const CarouselWrapper = styled.div`
	position: relative;
	overflow: hidden;

	background: ${SYS.buttonFace};
	${sunken};
	/* Keeps the slides off the inner line of the edge */
	box-sizing: border-box;
	padding: 1px;

	width: 100%;
	height: 100%;
	min-height: 200px;
	font-family: ${SYSTEM_FONT};
`;

export const CarouselNav = styled.div`
	position: absolute;
	bottom: 8px;
	left: 50%;
	transform: translateX(-50%);
	display: flex;
	gap: 4px;
	padding: 4px 8px;

	background: ${SYS.buttonFace};
	${raised};
`;

export const CarouselDot = styled.button<{ $isActive: boolean }>`
	box-sizing: border-box;
	width: 9px;
	height: 9px;
	margin: 0;
	padding: 0;

	background: ${(props) => (props.$isActive ? SYS.highlight : SYS.buttonFace)};
	${(props) => (props.$isActive ? pressed : raisedButton)};

	${focusVisible(1)}
`;

export const CarouselTrack = styled.div`
	display: flex;
	width: 100%;
	height: 100%;
	transition: transform 0.3s ease-in-out;
	${reducedMotion}
`;

export const CarouselItem = styled.div<{ $active: boolean }>`
	/* Off-screen slides are hidden once the slide transition ends so their
	   content leaves the tab order. */
	visibility: ${(props) => (props.$active ? 'visible' : 'hidden')};
	transition: visibility 0s linear ${(props) => (props.$active ? '0s' : '0.3s')};
	${reducedMotion}
	width: 100%;
	height: 100%;
	flex-shrink: 0;
	display: flex;
	align-items: center;
	justify-content: center;

	& > * {
		width: 100%;
		height: 100%;
	}

	& img {
		max-width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}
`;

const arrow = (path: string) =>
	`url("data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns='http://www.w3.org/2000/svg' width='4' height='7' shape-rendering='crispEdges'><path d='${path}'/></svg>`,
	)}")`;

const ARROWS = {
	left: glyph(
		'arrow-left',
		arrow('M3 0h1v7H3zM2 1h1v5H2zM1 2h1v3H1zM0 3h1v1H0z'),
	),
	right: glyph(
		'arrow-right',
		arrow('M0 0h1v7H0zM1 1h1v5H1zM2 2h1v3H2zM3 3h1v1H3z'),
	),
};

export const CarouselButton = styled.button<{
	$position: 'left' | 'right';
}>`
	position: absolute;
	top: 50%;
	${(props) => props.$position}: 8px;
	transform: translateY(-50%);

	box-sizing: border-box;
	width: 23px;
	height: 23px;
	margin: 0;
	padding: 0;

	background: ${SYS.buttonFace} ${(props) => ARROWS[props.$position]} no-repeat
		center;
	${raisedButton};

	color: ${SYS.buttonText};

	/* Only the arrow moves when the button is held down */
	&:active {
		${pressed};
		background-position: calc(50% + 1px) calc(50% + 1px);
	}

	${focusVisible(-4)}
`;
