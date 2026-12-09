// The parts under test have no role or text of their own, so these tests
// read the DOM directly.
/* eslint-disable testing-library/no-node-access */
import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { SevenSegmentDisplay } from '../SevenSegmentDisplay';

describe('SevenSegmentDisplay', () => {
	it('exposes the value as an image label', () => {
		render(<SevenSegmentDisplay value={1946} />);
		expect(screen.getByRole('img', { name: '1946' })).toBeInTheDocument();
	});

	it('includes the sign of a negative value', () => {
		render(<SevenSegmentDisplay value={-12} />);
		expect(screen.getByRole('img', { name: '-12' })).toBeInTheDocument();
	});

	it('lets the consumer override the label', () => {
		render(<SevenSegmentDisplay value={3} aria-label="3 visitors" />);
		expect(screen.getByRole('img', { name: '3 visitors' })).toBeInTheDocument();
	});

	const count = (root: HTMLElement, part: string) =>
		root.querySelectorAll(`.seven-segment-display-${part}`).length;

	it('renders one digit per character with seven segments each', () => {
		render(<SevenSegmentDisplay value={1946} />);
		const root = screen.getByRole('img');
		expect(count(root, 'digit')).toBe(4);
		expect(count(root, 'segment')).toBe(28);
		expect(count(root, 'sign')).toBe(0);
		expect(count(root, 'point')).toBe(0);
	});

	it('draws a minus sign for a negative value', () => {
		render(<SevenSegmentDisplay value={-12} />);
		const root = screen.getByRole('img');
		expect(count(root, 'sign')).toBe(1);
		expect(count(root, 'digit')).toBe(2);
	});

	it('draws a decimal point so the digits match the label', () => {
		render(<SevenSegmentDisplay value={3.14} />);
		const root = screen.getByRole('img', { name: '3.14' });
		expect(count(root, 'digit')).toBe(3);
		expect(count(root, 'point')).toBe(1);
		expect(root.children[1]).toHaveClass('seven-segment-display-point');
	});

	it('pads the whole-number part with leading zeros', () => {
		render(<SevenSegmentDisplay value={7} digits={3} />);
		expect(count(screen.getByRole('img', { name: '7' }), 'digit')).toBe(3);
	});

	it('pads only the whole-number part of a fractional value', () => {
		render(<SevenSegmentDisplay value={1.5} digits={3} />);
		const root = screen.getByRole('img');
		expect(count(root, 'digit')).toBe(4);
		expect(root.children[3]).toHaveClass('seven-segment-display-point');
	});

	it('renders every digit when the value is longer than digits', () => {
		render(<SevenSegmentDisplay value={12345} digits={3} />);
		expect(count(screen.getByRole('img'), 'digit')).toBe(5);
	});

	it('shows 0 for a value that is not a finite number', () => {
		render(<SevenSegmentDisplay value={NaN} />);
		expect(count(screen.getByRole('img', { name: '0' }), 'digit')).toBe(1);
	});

	it('forwards the ref and keeps the root classes', () => {
		const ref = createRef<HTMLDivElement>();
		render(<SevenSegmentDisplay ref={ref} className="mine" value={1} />);
		expect(ref.current).toHaveClass(
			'seven-segment-display-root',
			'retro-ui',
			'mine',
		);
	});
});
