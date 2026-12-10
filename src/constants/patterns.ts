import { glyph } from '../themes/glyphs';

// White and face-grey checkerboard that Windows 95 paints on a button that
// stays down and on an indeterminate check box. An SVG tile keeps the pixels
// crisp at any zoom level. Use it as a background-image over the face colour.
// A colour scheme swaps the tile for one in its highlight colour.
export const DITHER = glyph(
	'dither',
	`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='2' height='2'%3E%3Cpath d='M0 0h1v1H0zM1 1h1v1H1z' fill='%23fff'/%3E%3C/svg%3E")`,
);
