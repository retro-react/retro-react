import { render, screen } from '@testing-library/react';
import { Skeleton } from '../Skeleton';

describe('Skeleton', () => {
	it('treats a numeric height as pixels', () => {
		render(<Skeleton height={40} data-testid="skeleton" />);
		expect(screen.getByTestId('skeleton')).toHaveStyle('height: 40px');
	});

	it('keeps a string height as given', () => {
		render(<Skeleton height="2rem" data-testid="skeleton" />);
		expect(screen.getByTestId('skeleton')).toHaveStyle('height: 2rem');
	});
});
