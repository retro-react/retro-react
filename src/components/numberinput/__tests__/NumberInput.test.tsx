import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, useState } from 'react';
import { NumberInput } from '../NumberInput';

describe('NumberInput', () => {
	it('exposes spinbutton semantics on a labelled native input', () => {
		render(<NumberInput label="Copies" defaultValue={3} min={1} max={9} />);
		const input = screen.getByRole('spinbutton', { name: 'Copies' });
		expect(input.tagName).toBe('INPUT');
		expect(input).toHaveValue('3');
		expect(input).toHaveAttribute('aria-valuenow', '3');
		expect(input).toHaveAttribute('aria-valuemin', '1');
		expect(input).toHaveAttribute('aria-valuemax', '9');
	});

	it('steps with the arrow keys and the page keys', async () => {
		const onChange = vi.fn();
		render(<NumberInput defaultValue={5} step={2} onChange={onChange} />);
		const input = screen.getByRole('spinbutton');
		input.focus();
		await userEvent.keyboard('{ArrowUp}');
		expect(input).toHaveValue('7');
		await userEvent.keyboard('{ArrowDown}{ArrowDown}');
		expect(input).toHaveValue('3');
		await userEvent.keyboard('{PageUp}');
		expect(input).toHaveValue('23');
		await userEvent.keyboard('{PageDown}');
		expect(input).toHaveValue('3');
		expect(onChange.mock.calls.map(([value]) => value)).toEqual([
			7, 5, 3, 23, 3,
		]);
	});

	it('stops at min and max when stepping', async () => {
		render(<NumberInput defaultValue={9} min={0} max={10} />);
		const input = screen.getByRole('spinbutton');
		input.focus();
		await userEvent.keyboard('{ArrowUp}{ArrowUp}{ArrowUp}');
		expect(input).toHaveValue('10');
		await userEvent.keyboard('{Home}');
		expect(input).toHaveValue('0');
		await userEvent.keyboard('{ArrowDown}');
		expect(input).toHaveValue('0');
		await userEvent.keyboard('{End}');
		expect(input).toHaveValue('10');
	});

	it('steps decimals without floating point noise', async () => {
		render(<NumberInput defaultValue={0.1} step={0.2} />);
		const input = screen.getByRole('spinbutton');
		input.focus();
		await userEvent.keyboard('{ArrowUp}');
		expect(input).toHaveValue('0.3');
	});

	it('reports typed numbers and null for an empty field', async () => {
		const onChange = vi.fn();
		render(<NumberInput onChange={onChange} />);
		const input = screen.getByRole('spinbutton');
		await userEvent.type(input, '-4.5');
		expect(onChange).toHaveBeenLastCalledWith(-4.5);
		await userEvent.clear(input);
		expect(onChange).toHaveBeenLastCalledWith(null);
		expect(input).not.toHaveAttribute('aria-valuenow');
	});

	it('clamps a typed number on blur', async () => {
		const onChange = vi.fn();
		render(<NumberInput min={1} max={10} onChange={onChange} />);
		const input = screen.getByRole('spinbutton');
		await userEvent.type(input, '250');
		expect(input).toHaveValue('250');
		await userEvent.tab();
		expect(input).toHaveValue('10');
		expect(onChange).toHaveBeenLastCalledWith(10);
	});

	it('drops text that is not a number on blur', async () => {
		const onChange = vi.fn();
		render(<NumberInput defaultValue={4} onChange={onChange} />);
		const input = screen.getByRole('spinbutton');
		await userEvent.type(input, 'abc');
		await userEvent.tab();
		expect(input).toHaveValue('4');
		expect(onChange).not.toHaveBeenCalled();
	});

	it('follows a controlled value', async () => {
		const Harness = () => {
			const [value, setValue] = useState<number | null>(2);
			return (
				<>
					<NumberInput value={value} onChange={setValue} />
					<button onClick={() => setValue(40)}>set</button>
				</>
			);
		};
		render(<Harness />);
		const input = screen.getByRole('spinbutton');
		input.focus();
		await userEvent.keyboard('{ArrowUp}');
		expect(input).toHaveValue('3');
		await userEvent.click(screen.getByText('set'));
		expect(input).toHaveValue('40');
	});

	it('keeps the shown value when a controlled parent ignores changes', async () => {
		const onChange = vi.fn();
		render(<NumberInput value={2} onChange={onChange} />);
		const input = screen.getByRole('spinbutton');
		input.focus();
		await userEvent.keyboard('{ArrowUp}');
		expect(onChange).toHaveBeenCalledWith(3);
		expect(input).toHaveValue('2');
	});

	it('does not step when disabled or read-only', async () => {
		const onChange = vi.fn();
		const { rerender } = render(
			<NumberInput defaultValue={1} readOnly onChange={onChange} />,
		);
		screen.getByRole('spinbutton').focus();
		await userEvent.keyboard('{ArrowUp}');
		fireEvent.pointerDown(screen.getByRole('button', { name: 'Increase' }));
		expect(onChange).not.toHaveBeenCalled();

		rerender(<NumberInput defaultValue={1} disabled onChange={onChange} />);
		expect(screen.getByRole('spinbutton')).toBeDisabled();
		expect(screen.getByRole('button', { name: 'Increase' })).toBeDisabled();
		expect(screen.getByRole('button', { name: 'Decrease' })).toBeDisabled();
	});

	it('runs the consumer onKeyDown first and respects preventDefault', async () => {
		const onChange = vi.fn();
		render(
			<NumberInput
				defaultValue={1}
				onChange={onChange}
				onKeyDown={(event) => event.preventDefault()}
			/>,
		);
		screen.getByRole('spinbutton').focus();
		await userEvent.keyboard('{ArrowUp}');
		expect(onChange).not.toHaveBeenCalled();
	});

	it('forwards the ref to the input and the class to the root', () => {
		const ref = createRef<HTMLInputElement>();
		const { container } = render(<NumberInput ref={ref} className="custom" />);
		expect(ref.current).toBe(screen.getByRole('spinbutton'));
		// eslint-disable-next-line testing-library/no-node-access
		expect(container.firstChild).toHaveClass('numberinput-root', 'custom');
	});
});

describe('NumberInput spin buttons', () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it('steps once on press and repeats while held', () => {
		const onChange = vi.fn();
		render(<NumberInput defaultValue={0} onChange={onChange} />);
		const input = screen.getByRole('spinbutton');
		const up = screen.getByRole('button', { name: 'Increase' });

		fireEvent.pointerDown(up);
		expect(input).toHaveValue('1');

		act(() => {
			vi.advanceTimersByTime(399);
		});
		expect(input).toHaveValue('1');

		act(() => {
			vi.advanceTimersByTime(1 + 60 * 3);
		});
		expect(input).toHaveValue('5');

		fireEvent.pointerUp(up);
		act(() => {
			vi.advanceTimersByTime(1000);
		});
		expect(input).toHaveValue('5');
		expect(onChange).toHaveBeenCalledTimes(5);
	});

	it('stops repeating when the pointer leaves the button', () => {
		render(<NumberInput defaultValue={10} />);
		const down = screen.getByRole('button', { name: 'Decrease' });
		fireEvent.pointerDown(down);
		fireEvent.pointerLeave(down);
		act(() => {
			vi.advanceTimersByTime(2000);
		});
		expect(screen.getByRole('spinbutton')).toHaveValue('9');
	});

	it('does not repeat past max', () => {
		render(<NumberInput defaultValue={8} max={10} />);
		fireEvent.pointerDown(screen.getByRole('button', { name: 'Increase' }));
		act(() => {
			vi.advanceTimersByTime(2000);
		});
		expect(screen.getByRole('spinbutton')).toHaveValue('10');
	});

	it('clears the repeat timer on unmount', () => {
		const onChange = vi.fn();
		const { unmount } = render(
			<NumberInput defaultValue={0} onChange={onChange} />,
		);
		fireEvent.pointerDown(screen.getByRole('button', { name: 'Increase' }));
		unmount();
		vi.advanceTimersByTime(2000);
		expect(onChange).toHaveBeenCalledTimes(1);
	});

	it('moves focus to the field when a spin button is pressed', () => {
		render(<NumberInput defaultValue={0} />);
		fireEvent.pointerDown(screen.getByRole('button', { name: 'Increase' }));
		expect(screen.getByRole('spinbutton')).toHaveFocus();
	});
});

describe('NumberInput review fixes', () => {
	it('shows a new controlled value even while a draft is being typed', async () => {
		const { rerender } = render(<NumberInput value={2} onChange={() => {}} />);
		const input = screen.getByRole('spinbutton');
		await userEvent.type(input, '5');
		rerender(<NumberInput value={40} onChange={() => {}} />);
		expect(input).toHaveValue('40');
	});

	it('steps by very small steps written in exponent form', async () => {
		const onChange = vi.fn();
		render(<NumberInput defaultValue={0} step={1e-7} onChange={onChange} />);
		screen.getByRole('spinbutton').focus();
		await userEvent.keyboard('{ArrowUp}');
		expect(onChange).toHaveBeenLastCalledWith(1e-7);
	});

	it('stops a held spin button when the field becomes read-only', () => {
		vi.useFakeTimers();
		try {
			const onChange = vi.fn();
			const { rerender } = render(
				<NumberInput defaultValue={1} onChange={onChange} />,
			);
			fireEvent.pointerDown(screen.getByLabelText('Increase'), { button: 0 });
			expect(onChange).toHaveBeenCalledTimes(1);
			rerender(<NumberInput defaultValue={1} onChange={onChange} readOnly />);
			act(() => {
				vi.advanceTimersByTime(2000);
			});
			expect(onChange).toHaveBeenCalledTimes(1);
		} finally {
			vi.useRealTimers();
		}
	});
});

describe('NumberInput helper text and error', () => {
	it('links the helper text and marks the field invalid', () => {
		render(
			<NumberInput
				label="Copies"
				defaultValue={1}
				helperText="Between 1 and 9."
				error
			/>,
		);
		const input = screen.getByRole('spinbutton', { name: 'Copies' });
		expect(input).toHaveAccessibleDescription('Between 1 and 9.');
		expect(input).toHaveAttribute('aria-invalid', 'true');
	});
});
