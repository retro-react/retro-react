import styled from '@emotion/styled';
import { raised, sunken } from '../../constants/bevels';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { classicScrollbars } from '../../constants/scrollbars';
import { SPACING } from '../../constants/spacing';
import { SYS } from '../../constants/system';

export const Card = styled.div`
	box-sizing: border-box;

	background-color: ${SYS.buttonFace};
	${raised};

	padding: ${SPACING.MD};
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	color: ${SYS.buttonText};
	overflow: auto;
	${classicScrollbars}
	display: flex;
	flex-direction: column;
`;

export const CardContent = styled.div`
	margin-bottom: ${SPACING.MD};
	flex: 1;
	overflow: auto;
	font-size: ${FONT_SIZES.NORMAL};
	line-height: 1.4;

	${classicScrollbars}
`;

export const CardFooter = styled.div`
	margin-top: ${SPACING.MD};
	padding-top: ${SPACING.SM};
	display: flex;
	justify-content: center;
	align-items: center;
	font-size: ${FONT_SIZES.NORMAL};
	color: ${SYS.buttonText};
`;

export const CardTitle = styled.h2`
	font-size: ${FONT_SIZES.NORMAL};
	font-weight: bold;
	margin: 0 0 ${SPACING.MD} 0;
	font-family: ${SYSTEM_FONT};
	color: ${SYS.buttonText};
`;

export const CardImage = styled.img`
	display: block;
	width: 100%;
	${sunken};
	image-rendering: -moz-crisp-edges;
	image-rendering: -webkit-crisp-edges;
	image-rendering: pixelated;
	image-rendering: crisp-edges;
`;

export const CardImageWrapper = styled.div`
	display: flex;
	justify-content: center;
	margin-bottom: ${SPACING.MD};

	& > * {
		max-width: 100%;
		max-height: 100%;
	}
`;
