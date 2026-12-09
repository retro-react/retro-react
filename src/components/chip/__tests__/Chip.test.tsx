import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Chip } from '../Chip';

describe('Chip', () => {
	it('is plain text without handlers', () => {
		render(<Chip>Draft</Chip>);
		const chip = screen.getByText('Draft');
		expect(chip).not.toHaveAttribute('role');
		expect(chip).not.toHaveAttribute('tabindex');
	});

	it('forwards its ref and merges class names', () => {
		const ref = createRef<HTMLDivElement>();
		render(
			<Chip ref={ref} className="mine">
				Draft
			</Chip>,
		);
		expect(ref.current).toHaveClass('chip-root', 'retro-ui', 'mine');
	});

	it('is a focusable button when clickable', async () => {
		const onClick = vi.fn();
		render(<Chip onClick={onClick}>Filter</Chip>);
		const chip = screen.getByRole('button', { name: 'Filter' });
		await userEvent.tab();
		expect(chip).toHaveFocus();
		await userEvent.click(chip);
		expect(onClick).toHaveBeenCalledTimes(1);
	});

	it('activates with Enter and Space and passes a click event', async () => {
		const onClick = vi.fn();
		render(<Chip onClick={onClick}>Filter</Chip>);
		await userEvent.tab();
		await userEvent.keyboard('{Enter}');
		await userEvent.keyboard(' ');
		expect(onClick).toHaveBeenCalledTimes(2);
		expect(onClick.mock.calls[0][0].type).toBe('click');
	});

	it('calls the consumer onKeyDown first and respects preventDefault', async () => {
		const onClick = vi.fn();
		const onKeyDown = vi.fn((event: React.KeyboardEvent) =>
			event.preventDefault(),
		);
		render(
			<Chip onClick={onClick} onKeyDown={onKeyDown}>
				Filter
			</Chip>,
		);
		await userEvent.tab();
		await userEvent.keyboard('{Enter}');
		expect(onKeyDown).toHaveBeenCalledTimes(1);
		expect(onClick).not.toHaveBeenCalled();
	});
});
