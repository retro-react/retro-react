import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { Divider } from '../Divider';

describe('Divider', () => {
	it('is a separator with the root classes', () => {
		render(<Divider orientation="vertical" className="mine" />);
		const divider = screen.getByRole('separator');
		expect(divider).toHaveAttribute('aria-orientation', 'vertical');
		expect(divider).toHaveClass('divider-root', 'retro-ui', 'mine');
	});

	it('defaults to horizontal and lets the consumer override the role', () => {
		const { rerender } = render(<Divider />);
		expect(screen.getByRole('separator')).toHaveAttribute(
			'aria-orientation',
			'horizontal',
		);
		rerender(<Divider role="presentation" />);
		expect(screen.queryByRole('separator')).not.toBeInTheDocument();
	});

	it('lets consumer sx win over the built-in size', () => {
		render(<Divider sx={{ height: '4px' }} />);
		expect(screen.getByRole('separator')).toHaveStyle('height: 4px');
	});

	it('forwards its ref', () => {
		const ref = createRef<HTMLDivElement>();
		render(<Divider ref={ref} />);
		expect(ref.current).toBe(screen.getByRole('separator'));
	});
});
