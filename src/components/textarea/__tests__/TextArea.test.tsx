import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { TextArea } from '../TextArea';

describe('TextArea', () => {
	it('links the label to the textarea', () => {
		render(<TextArea label="Comments" />);
		expect(screen.getByLabelText('Comments').tagName).toBe('TEXTAREA');
	});

	it('describes the field with the helper text', () => {
		render(<TextArea label="Comments" helperText="Be brief." />);
		expect(screen.getByLabelText('Comments')).toHaveAccessibleDescription(
			'Be brief.',
		);
	});

	it('keeps a consumer aria-describedby next to the helper text', () => {
		render(
			<>
				<span id="extra">Extra.</span>
				<TextArea
					label="Comments"
					helperText="Be brief."
					aria-describedby="extra"
				/>
			</>,
		);
		expect(screen.getByLabelText('Comments')).toHaveAccessibleDescription(
			'Extra. Be brief.',
		);
	});

	it('marks the field invalid when error is set', () => {
		const { rerender } = render(<TextArea label="Comments" />);
		expect(screen.getByLabelText('Comments')).not.toHaveAttribute(
			'aria-invalid',
		);
		rerender(<TextArea label="Comments" error />);
		expect(screen.getByLabelText('Comments')).toBeInvalid();
	});

	it('uses four rows by default and accepts another count', () => {
		const { rerender } = render(<TextArea label="Comments" />);
		expect(screen.getByLabelText('Comments')).toHaveAttribute('rows', '4');
		rerender(<TextArea label="Comments" rows={8} />);
		expect(screen.getByLabelText('Comments')).toHaveAttribute('rows', '8');
	});

	it('reports typing through onChange', async () => {
		const onChange = vi.fn();
		render(<TextArea label="Comments" onChange={onChange} />);
		await userEvent.type(screen.getByLabelText('Comments'), 'hi');
		expect(onChange).toHaveBeenCalledTimes(2);
		expect(screen.getByLabelText('Comments')).toHaveValue('hi');
	});

	it('does not accept typing when disabled', async () => {
		render(<TextArea label="Comments" disabled />);
		await userEvent.type(screen.getByLabelText('Comments'), 'hi');
		expect(screen.getByLabelText('Comments')).toHaveValue('');
	});

	it('forwards the ref to the textarea and the class to the root', () => {
		const ref = createRef<HTMLTextAreaElement>();
		const { container } = render(
			<TextArea ref={ref} label="Comments" className="custom" />,
		);
		expect(ref.current).toBe(screen.getByLabelText('Comments'));
		// eslint-disable-next-line testing-library/no-node-access
		expect(container.firstChild).toHaveClass('textarea-root', 'custom');
	});
});
