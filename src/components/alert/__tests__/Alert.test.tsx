import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Alert } from '../Alert';

describe('Alert', () => {
	it('renders with role alert and title', () => {
		render(<Alert title="Heads up">Body</Alert>);
		expect(screen.getByRole('alert')).toBeInTheDocument();
		expect(screen.getByText('Heads up')).toBeInTheDocument();
		expect(screen.getByText('Body')).toBeInTheDocument();
	});

	it('shows close button and fires onClose', async () => {
		const onClose = vi.fn();
		render(
			<Alert title="t" showCloseButton onClose={onClose}>
				body
			</Alert>,
		);
		await userEvent.click(screen.getByLabelText('Close alert'));
		expect(onClose).toHaveBeenCalled();
	});
});

describe('Alert fixes', () => {
	it('close button does not submit a surrounding form', () => {
		render(
			<Alert title="t" showCloseButton>
				body
			</Alert>,
		);
		expect(screen.getByLabelText('Close alert')).toHaveAttribute(
			'type',
			'button',
		);
	});

	it('renders no title element without a title', () => {
		render(<Alert>body</Alert>);
		expect(screen.getByRole('alert').innerHTML).toBe('body');
	});
});

describe('Alert open and position', () => {
	it('renders nothing while open is false', () => {
		render(
			<Alert open={false} title="Saved">
				body
			</Alert>,
		);
		expect(screen.queryByRole('alert')).not.toBeInTheDocument();
	});

	it('renders in a fixed portal at the given corner while open', () => {
		const { container } = render(
			<Alert open position="top-right" title="Saved">
				body
			</Alert>,
		);
		const alert = screen.getByRole('alert');
		expect(container).not.toContainElement(alert);
		// eslint-disable-next-line testing-library/no-node-access
		const host = alert.parentElement as HTMLElement;
		expect(host).toHaveStyle({ position: 'fixed', top: '10px', right: '10px' });
	});

	it('lets the consumer lower the urgency with role', () => {
		render(<Alert role="status">Saved</Alert>);
		expect(screen.getByRole('status')).toHaveTextContent('Saved');
		expect(screen.queryByRole('alert')).not.toBeInTheDocument();
	});

	it('forwards its ref and merges class names', () => {
		const ref = createRef<HTMLDivElement>();
		render(
			<Alert ref={ref} className="mine">
				body
			</Alert>,
		);
		expect(ref.current).toHaveClass('alert-root', 'retro-ui', 'mine');
	});
});
