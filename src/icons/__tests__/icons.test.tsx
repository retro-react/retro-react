/* eslint-disable testing-library/no-container, testing-library/no-node-access --
 * The svg and its paths are the output under test; they have no role to
 * query by when the icon is decorative. */
import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { createIcon, ICON_PALETTE, pixelsToPaths } from '../createIcon';
import type { IconComponent } from '../createIcon';
import * as icons from '../index';

const all = Object.entries(icons).filter(
	(entry): entry is [string, IconComponent] => /^[A-Z]\w*Icon$/.test(entry[0]),
);

const TinyIcon = createIcon('TinyIcon', {
	16: ['k.ww', 'k.ww', '.rr.', 'xxxx'],
});

describe('pixelsToPaths', () => {
	it('merges runs into rectangles, one path per colour', () => {
		expect(pixelsToPaths(['k.ww', 'k.ww', '.rr.', 'xxxx'])).toEqual([
			{ fill: '#000000', d: 'M0 0h1v2h-1z' },
			{ fill: '#ffffff', d: 'M2 0h2v2h-2z' },
			{ fill: '#ff0000', d: 'M1 2h2v1h-2z' },
			{ fill: 'currentColor', d: 'M0 3h4v1h-4z' },
		]);
	});

	it('keeps separate rectangles when a run moves or is interrupted', () => {
		expect(pixelsToPaths(['k..', '.k.', 'k..'])).toEqual([
			{ fill: '#000000', d: 'M0 0h1v1h-1zM1 1h1v1h-1zM0 2h1v1h-1z' },
		]);
	});

	it('rejects characters that are not in the palette', () => {
		expect(() => pixelsToPaths(['kZ'])).toThrow(/Unknown icon colour "Z"/);
	});

	it('takes a custom palette', () => {
		expect(pixelsToPaths(['aa'], { ...ICON_PALETTE, a: '#ff8000' })).toEqual([
			{ fill: '#ff8000', d: 'M0 0h2v1h-2z' },
		]);
	});
});

describe('createIcon', () => {
	it('renders the paths of its map', () => {
		const { container } = render(<TinyIcon />);
		const paths = container.querySelectorAll('path');
		expect(paths).toHaveLength(4);
		expect(paths[1]).toHaveAttribute('fill', '#ffffff');
		expect(paths[1]).toHaveAttribute('d', 'M2 0h2v2h-2z');
	});

	it('is hidden from assistive technology without a title', () => {
		const { container } = render(<TinyIcon />);
		const svg = container.querySelector('svg');
		expect(svg).toHaveAttribute('aria-hidden', 'true');
		expect(svg).not.toHaveAttribute('role');
		expect(screen.queryByRole('img')).not.toBeInTheDocument();
	});

	it('gets role img and an accessible name from title', () => {
		render(<TinyIcon title="Tiny" />);
		const svg = screen.getByRole('img', { name: 'Tiny' });
		expect(svg).not.toHaveAttribute('aria-hidden');
		expect(svg.querySelector('title')).toHaveTextContent('Tiny');
	});

	it('forwards the ref and passes SVG props through', () => {
		const ref = createRef<SVGSVGElement>();
		const { container } = render(
			<TinyIcon
				ref={ref}
				className="mine"
				data-testid="tiny"
				style={{ color: 'red' }}
			/>,
		);
		const svg = container.querySelector('svg');
		expect(ref.current).toBe(svg);
		expect(svg).toHaveClass('retro-ui', 'icon-root', 'mine');
		expect(svg).toHaveAttribute('data-testid', 'tiny');
		expect(svg).toHaveStyle({ color: 'rgb(255, 0, 0)' });
	});

	it('throws when given no map', () => {
		expect(() => createIcon('EmptyIcon', {})).toThrow(/no pixel map/);
	});
});

describe('size', () => {
	const Both = createIcon('BothIcon', {
		16: Array(16).fill('k'.repeat(16)),
		32: Array(32).fill('w'.repeat(32)),
	});
	const svgFor = (size?: number) => {
		const { container, unmount } = render(<Both size={size} />);
		const svg = container.querySelector('svg') as SVGSVGElement;
		const result = {
			width: svg.getAttribute('width'),
			viewBox: svg.getAttribute('viewBox'),
			fill: svg.querySelector('path')?.getAttribute('fill'),
		};
		unmount();
		return result;
	};

	it('defaults to the 16 pixel drawing', () => {
		expect(svgFor()).toEqual({
			width: '16',
			viewBox: '0 0 16 16',
			fill: '#000000',
		});
	});

	it('uses the 32 pixel drawing at 32 and its multiples', () => {
		expect(svgFor(32)).toMatchObject({ viewBox: '0 0 32 32', fill: '#ffffff' });
		expect(svgFor(64)).toMatchObject({ width: '64', viewBox: '0 0 32 32' });
	});

	it('uses the 16 pixel drawing for multiples of 16 only', () => {
		expect(svgFor(48)).toMatchObject({ width: '48', viewBox: '0 0 16 16' });
	});

	it('falls back to the closest smaller drawing for other sizes', () => {
		expect(svgFor(40)).toMatchObject({ viewBox: '0 0 32 32' });
		expect(svgFor(24)).toMatchObject({ viewBox: '0 0 16 16' });
		expect(svgFor(8)).toMatchObject({ width: '8', viewBox: '0 0 16 16' });
	});

	it('scales the 16 pixel drawing when there is no 32 pixel one', () => {
		const { container } = render(<TinyIcon size={32} />);
		expect(container.querySelector('svg')).toHaveAttribute('width', '32');
		expect(TinyIcon.sizes).toEqual([16]);
		expect(Both.sizes).toEqual([16, 32]);
	});
});

describe('the icon set', () => {
	it('exports icons', () => {
		expect(all.length).toBeGreaterThanOrEqual(70);
	});

	it.each(all)('%s renders at 16 and 32 with square maps', (name, Icon) => {
		expect(Icon.displayName).toBe(name);
		for (const size of [16, 32]) {
			const { container, unmount } = render(<Icon size={size} />);
			const svg = container.querySelector('svg') as SVGSVGElement;
			const grid = Icon.sizes.includes(size) ? size : 16;
			expect(svg).toHaveAttribute('viewBox', `0 0 ${grid} ${grid}`);
			expect(svg.querySelectorAll('path').length).toBeGreaterThan(0);
			for (const path of svg.querySelectorAll('path')) {
				for (const [, x, y, w, h] of path
					.getAttribute('d')!
					.matchAll(/M(\d+) (\d+)h(\d+)v(\d+)/g)) {
					expect(Number(x) + Number(w)).toBeLessThanOrEqual(grid);
					expect(Number(y) + Number(h)).toBeLessThanOrEqual(grid);
				}
			}
			unmount();
		}
	});
});
