import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, useState } from 'react';
import { Checkbox } from '../Checkbox';

describe('Checkbox', () => {
	it('renders with label', () => {
		render(<Checkbox label="Accept" />);
		expect(screen.getByLabelText('Accept')).toBeInTheDocument();
	});

	it('toggles when uncontrolled', async () => {
		render(<Checkbox label="Toggle me" />);
		const box = screen.getByLabelText('Toggle me') as HTMLInputElement;
		expect(box.checked).toBe(false);
		await userEvent.click(box);
		expect(box.checked).toBe(true);
	});

	it('respects controlled checked', () => {
		const Wrapper = () => {
			const [c] = useState(true);
			const noop = () => undefined;
			return <Checkbox label="On" checked={c} onChange={noop} />;
		};
		render(<Wrapper />);
		expect(screen.getByLabelText<HTMLInputElement>('On').checked).toBe(true);
	});

	it('honors disabled', async () => {
		const onChange = vi.fn();
		render(<Checkbox label="x" disabled onChange={onChange} />);
		const box = screen.getByLabelText('x') as HTMLInputElement;
		expect(box).toBeDisabled();
		await userEvent.click(box);
		expect(onChange).not.toHaveBeenCalled();
	});
});

describe('Checkbox root class', () => {
	it('carries checkbox-root when rendered without a label', () => {
		render(<Checkbox className="mine" />);
		expect(screen.getByRole('checkbox')).toHaveClass('checkbox-root', 'mine');
	});
});

describe('Checkbox wiring', () => {
	it('sets the native indeterminate state and follows the prop', () => {
		const { rerender } = render(<Checkbox label="All" indeterminate />);
		const input = screen.getByLabelText('All') as HTMLInputElement;
		expect(input.indeterminate).toBe(true);
		expect(input).toBePartiallyChecked();
		rerender(<Checkbox label="All" />);
		expect(input.indeterminate).toBe(false);
	});

	it('forwards object and callback refs to the input', () => {
		const ref = createRef<HTMLInputElement>();
		const callback = vi.fn();
		render(
			<>
				<Checkbox ref={ref} label="One" />
				<Checkbox ref={callback} label="Two" />
			</>,
		);
		expect(ref.current).toBe(screen.getByLabelText('One'));
		expect(callback).toHaveBeenCalledWith(screen.getByLabelText('Two'));
	});

	it('puts className on the wrapper when there is a label', () => {
		const { container } = render(<Checkbox label="Accept" className="mine" />);
		// eslint-disable-next-line testing-library/no-node-access
		expect(container.firstChild).toHaveClass('checkbox-root', 'mine');
		expect(screen.getByLabelText('Accept')).not.toHaveClass('mine');
	});

	it('reports changes and clicks to the consumer', async () => {
		const onChange = vi.fn();
		const onClick = vi.fn();
		render(<Checkbox label="Accept" onChange={onChange} onClick={onClick} />);
		await userEvent.click(screen.getByLabelText('Accept'));
		expect(onChange).toHaveBeenCalledTimes(1);
		expect(onClick).toHaveBeenCalledTimes(1);
	});

	it('toggles with the space key', async () => {
		render(<Checkbox label="Accept" />);
		await userEvent.tab();
		await userEvent.keyboard(' ');
		expect(screen.getByLabelText('Accept')).toBeChecked();
	});
});
