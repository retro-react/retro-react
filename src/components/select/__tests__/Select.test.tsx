import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, useState } from 'react';
import { Select } from '../Select';

const options = (
	<>
		<option value="">None</option>
		<option value="a">Alpha</option>
		<option value="b">Beta</option>
	</>
);

describe('Select', () => {
	it('clears an uncontrolled value and reports it through onChange', async () => {
		const values: string[] = [];
		render(
			<Select
				label="Letter"
				defaultValue="a"
				onChange={(event) => {
					event.preventDefault();
					values.push(event.target.value);
				}}
			>
				{options}
			</Select>,
		);
		const select = screen.getByLabelText('Letter') as HTMLSelectElement;
		expect(select.value).toBe('a');

		await userEvent.click(screen.getByLabelText('Remove button'));
		expect(values).toEqual(['']);
		expect(select.value).toBe('');
		expect(screen.queryByLabelText('Remove button')).not.toBeInTheDocument();
	});

	it('clears a controlled value', async () => {
		const Harness = () => {
			const [value, setValue] = useState('b');
			return (
				<Select
					label="Letter"
					value={value}
					onChange={(event) => setValue(event.target.value)}
				>
					{options}
				</Select>
			);
		};
		render(<Harness />);
		await userEvent.click(screen.getByLabelText('Remove button'));
		expect((screen.getByLabelText('Letter') as HTMLSelectElement).value).toBe(
			'',
		);
	});

	it('offers no clear button while disabled', () => {
		render(
			<Select label="Letter" defaultValue="a" disabled>
				{options}
			</Select>,
		);
		expect(screen.queryByLabelText('Remove button')).not.toBeInTheDocument();
	});

	it('passes `required` to the native select', () => {
		render(
			<Select label="Letter" required>
				{options}
			</Select>,
		);
		expect(screen.getByLabelText('Letter')).toBeRequired();
	});

	it('links the label and the error message without an id', () => {
		render(
			<Select label="Letter" errorMessage="Pick one">
				{options}
			</Select>,
		);
		const select = screen.getByLabelText('Letter');
		expect(select).toHaveAccessibleDescription('Pick one');
		expect(select).toHaveAttribute('aria-invalid', 'true');
	});
});

describe('Select wiring', () => {
	it('keeps a consumer aria-describedby next to the error message', () => {
		render(
			<>
				<span id="hint">Pick one</span>
				<Select label="Letter" errorMessage="Required" aria-describedby="hint">
					{options}
				</Select>
			</>,
		);
		const select = screen.getByLabelText('Letter');
		expect(select).toHaveAccessibleDescription('Pick one Required');
		expect(select).toHaveAttribute('aria-invalid', 'true');
	});

	it('keeps a consumer aria-describedby without an error', () => {
		render(
			<Select label="Letter" aria-describedby="hint">
				{options}
			</Select>,
		);
		const select = screen.getByLabelText('Letter');
		expect(select).toHaveAttribute('aria-describedby', 'hint');
		expect(select).not.toHaveAttribute('aria-invalid');
	});

	it('changes value when uncontrolled and reports the event', async () => {
		const onChange = vi.fn();
		render(
			<Select label="Letter" onChange={onChange}>
				{options}
			</Select>,
		);
		const select = screen.getByLabelText('Letter');
		await userEvent.selectOptions(select, 'b');
		expect(select).toHaveValue('b');
		expect(onChange.mock.calls[0][0].target.value).toBe('b');
	});

	it('forwards the ref to the select and the class to the root', () => {
		const ref = createRef<HTMLSelectElement>();
		const { container } = render(
			<Select ref={ref} className="mine" label="Letter">
				{options}
			</Select>,
		);
		expect(ref.current).toBe(screen.getByLabelText('Letter'));
		// eslint-disable-next-line testing-library/no-node-access
		expect(container.firstChild).toHaveClass('select-root', 'mine');
	});

	it('has a fallback accessible name without a label', () => {
		render(<Select>{options}</Select>);
		expect(
			screen.getByRole('combobox', { name: 'Select an option' }),
		).toBeInTheDocument();
	});

	it('offers no clear button when clearable is false', () => {
		render(
			<Select label="Letter" defaultValue="a" clearable={false}>
				{options}
			</Select>,
		);
		expect(screen.queryByLabelText('Remove button')).not.toBeInTheDocument();
	});
});
