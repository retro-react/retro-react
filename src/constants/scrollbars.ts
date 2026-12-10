import { css } from '@emotion/react';
import { glyph, GlyphName } from '../themes/glyphs';
import { pressed, raised } from './bevels';
import {
	VGA_BLACK,
	VGA_WHITE,
	WIN31_BUTTON_FACE,
	WIN31_BUTTON_SHADOW,
} from './colors';
import { SYS } from './system';

const svg = (body: string) =>
	`url("data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns='http://www.w3.org/2000/svg' shape-rendering='crispEdges' ${body}</svg>`,
	)}")`;

// The built-in images are drawn in Windows Standard. A colour scheme
// replaces each one through its glyph variable.

// White and grey checkerboard used for the scrollbar track.
const TRACK = svg(
	`width='2' height='2'><rect width='2' height='2' fill='${WIN31_BUTTON_FACE}'/><rect width='1' height='1' fill='${VGA_WHITE}'/><rect x='1' y='1' width='1' height='1' fill='${VGA_WHITE}'/>`,
);

const arrow = (name: GlyphName, rotation: number) =>
	glyph(
		name,
		svg(
			`width='16' height='16'><path transform='rotate(${rotation} 8 8)' d='M7 6h1v1h1v1h1v1h1v1H4V9h1V8h1V7h1z' fill='${VGA_BLACK}'/>`,
		),
	);

// Diagonal ridges of the classic size grip.
const GRIP = svg(
	`width='16' height='16'>${[3, 7, 11]
		.map(
			(n) =>
				`<path d='M16 ${n}L${n} 16' stroke='${VGA_WHITE}'/><path d='M16 ${n + 1}L${n + 1} 16M16 ${n + 2}L${n + 2} 16' stroke='${WIN31_BUTTON_SHADOW}'/>`,
		)
		.join('')}`,
);

/**
 * The Windows 95 scrollbar: 16px wide, raised thumb and arrow buttons and a
 * dithered track. `select` turns a scrollbar pseudo element into a selector.
 * These are the same rules TextArea uses.
 */
export const classicScrollbarRules = (
	select: (pseudo: string) => string,
	thumbColor: string = SYS.buttonFace,
) => css`
	${select('::-webkit-scrollbar')} {
		width: 16px;
		height: 16px;
	}

	${select('::-webkit-scrollbar-track')} {
		background-color: ${SYS.buttonFace};
		background-image: ${glyph('scrollbar-track', TRACK)};
	}

	${select('::-webkit-scrollbar-thumb')} {
		${raised}
		background-color: ${thumbColor};
	}

	${select('::-webkit-scrollbar-button')} {
		${raised}
		display: none;
		width: 16px;
		height: 16px;
		background-color: ${SYS.buttonFace};
		background-repeat: no-repeat;
		background-position: center;
	}

	${select('::-webkit-scrollbar-button:start:decrement')},
	${select('::-webkit-scrollbar-button:end:increment')} {
		display: block;
	}

	${select('::-webkit-scrollbar-button:active')} {
		${pressed}
		background-position: calc(50% + 1px) calc(50% + 1px);
	}

	${select('::-webkit-scrollbar-button:vertical:decrement')} {
		background-image: ${arrow('scroll-up', 0)};
	}

	${select('::-webkit-scrollbar-button:vertical:increment')} {
		background-image: ${arrow('scroll-down', 180)};
	}

	${select('::-webkit-scrollbar-button:horizontal:decrement')} {
		background-image: ${arrow('scroll-left', 270)};
	}

	${select('::-webkit-scrollbar-button:horizontal:increment')} {
		background-image: ${arrow('scroll-right', 90)};
	}

	${select('::-webkit-scrollbar-corner')},
	${select('::-webkit-resizer')} {
		background-color: ${SYS.buttonFace};
	}

	${select('::-webkit-resizer')} {
		background-image: ${glyph('scroll-grip', GRIP)};
	}
`;

/** Classic scrollbars for the element the css is applied to. */
export const classicScrollbars = classicScrollbarRules(
	(pseudo) => `&${pseudo}`,
);
