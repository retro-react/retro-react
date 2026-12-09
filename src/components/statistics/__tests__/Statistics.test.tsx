import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Statistics } from '../Statistics';

describe('Statistics', () => {
	it('gives two instances with the same label different ids', () => {
		render(
			<>
				<Statistics number="1" label="Total users" />
				<Statistics number="2" label="Total users" />
			</>,
		);
		const labels = screen.getAllByText('Total users');
		const numbers = [screen.getByText('1'), screen.getByText('2')];
		expect(labels[0].id).not.toBe(labels[1].id);
		expect(numbers[0].id).not.toBe(numbers[1].id);
		expect(numbers[0]).toHaveAttribute('aria-labelledby', labels[0].id);
		expect(numbers[1]).toHaveAttribute('aria-labelledby', labels[1].id);
	});

	it('does not produce a bare "-number" id without a label', () => {
		render(<Statistics number="1" />);
		const number = screen.getByText('1');
		expect(number.id).not.toBe('-number');
		expect(number).not.toHaveAttribute('aria-labelledby');
	});
});

describe('Statistics interaction', () => {
	it('is not a button without onClick', () => {
		render(<Statistics number="7" label="Open" data-testid="stat" />);
		const root = screen.getByTestId('stat');
		expect(root).not.toHaveAttribute('role');
		expect(root).not.toHaveAttribute('tabindex');
		expect(root).toHaveClass('statistics-root', 'retro-ui');
	});

	it('is a button that click, Enter and Space activate', async () => {
		const onClick = vi.fn();
		render(<Statistics number="7" label="Open" onClick={onClick} />);
		const root = screen.getByRole('button');
		await userEvent.click(root);
		await userEvent.keyboard('{Enter}');
		await userEvent.keyboard(' ');
		expect(root).toHaveFocus();
		expect(onClick).toHaveBeenCalledTimes(3);
		expect(onClick.mock.calls[1][0].type).toBe('click');
	});

	it('skips activation when the consumer prevents the key', async () => {
		const onClick = vi.fn();
		render(
			<Statistics
				number="7"
				onClick={onClick}
				onKeyDown={(event) => event.preventDefault()}
			/>,
		);
		await userEvent.tab();
		await userEvent.keyboard('{Enter}');
		expect(onClick).not.toHaveBeenCalled();
	});

	it('builds the number title without stray spaces', () => {
		render(<Statistics number="42" suffix="%" />);
		expect(screen.getByTitle('42 %')).toHaveTextContent('42%');
	});
});
