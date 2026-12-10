import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, useState } from 'react';
import { Input } from '../Input';

describe('Input', () => {
	it('renders with placeholder', () => {
		render(<Input placeholder="Type..." />);
		expect(screen.getByPlaceholderText('Type...')).toBeInTheDocument();
	});

	it('works as uncontrolled input', async () => {
		render(<Input placeholder="x" />);
		const el = screen.getByPlaceholderText('x') as HTMLInputElement;
		await userEvent.type(el, 'hi');
		expect(el.value).toBe('hi');
	});

	it('works as controlled input', async () => {
		const Wrapper = () => {
			const [v, setV] = useState('');
			return (
				<Input
					placeholder="c"
					value={v}
					onChange={(e) => setV(e.target.value)}
				/>
			);
		};
		render(<Wrapper />);
		const el = screen.getByPlaceholderText('c') as HTMLInputElement;
		await userEvent.type(el, 'ab');
		expect(el.value).toBe('ab');
	});

	it('disabled is reflected', () => {
		render(<Input placeholder="d" disabled />);
		expect(screen.getByPlaceholderText('d')).toBeDisabled();
	});

	it('associates the label without an id', () => {
		render(<Input label="Name" />);
		expect(screen.getByLabelText('Name')).toBeInTheDocument();
	});

	it('keeps a consumer id for the label', () => {
		render(<Input id="custom" label="Name" />);
		expect(screen.getByLabelText('Name')).toHaveAttribute('id', 'custom');
	});

	it('marks the field invalid and links the helper text on error', () => {
		render(<Input placeholder="e" error helperText="Required" />);
		const el = screen.getByPlaceholderText('e');
		expect(el).toHaveAttribute('aria-invalid', 'true');
		expect(el).toHaveAccessibleDescription('Required');
	});

	it('is not marked invalid by default', () => {
		render(<Input placeholder="ok" />);
		expect(screen.getByPlaceholderText('ok')).not.toHaveAttribute(
			'aria-invalid',
		);
	});

	it('carries both root class names', () => {
		render(<Input placeholder="cls" />);
		expect(screen.getByPlaceholderText('cls')).toHaveClass(
			'input-root',
			'retro-input-root',
		);
	});
});

describe('Input wiring', () => {
	it('keeps a consumer aria-describedby next to the helper text', () => {
		render(
			<>
				<span id="hint">Shown on your profile</span>
				<Input placeholder="n" helperText="Required" aria-describedby="hint" />
			</>,
		);
		expect(screen.getByPlaceholderText('n')).toHaveAccessibleDescription(
			'Shown on your profile Required',
		);
	});

	it('keeps a consumer aria-describedby without helper text', () => {
		render(<Input placeholder="n" aria-describedby="hint" />);
		expect(screen.getByPlaceholderText('n')).toHaveAttribute(
			'aria-describedby',
			'hint',
		);
	});

	it('forwards the ref and className to the native input', () => {
		const ref = createRef<HTMLInputElement>();
		render(<Input ref={ref} className="mine" label="Name" />);
		expect(ref.current).toBe(screen.getByLabelText('Name'));
		expect(ref.current).toHaveClass('mine', 'retro-ui');
	});

	it('renders a textarea when multiline', () => {
		const ref = createRef<HTMLTextAreaElement>();
		render(<Input multiline rows={3} ref={ref} placeholder="m" />);
		expect(ref.current?.tagName).toBe('TEXTAREA');
		expect(ref.current).toHaveAttribute('rows', '3');
	});

	it('does not accept typing when read-only', async () => {
		render(<Input placeholder="r" readOnly defaultValue="fixed" />);
		const el = screen.getByPlaceholderText('r');
		await userEvent.type(el, 'x');
		expect(el).toHaveValue('fixed');
	});
});

describe('Input error without helper text', () => {
	it('still renders a visible error mark', () => {
		const { container } = render(<Input aria-label="Name" error />);
		expect(screen.getByLabelText('Name')).toHaveAttribute(
			'aria-invalid',
			'true',
		);
		// eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
		expect(container.querySelector('[aria-hidden="true"]')).not.toBeNull();
	});

	it('lets sx set the background of a read-only field', () => {
		render(
			<Input
				placeholder="r"
				readOnly
				defaultValue="fixed"
				sx={{ backgroundColor: 'rgb(255, 0, 0)' }}
			/>,
		);
		expect(getComputedStyle(screen.getByPlaceholderText('r'))).toHaveProperty(
			'backgroundColor',
			'rgb(255, 0, 0)',
		);
	});
});
