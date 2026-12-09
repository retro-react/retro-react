// The parts under test have no role or text of their own, so these tests
// read the DOM directly.
/* eslint-disable testing-library/no-node-access, testing-library/no-container */
import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { CRT } from '../CRT';

describe('CRT', () => {
	it('keeps the root classes when the consumer passes className', () => {
		render(
			<CRT className="mine" data-testid="crt">
				READY.
			</CRT>,
		);
		expect(screen.getByTestId('crt')).toHaveClass(
			'crt-root',
			'retro-ui',
			'mine',
		);
	});

	it('forwards the ref and extra props to the root', () => {
		const ref = createRef<HTMLDivElement>();
		render(
			<CRT ref={ref} id="monitor" data-testid="crt">
				READY.
			</CRT>,
		);
		expect(ref.current).toBe(screen.getByTestId('crt'));
		expect(ref.current).toHaveAttribute('id', 'monitor');
	});

	it('renders its children as readable text', () => {
		render(<CRT>READY.</CRT>);
		expect(screen.getByText('READY.')).toBeInTheDocument();
	});

	it('hides the scanline overlay from assistive tech', () => {
		const { container } = render(<CRT>READY.</CRT>);
		expect(container.querySelector('.crt-scanlines')).toHaveAttribute(
			'aria-hidden',
			'true',
		);
	});

	it('leaves the scanline overlay out when scanlines is false', () => {
		const { container } = render(<CRT scanlines={false}>READY.</CRT>);
		expect(container.querySelector('.crt-scanlines')).not.toBeInTheDocument();
	});
});
