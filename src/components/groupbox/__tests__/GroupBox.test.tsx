import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { GroupBox } from '../GroupBox';

describe('GroupBox', () => {
	it('names the group after its label', () => {
		render(
			<GroupBox label="Options">
				<input aria-label="Name" />
			</GroupBox>,
		);
		expect(screen.getByRole('group', { name: 'Options' })).toBeInTheDocument();
	});

	it('has no name without a label', () => {
		render(<GroupBox />);
		expect(screen.getByRole('group')).not.toHaveAccessibleName();
	});

	it('disables the controls inside it', () => {
		render(
			<GroupBox label="Options" disabled>
				<input aria-label="Name" />
			</GroupBox>,
		);
		expect(screen.getByRole('group')).toBeDisabled();
		expect(screen.getByLabelText('Name')).toBeDisabled();
	});

	it('forwards ref, className and other props to the fieldset', () => {
		const ref = createRef<HTMLFieldSetElement>();
		render(<GroupBox ref={ref} className="custom" data-testid="box" />);
		const box = screen.getByTestId('box');
		expect(ref.current).toBe(box);
		expect(box.tagName).toBe('FIELDSET');
		expect(box).toHaveClass('groupbox-root', 'custom');
	});
});
