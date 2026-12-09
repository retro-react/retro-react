import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Switch } from '../Switch';

describe('Switch', () => {
	it('keeps the id on the root label', () => {
		const ref = createRef<HTMLLabelElement>();
		render(<Switch id="wifi" ref={ref} />);
		expect(ref.current).toHaveAttribute('id', 'wifi');
		expect(screen.getByRole('switch')).not.toHaveAttribute('id');
	});

	it('toggles when uncontrolled', async () => {
		render(<Switch />);
		const input = screen.getByRole('switch');
		await userEvent.click(input);
		expect(input).toBeChecked();
	});
});

describe('Switch state', () => {
	it('starts on when defaultToggled is set', () => {
		render(<Switch defaultToggled />);
		expect(screen.getByRole('switch')).toBeChecked();
	});

	it('leaves a controlled value alone until the prop changes', async () => {
		const onChange = vi.fn();
		const { rerender } = render(<Switch toggled={false} onChange={onChange} />);
		const input = screen.getByRole('switch');
		await userEvent.click(input);
		expect(onChange).toHaveBeenCalledTimes(1);
		expect(onChange.mock.calls[0][0].target).toBe(input);
		expect(input).not.toBeChecked();
		rerender(<Switch toggled onChange={onChange} />);
		expect(input).toBeChecked();
		expect(input).toHaveAttribute('aria-checked', 'true');
	});

	it('toggles with the space key', async () => {
		render(<Switch />);
		await userEvent.tab();
		expect(screen.getByRole('switch')).toHaveFocus();
		await userEvent.keyboard(' ');
		expect(screen.getByRole('switch')).toBeChecked();
	});

	it('does not toggle when disabled', async () => {
		const onChange = vi.fn();
		render(<Switch disabled onChange={onChange} />);
		const input = screen.getByRole('switch');
		expect(input).toBeDisabled();
		await userEvent.click(input);
		expect(onChange).not.toHaveBeenCalled();
		expect(input).not.toBeChecked();
	});

	it('names the input with aria-label and falls back to a default', () => {
		render(
			<>
				<Switch aria-label="Wi-Fi" />
				<Switch />
			</>,
		);
		expect(screen.getByRole('switch', { name: 'Wi-Fi' })).toBeInTheDocument();
		expect(
			screen.getByRole('switch', { name: 'Toggle switch' }),
		).toBeInTheDocument();
	});

	it('passes name and value to the input for forms', () => {
		render(<Switch name="wifi" value="on" className="mine" />);
		const input = screen.getByRole('switch');
		expect(input).toHaveAttribute('name', 'wifi');
		expect(input).toHaveAttribute('value', 'on');
		// eslint-disable-next-line testing-library/no-node-access
		expect(input.parentElement).toHaveClass('switch-root', 'mine');
	});
});
