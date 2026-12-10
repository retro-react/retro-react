import { forwardRef } from 'react';
import type { ForwardRefExoticComponent, RefAttributes, SVGProps } from 'react';

/**
 * The colours an icon map can use, one character each. They are the 16
 * colours of the VGA palette plus `x` for `currentColor`. A `.` is a
 * transparent pixel.
 */
export const ICON_PALETTE: Readonly<Record<string, string>> = {
	k: '#000000',
	w: '#ffffff',
	d: '#808080',
	s: '#c0c0c0',
	n: '#000080',
	b: '#0000ff',
	t: '#008080',
	c: '#00ffff',
	g: '#008000',
	l: '#00ff00',
	o: '#808000',
	y: '#ffff00',
	m: '#800000',
	r: '#ff0000',
	p: '#800080',
	f: '#ff00ff',
	x: 'currentColor',
};

/**
 * Icon size in CSS pixels. 16 and 32 have their own drawings; other values
 * scale the closest drawing and stay sharp at whole multiples (48, 64, 96).
 */
export type IconSize = 16 | 32 | (number & {});

export interface IconProps extends Omit<
	SVGProps<SVGSVGElement>,
	'ref' | 'children'
> {
	/**
	 * Width and height in pixels. Use 16, 32 or a whole multiple of them to
	 * keep the pixels square.
	 *
	 * @default 16
	 */
	size?: IconSize;
	/**
	 * Accessible name. When set, the icon gets `role="img"` and this name;
	 * without it the icon is hidden from assistive technology.
	 */
	title?: string;
}

export type IconComponent = ForwardRefExoticComponent<
	IconProps & RefAttributes<SVGSVGElement>
> & {
	/** The sizes this icon has its own drawing for, smallest first. */
	readonly sizes: readonly number[];
};

/** A pixel map: one string per row, one palette character per pixel. */
export type PixelMap = readonly string[];

export interface IconPath {
	fill: string;
	d: string;
}

/**
 * Turns a pixel map into one path per colour. Each horizontal run of a
 * colour becomes a single rectangle, and runs repeated on the rows below
 * are merged into one taller rectangle.
 */
export const pixelsToPaths = (
	rows: PixelMap,
	palette: Readonly<Record<string, string>> = ICON_PALETTE,
): IconPath[] => {
	// Open rectangles keyed by colour, start column and width.
	const open = new Map<string, { y: number; h: number }>();
	const rects = new Map<string, string[]>();
	const close = (key: string, rect: { y: number; h: number }) => {
		const [ch, x, w] = key.split(':');
		const list = rects.get(ch) ?? [];
		list.push(`M${x} ${rect.y}h${w}v${rect.h}h-${w}z`);
		rects.set(ch, list);
	};

	rows.forEach((row, y) => {
		const seen = new Set<string>();
		let x = 0;
		while (x < row.length) {
			const ch = row[x];
			let end = x + 1;
			while (end < row.length && row[end] === ch) end += 1;
			if (ch !== '.' && ch !== ' ') {
				if (!(ch in palette)) {
					throw new Error(`Unknown icon colour "${ch}" in row ${y}`);
				}
				const key = `${ch}:${x}:${end - x}`;
				const rect = open.get(key);
				if (rect && rect.y + rect.h === y) {
					rect.h += 1;
				} else {
					if (rect) close(key, rect);
					open.set(key, { y, h: 1 });
				}
				seen.add(key);
			}
			x = end;
		}
		for (const [key, rect] of open) {
			if (!seen.has(key)) {
				close(key, rect);
				open.delete(key);
			}
		}
	});
	for (const [key, rect] of open) close(key, rect);

	// Keep the order in which colours first appear, so output is stable.
	return [...rects].map(([ch, list]) => ({
		fill: palette[ch],
		d: list.join(''),
	}));
};

const pickMap = (maps: Map<number, PixelMap>, size: number) => {
	const grids = [...maps.keys()].sort((a, b) => b - a);
	// The largest drawing that divides the size evenly, so 64 uses the 32
	// drawing at 2x and 48 uses the 16 drawing at 3x.
	const exact = grids.find((grid) => size >= grid && size % grid === 0);
	if (exact) return exact;
	// Otherwise the largest drawing that is not bigger than the size.
	return grids.find((grid) => grid <= size) ?? grids[grids.length - 1];
};

/**
 * Builds an icon component from pixel maps. Give a map for 16 and,
 * optionally, a separate drawing for 32. Every row must have as many
 * characters as the map has rows.
 *
 * @example
 * ```tsx
 * const SquareIcon = createIcon('SquareIcon', {
 * 	16: [
 * 		'................',
 * 		'.kkkkkkkkkkkkkk.',
 * 		// ...14 more rows
 * 	],
 * });
 * ```
 */
export const createIcon = (
	name: string,
	drawings: Partial<Record<number, PixelMap>>,
	palette: Readonly<Record<string, string>> = ICON_PALETTE,
): IconComponent => {
	const maps = new Map<number, PixelMap>();
	for (const [grid, rows] of Object.entries(drawings)) {
		if (rows) maps.set(Number(grid), rows);
	}
	if (maps.size === 0) throw new Error(`${name} has no pixel map`);
	const cache = new Map<number, IconPath[]>();
	const pathsFor = (grid: number) => {
		let paths = cache.get(grid);
		if (!paths) {
			paths = pixelsToPaths(maps.get(grid) as PixelMap, palette);
			cache.set(grid, paths);
		}
		return paths;
	};

	const Icon = forwardRef<SVGSVGElement, IconProps>(
		({ size = 16, title, className, ...rest }, ref) => {
			const grid = pickMap(maps, size);
			const a11y: SVGProps<SVGSVGElement> = title
				? { role: 'img', 'aria-label': title }
				: { 'aria-hidden': true, focusable: false };
			return (
				<svg
					ref={ref}
					xmlns="http://www.w3.org/2000/svg"
					width={size}
					height={size}
					viewBox={`0 0 ${grid} ${grid}`}
					shapeRendering="crispEdges"
					className={['retro-ui', 'icon-root', className]
						.filter(Boolean)
						.join(' ')}
					{...a11y}
					{...rest}
				>
					{title ? <title>{title}</title> : null}
					{pathsFor(grid).map((path) => (
						<path key={path.fill} fill={path.fill} d={path.d} />
					))}
				</svg>
			);
		},
	);
	Icon.displayName = name;
	return Object.assign(Icon, {
		sizes: [...maps.keys()].sort((a, b) => a - b),
	});
};
