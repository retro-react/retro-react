import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { pressed, raised, raisedButton } from '../../constants/bevels';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { focusVisible } from '../../constants/states';
import { SYS } from '../../constants/system';
import { glyph } from '../../themes/glyphs';
import {
	ComponentColors,
	getTitleColor,
	getTitleTextColor,
} from '../../utils/getColorScheme';

const svg = (width: number, height: number, body: string) =>
	`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}' shape-rendering='crispEdges'%3E${body}%3C/svg%3E")`;

// The 8x7 pixel X of a Windows 95 Close button.
const CLOSE_PATH =
	'M0 0h2v1H0zM6 0h2v1H6zM1 1h2v1H1zM5 1h2v1H5zM2 2h4v1H2zM3 3h2v1H3zM2 4h4v1H2zM1 5h2v1H1zM5 5h2v1H5zM0 6h2v1H0zM6 6h2v1H6z';
const CLOSE_GLYPH = glyph('close', svg(8, 7, `%3Cpath d='${CLOSE_PATH}'/%3E`));
const CLOSE_GLYPH_DISABLED = glyph(
	'close-disabled',
	svg(
		9,
		8,
		`%3Cpath transform='translate(1 1)' fill='%23fff' d='${CLOSE_PATH}'/%3E%3Cpath fill='%23808080' d='${CLOSE_PATH}'/%3E`,
	),
);

/**
 * The 12x12 size grip drawn in the bottom right corner of a resizable
 * window or a status bar: three diagonal ridges, white over grey.
 */
export const SIZE_GRIP = glyph(
	'size-grip',
	svg(
		12,
		12,
		`%3Cpath fill='%23fff' d='M11 0h1v1h-1zM10 1h1v1h-1zM9 2h1v1H9zM8 3h1v1H8zM7 4h1v1H7zM11 4h1v1h-1zM6 5h1v1H6zM10 5h1v1h-1zM5 6h1v1H5zM9 6h1v1H9zM4 7h1v1H4zM8 7h1v1H8zM3 8h1v1H3zM7 8h1v1H7zM11 8h1v1h-1zM2 9h1v1H2zM6 9h1v1H6zM10 9h1v1h-1zM1 10h1v1H1zM5 10h1v1H5zM9 10h1v1H9zM0 11h1v1H0zM4 11h1v1H4zM8 11h1v1H8z'/%3E%3Cpath fill='%23808080' d='M11 1h1v1h-1zM10 2h2v1h-2zM9 3h2v1H9zM8 4h2v1H8zM7 5h2v1H7zM11 5h1v1h-1zM6 6h2v1H6zM10 6h2v1h-2zM5 7h2v1H5zM9 7h2v1H9zM4 8h2v1H4zM8 8h2v1H8zM3 9h2v1H3zM7 9h2v1H7zM11 9h1v1h-1zM2 10h2v1H2zM6 10h2v1H6zM10 10h2v1h-2zM1 11h2v1H1zM5 11h2v1H5zM9 11h2v1H9z'/%3E`,
	),
);

/** Title bar shared by Window and Modal: 18px tall, bold white on navy. */
export const titleBar = css`
	display: flex;
	align-items: center;
	gap: 3px;
	box-sizing: border-box;
	height: 18px;
	padding: 0 2px;
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	font-weight: bold;
	line-height: 18px;
	color: ${SYS.activeTitleText};
	flex-shrink: 0;
`;

/** Title text shared by Window and Modal. */
export const titleText = css`
	flex: 1;
	min-width: 0;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
`;

/** The 16x14 Close button of a title bar, shared by Window and Modal. */
export const captionButton = css`
	flex-shrink: 0;
	box-sizing: border-box;
	width: 16px;
	height: 14px;
	padding: 0;
	margin: 0;
	${raisedButton}
	background: ${SYS.buttonFace} ${CLOSE_GLYPH} no-repeat 3px 2px;
	color: ${SYS.buttonText};
	/* The glyph is a background image, so any text content is hidden. */
	font-size: 0;
	line-height: 0;
	cursor: pointer;

	&:active:not(:disabled) {
		${pressed}
		background-position: 4px 3px;
	}

	${focusVisible(-3)}

	&:disabled {
		background-image: ${CLOSE_GLYPH_DISABLED};
		cursor: not-allowed;
	}
`;

export const WindowContainer = styled.div<{
	$active: boolean;
}>`
	position: fixed;
	display: flex;
	flex-direction: column;
	box-sizing: border-box;
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	color: ${SYS.buttonText};
	background: ${SYS.buttonFace};
	${raised}
	/* One pixel of face between the edge and the content. */
	padding: 2px;
	user-select: none;
	z-index: ${(props) => (props.$active ? 200 : 100)};
	outline: none;
`;

export const WindowTitleBar = styled.div<{
	$color: ComponentColors | string;
	$active: boolean;
	$draggable: boolean;
}>`
	${titleBar}
	color: ${(props) =>
		props.$active
			? getTitleTextColor(props.$color, props.theme)
			: SYS.inactiveTitleText};
	background: ${(props) =>
		props.$active
			? getTitleColor(props.$color, props.theme)
			: SYS.inactiveTitle};
	cursor: ${(props) => (props.$draggable ? 'move' : 'default')};
`;

/** The caption glyphs, on the pixel grid of a 16x14 caption button. */
export const CAPTION_GLYPHS = {
	minimize: { width: 6, height: 2, left: 3, top: 8, d: 'M0 0h6v2H0z' },
	maximize: {
		width: 9,
		height: 9,
		left: 2,
		top: 1,
		d: 'M0 0h9v9H0zM1 2v6h7V2z',
	},
	restore: {
		width: 8,
		height: 9,
		left: 2,
		top: 1,
		d: 'M2 0h6v6H6V5h1V2H3v1H2zM0 3h6v6H0zM1 5v3h4V5z',
	},
} as const;

export const WindowIcon = styled.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 16px;
	height: 16px;
	flex-shrink: 0;
	overflow: hidden;
	font-size: 14px;
	line-height: 16px;
`;

export const WindowTitle = styled.span`
	${titleText}
`;

export const WindowControls = styled.div`
	display: flex;
	gap: 2px;
	flex-shrink: 0;
`;

export const WindowButton = styled.button`
	${captionButton}
`;

/** Minimize and Maximize sit edge to edge, 2px away from Close. */
export const WindowSizeControls = styled.div`
	display: flex;
	flex-shrink: 0;
`;

/**
 * Minimize, Maximize and Restore. The glyph is an inline SVG drawn in
 * `currentColor`, so it follows the colour scheme's button text.
 */
export const WindowSizeButton = styled.button`
	${captionButton}
	position: relative;
	background-image: none;

	&:active:not(:disabled) {
		background-image: none;
	}

	& > svg {
		position: absolute;
		fill: currentColor;
	}

	&:active:not(:disabled) > svg {
		transform: translate(1px, 1px);
	}
`;

export const WindowContent = styled.div`
	flex: 1;
	min-height: 0;
	overflow: auto;
	padding: 8px;
	background: ${SYS.buttonFace};
	color: ${SYS.buttonText};
	user-select: text;
`;

export const WindowResizeHandle = styled.div`
	position: absolute;
	right: 2px;
	bottom: 2px;
	width: 12px;
	height: 12px;
	cursor: nwse-resize;
	background: ${SIZE_GRIP} no-repeat;
`;
