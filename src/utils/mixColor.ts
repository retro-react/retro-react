/**
 * Lightens or darkens any CSS colour with `color-mix`, so it also works for
 * named, rgb() and theme colours.
 */
export const tint = (color: string, percent: number) =>
	`color-mix(in srgb, ${color}, #fff ${percent}%)`;

export const shade = (color: string, percent: number) =>
	`color-mix(in srgb, ${color}, #000 ${percent}%)`;
