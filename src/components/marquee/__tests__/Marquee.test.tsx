// The parts under test have no role or text of their own, so these tests
// read the DOM directly.
/* eslint-disable testing-library/no-node-access */
import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { Marquee } from '../Marquee';

describe('Marquee', () => {
	it('exposes the content once and hides the looping copy', () => {
		render(<Marquee data-testid="marquee">Breaking news</Marquee>);
		const copies = screen
			.getByTestId('marquee')
			.querySelectorAll('.marquee-content');
		expect(copies).toHaveLength(2);
		expect(copies[0]).not.toHaveAttribute('aria-hidden');
		expect(copies[0]).toHaveTextContent('Breaking news');
		expect(copies[1]).toHaveAttribute('aria-hidden', 'true');
		expect(copies[1]).toHaveClass('marquee-content-clone');
	});

	it('forwards the ref, id and extra props to the root', () => {
		const ref = createRef<HTMLDivElement>();
		render(
			<Marquee ref={ref} id="ticker" data-testid="marquee">
				News
			</Marquee>,
		);
		expect(ref.current).toBe(screen.getByTestId('marquee'));
		expect(ref.current).toHaveAttribute('id', 'ticker');
	});

	it('keeps the root classes when the consumer passes className', () => {
		render(
			<Marquee className="mine" data-testid="marquee">
				News
			</Marquee>,
		);
		expect(screen.getByTestId('marquee')).toHaveClass(
			'marquee-root',
			'retro-ui',
			'mine',
		);
	});
});
