// The small pixel images the components draw as backgrounds: arrows, ticks,
// close crosses, radio wells, size grips and the dither tile. They are SVG
// data URLs, and a data URL cannot read a CSS custom property, so a colour
// scheme cannot recolour them through its colour variables. Each image is
// therefore a custom property of its own. A component writes
// `var(--retro-glyph-close, <its built-in image>)`, and a colour scheme sets
// the property to the same drawing in its own colours.
import type { ColorScheme } from './colorSchemes';

// Only the characters that would end the URL or start a fragment are
// escaped, which keeps the images short. Quotes inside the SVG are single.
const escape = (text: string) =>
	text.replace(/[%#<>"]/g, (char) => encodeURIComponent(char));

const svg = (width: number, height: number, body: string) =>
	`url("data:image/svg+xml,${escape(
		`<svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}' shape-rendering='crispEdges'>${body}</svg>`,
	)}")`;

const path = (fill: string, d: string, attributes = '') =>
	`<path fill='${fill}' d='${d}'${attributes}/>`;

const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

// Shapes, on the pixel grid.
const CLOSE =
	'M0 0h2v1H0zM6 0h2v1H6zM1 1h2v1H1zM5 1h2v1H5zM2 2h4v1H2zM3 3h2v1H3zM2 4h4v1H2zM1 5h2v1H1zM5 5h2v1H5zM0 6h2v1H0zM6 6h2v1H6z';
const TICK = 'M7 0H6v1H5v1H4v1H3v1H2V3H1V2H0v3h1v1h1v1h1V6h1V5h1V4h1V3h1V0z';
const DOT = 'M3 0H1v1H0v2h1v1h2V3h1V1H3V0z';
const DOWN = 'h7v1h-1v1h-1v1h-1v1h-1v-1h-1v-1h-1v-1h-1z';
const SCROLL_ARROW = 'M7 6h1v1h1v1h1v1h1v1H4V9h1V8h1V7h1z';
const SIZE_GRIP_LIGHT =
	'M11 0h1v1h-1zM10 1h1v1h-1zM9 2h1v1H9zM8 3h1v1H8zM7 4h1v1H7zM11 4h1v1h-1zM6 5h1v1H6zM10 5h1v1h-1zM5 6h1v1H5zM9 6h1v1H9zM4 7h1v1H4zM8 7h1v1H8zM3 8h1v1H3zM7 8h1v1H7zM11 8h1v1h-1zM2 9h1v1H2zM6 9h1v1H6zM10 9h1v1h-1zM1 10h1v1H1zM5 10h1v1H5zM9 10h1v1H9zM0 11h1v1H0zM4 11h1v1H4zM8 11h1v1H8z';
const SIZE_GRIP_DARK =
	'M11 1h1v1h-1zM10 2h2v1h-2zM9 3h2v1H9zM8 4h2v1H8zM7 5h2v1H7zM11 5h1v1h-1zM6 6h2v1H6zM10 6h2v1h-2zM5 7h2v1H5zM9 7h2v1H9zM4 8h2v1H4zM8 8h2v1H8zM3 9h2v1H3zM7 9h2v1H7zM11 9h1v1h-1zM2 10h2v1H2zM6 10h2v1H6zM10 10h2v1h-2zM1 11h2v1H1zM5 11h2v1H5zM9 11h2v1H9z';
const THUMB_FACE = 'M1 1v15h1v1h1v1h1v1h2v-1h1v-1h1v-1h1V1z';

/** Inner heights of the three field sizes, which the drop button fills. */
export const DROP_BUTTON_HEIGHTS = [17, 19, 22] as const;
export type DropButtonHeight = (typeof DROP_BUTTON_HEIGHTS)[number];
export type DropButtonState = 'rest' | 'pressed' | 'disabled';

type DropGlyph = `drop-${DropButtonHeight}-${DropButtonState}`;

/** The name of a glyph image. */
export type GlyphName =
	| 'dither'
	| 'scrollbar-track'
	| 'scroll-up'
	| 'scroll-down'
	| 'scroll-left'
	| 'scroll-right'
	| 'scroll-grip'
	| 'close'
	| 'close-disabled'
	| 'size-grip'
	| 'tick'
	| 'tick-gray'
	| 'radio'
	| 'radio-face'
	| 'radio-dot'
	| 'radio-dot-gray'
	| 'arrow-down'
	| 'thumb'
	| 'thumb-disabled'
	| 'step-tick'
	| 'arrow-left'
	| 'arrow-right'
	| 'sort-ascending'
	| 'sort-descending'
	| DropGlyph;

/** The custom property that carries a glyph image. */
export type GlyphVariable = `--retro-glyph-${GlyphName}`;

/**
 * A glyph image as a CSS value: the scheme's drawing when a colour scheme is
 * applied, and `fallback`, the component's built-in image, when none is.
 */
export const glyph = (name: GlyphName, fallback: string) =>
	`var(--retro-glyph-${name}, ${fallback})`;

const radioWell = (c: ColorScheme, fill: string) =>
	svg(
		12,
		12,
		path(
			c.buttonShadow,
			'M8 0H4v1H2v1H1v2H0v4h1v2h1V8H1V4h1V2h2V1h4v1h2V1H8V0z',
		) +
			path(
				c.buttonDkShadow,
				'M8 1H4v1H2v2H1v4h1v1h1V8H2V4h1V3h1V2h4v1h2V2H8V1z',
			) +
			path(
				c.buttonLight,
				'M9 3h1v1H9V3zm1 5V4h1v4h-1zm-2 2V9h1V8h1v2H8zm-4 0v1h4v-1H4zm0 0V9H2v1h2z',
				" fill-rule='evenodd'",
			) +
			path(
				c.buttonHighlight,
				'M11 2h-1v2h1v4h-1v2H8v1H4v-1H2v1h2v1h4v-1h2v-1h1V8h1V4h-1V2z',
			) +
			path(fill, 'M4 2h4v1h1v1h1v4H9v1H8v1H4V9H3V8H2V4h1V3h1V2z'),
	);

const dropButton = (
	c: ColorScheme,
	height: number,
	state: DropButtonState,
	embossed: boolean,
) => {
	const y = Math.floor((height - 4) / 2);
	if (state === 'pressed') {
		return svg(
			16,
			height,
			path(c.buttonShadow, `M0 0h16v${height}H0z`) +
				path(c.buttonFace, `M1 1h14v${height - 2}H1z`) +
				path(c.buttonText, `M5 ${y + 1}${DOWN}`),
		);
	}
	return svg(
		16,
		height,
		path(c.buttonHighlight, `M0 0h15v1H1v${height - 2}H0z`) +
			path(c.buttonLight, `M1 1h13v1H2v${height - 4}H1z`) +
			path(c.buttonDkShadow, `M15 0h1v${height}H0v-1h15z`) +
			path(c.buttonShadow, `M14 1h1v${height - 2}H1v-1h13z`) +
			path(c.buttonFace, `M2 2h12v${height - 4}H2z`) +
			(state === 'disabled'
				? (embossed ? path(c.buttonHighlight, `M5 ${y + 1}${DOWN}`) : '') +
					path(c.grayText, `M4 ${y}${DOWN}`)
				: path(c.buttonText, `M4 ${y}${DOWN}`)),
	);
};

const thumb = (c: ColorScheme, disabled: boolean) =>
	svg(
		11,
		21,
		(disabled
			? `<defs><pattern id='d' width='2' height='2' patternUnits='userSpaceOnUse'>${path(c.buttonHighlight, 'M0 0h1v1H0zM1 1h1v1H1z')}</pattern></defs>`
			: '') +
			path(c.buttonHighlight, 'M0 0v16h2v2h2v2h1v-1H3v-2H1V1h9V0z') +
			path(c.buttonFace, THUMB_FACE) +
			(disabled ? path('url(#d)', THUMB_FACE) : '') +
			path(c.buttonShadow, 'M9 1h1v15H8v2H6v2H5v-1h2v-2h2z') +
			path(c.buttonDkShadow, 'M10 0h1v16H9v2H7v2H5v1h1v-2h2v-2h2z'),
	);

/**
 * Every glyph image drawn in the colours of a scheme, keyed by custom
 * property. `getColorSchemeVariables` adds these to the colour variables.
 */
export const getGlyphVariables = (
	c: ColorScheme,
): Record<GlyphVariable, string> => {
	// Disabled glyphs are embossed under the same rule as disabled text.
	const embossed = same(c.grayText, c.buttonShadow);
	const scrollArrow = (rotation: number) =>
		svg(
			16,
			16,
			path(c.buttonText, SCROLL_ARROW, ` transform='rotate(${rotation} 8 8)'`),
		);

	const glyphs: Record<GlyphName, string> = {
		dither: svg(2, 2, path(c.buttonHighlight, 'M0 0h1v1H0zM1 1h1v1H1z')),
		// Windows dithers the track only when the highlight could not be told
		// apart from a window background. Otherwise the track is one colour.
		'scrollbar-track': same(c.buttonHighlight, c.window)
			? svg(
					2,
					2,
					path(c.buttonFace, 'M0 0h2v2H0z') +
						path(c.buttonHighlight, 'M0 0h1v1H0zM1 1h1v1H1z'),
				)
			: svg(2, 2, path(c.scrollbar, 'M0 0h2v2H0z')),
		'scroll-up': scrollArrow(0),
		'scroll-down': scrollArrow(180),
		'scroll-left': scrollArrow(270),
		'scroll-right': scrollArrow(90),
		'scroll-grip': svg(
			16,
			16,
			[3, 7, 11]
				.map(
					(n) =>
						`<path d='M16 ${n}L${n} 16' stroke='${c.buttonHighlight}'/><path d='M16 ${n + 1}L${n + 1} 16M16 ${n + 2}L${n + 2} 16' stroke='${c.buttonShadow}'/>`,
				)
				.join(''),
		),
		close: svg(8, 7, path(c.buttonText, CLOSE)),
		'close-disabled': svg(
			9,
			8,
			(embossed
				? path(c.buttonHighlight, CLOSE, " transform='translate(1 1)'")
				: '') + path(c.grayText, CLOSE),
		),
		'size-grip': svg(
			12,
			12,
			path(c.buttonHighlight, SIZE_GRIP_LIGHT) +
				path(c.buttonShadow, SIZE_GRIP_DARK),
		),
		tick: svg(7, 7, path(c.windowText, TICK)),
		'tick-gray': svg(7, 7, path(c.grayText, TICK)),
		radio: radioWell(c, c.window),
		'radio-face': radioWell(c, c.buttonFace),
		'radio-dot': svg(4, 4, path(c.windowText, DOT)),
		'radio-dot-gray': svg(4, 4, path(c.grayText, DOT)),
		'arrow-down': svg(7, 4, path(c.buttonText, `M0 0${DOWN}`)),
		thumb: thumb(c, false),
		'thumb-disabled': thumb(c, true),
		'step-tick': svg(
			7,
			7,
			path(
				c.highlightText,
				'M6 0h1v3H6zM5 1h1v3H5zM4 2h1v3H4zM3 3h1v3H3zM2 4h1v3H2zM1 3h1v3H1zM0 2h1v3H0z',
			),
		),
		'arrow-left': svg(
			4,
			7,
			path(c.buttonText, 'M3 0h1v7H3zM2 1h1v5H2zM1 2h1v3H1zM0 3h1v1H0z'),
		),
		'arrow-right': svg(
			4,
			7,
			path(c.buttonText, 'M0 0h1v7H0zM1 1h1v5H1zM2 2h1v3H2zM3 3h1v1H3z'),
		),
		'sort-ascending': svg(
			8,
			8,
			path(c.buttonText, 'M3 2h2v1H3zM2 3h4v1H2zM1 4h6v1H1zM0 5h8v1H0z'),
		),
		'sort-descending': svg(
			8,
			8,
			path(c.buttonText, 'M0 2h8v1H0zM1 3h6v1H1zM2 4h4v1H2zM3 5h2v1H3z'),
		),
		...(Object.fromEntries(
			DROP_BUTTON_HEIGHTS.flatMap((height) =>
				(['rest', 'pressed', 'disabled'] as const).map((state) => [
					`drop-${height}-${state}`,
					dropButton(c, height, state, embossed),
				]),
			),
		) as Record<DropGlyph, string>),
	};

	return Object.fromEntries(
		Object.entries(glyphs).map(([name, image]) => [
			`--retro-glyph-${name}`,
			image,
		]),
	) as Record<GlyphVariable, string>;
};
