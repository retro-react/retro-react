import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { PasswordInput } from '../PasswordInput';

describe('PasswordInput', () => {
	it('toggles visibility', async () => {
		render(<PasswordInput placeholder="pw" />);
		const input = screen.getByPlaceholderText('pw');
		expect(input).toHaveAttribute('type', 'password');
		await userEvent.click(screen.getByLabelText('Show password'));
		expect(input).toHaveAttribute('type', 'text');
	});

	it('disables the toggle together with the input', async () => {
		render(<PasswordInput placeholder="pw" disabled />);
		const toggle = screen.getByLabelText('Show password');
		expect(toggle).toBeDisabled();
		await userEvent.click(toggle);
		expect(screen.getByPlaceholderText('pw')).toHaveAttribute(
			'type',
			'password',
		);
	});
});

describe('PasswordInput wiring', () => {
	it('reports typing through onChange and onPasswordChange', async () => {
		const onChange = vi.fn();
		const onPasswordChange = vi.fn();
		render(
			<PasswordInput
				placeholder="p"
				onChange={onChange}
				onPasswordChange={onPasswordChange}
			/>,
		);
		await userEvent.type(screen.getByPlaceholderText('p'), 'ab');
		expect(onChange).toHaveBeenCalledTimes(2);
		expect(onPasswordChange).toHaveBeenLastCalledWith('ab');
	});

	it('forwards the ref and id to the input and the class to the root', () => {
		const ref = createRef<HTMLInputElement>();
		const { container } = render(
			<PasswordInput ref={ref} id="pw" className="mine" />,
		);
		expect(ref.current).toHaveAttribute('id', 'pw');
		expect(ref.current).toHaveAttribute('type', 'password');
		// eslint-disable-next-line testing-library/no-node-access
		expect(container.firstChild).toHaveClass(
			'password-input-root',
			'mine',
			'retro-ui',
		);
	});

	it('renders no toggle when showToggle is false', () => {
		render(<PasswordInput showToggle={false} />);
		expect(screen.queryByRole('button')).not.toBeInTheDocument();
	});

	it('reports the toggle state with aria-pressed', async () => {
		render(<PasswordInput />);
		const toggle = screen.getByRole('button', { name: 'Show password' });
		expect(toggle).toHaveAttribute('aria-pressed', 'false');
		await userEvent.click(toggle);
		expect(
			screen.getByRole('button', { name: 'Hide password' }),
		).toHaveAttribute('aria-pressed', 'true');
	});
});
