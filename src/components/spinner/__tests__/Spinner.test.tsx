import { render, screen } from '@testing-library/react';
import { Spinner } from '../Spinner';

describe('Spinner', () => {
	it('is labelled "Loading" by default', () => {
		render(<Spinner />);
		expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument();
	});

	it('lets the consumer override the label', () => {
		render(<Spinner aria-label="Saving file" />);
		expect(
			screen.getByRole('status', { name: 'Saving file' }),
		).toBeInTheDocument();
	});
});
