import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Radio, RadioGroup } from '../Radio';

describe('RadioGroup', () => {
	it('keeps an individually disabled Radio disabled', async () => {
		const onChange = vi.fn();
		render(
			<RadioGroup onChange={onChange}>
				<Radio label="SNES" value="snes" />
				<Radio label="Genesis" value="genesis" disabled />
			</RadioGroup>,
		);
		expect(screen.getByLabelText('SNES')).toBeEnabled();
		expect(screen.getByLabelText('Genesis')).toBeDisabled();

		await userEvent.click(screen.getByLabelText('Genesis'));
		expect(onChange).not.toHaveBeenCalled();
	});

	it('disables every Radio when the group is disabled', () => {
		render(
			<RadioGroup disabled>
				<Radio label="SNES" value="snes" />
				<Radio label="Genesis" value="genesis" />
			</RadioGroup>,
		);
		expect(screen.getByLabelText('SNES')).toBeDisabled();
		expect(screen.getByLabelText('Genesis')).toBeDisabled();
	});

	it('selects on click', async () => {
		const onChange = vi.fn();
		render(
			<RadioGroup onChange={onChange}>
				<Radio label="SNES" value="snes" />
			</RadioGroup>,
		);
		await userEvent.click(screen.getByLabelText('SNES'));
		expect(onChange).toHaveBeenCalledWith('snes');
		expect(screen.getByLabelText('SNES')).toBeChecked();
	});
});

describe('RadioGroup value', () => {
	// An array, because the group only manages its direct children.
	const radios = [
		<Radio key="snes" label="SNES" value="snes" />,
		<Radio key="genesis" label="Genesis" value="genesis" />,
	];

	it('starts on defaultValue and moves when uncontrolled', async () => {
		render(<RadioGroup defaultValue="snes">{radios}</RadioGroup>);
		expect(screen.getByLabelText('SNES')).toBeChecked();
		await userEvent.click(screen.getByLabelText('Genesis'));
		expect(screen.getByLabelText('Genesis')).toBeChecked();
		expect(screen.getByLabelText('SNES')).not.toBeChecked();
	});

	it('leaves a controlled value alone until the prop changes', async () => {
		const onChange = vi.fn();
		const { rerender } = render(
			<RadioGroup value="snes" onChange={onChange}>
				{radios}
			</RadioGroup>,
		);
		await userEvent.click(screen.getByLabelText('Genesis'));
		expect(onChange).toHaveBeenCalledWith('genesis');
		expect(screen.getByLabelText('SNES')).toBeChecked();
		rerender(
			<RadioGroup value="genesis" onChange={onChange}>
				{radios}
			</RadioGroup>,
		);
		expect(screen.getByLabelText('Genesis')).toBeChecked();
	});

	it('matches Radio values that are numbers', async () => {
		render(
			<RadioGroup defaultValue="2">
				<Radio label="One" value={1} />
				<Radio label="Two" value={2} />
			</RadioGroup>,
		);
		expect(screen.getByLabelText('Two')).toBeChecked();
		await userEvent.click(screen.getByLabelText('One'));
		expect(screen.getByLabelText('One')).toBeChecked();
		expect(screen.getByLabelText('Two')).not.toBeChecked();
	});

	it('checks nothing when no value is set and Radios have no value', () => {
		render(
			<RadioGroup>
				<Radio label="One" />
				<Radio label="Two" />
			</RadioGroup>,
		);
		expect(screen.getByLabelText('One')).not.toBeChecked();
		expect(screen.getByLabelText('Two')).not.toBeChecked();
	});

	it('gives its name to Radios that have none', () => {
		render(
			<RadioGroup name="console">
				<Radio label="SNES" value="snes" />
				<Radio label="Genesis" value="genesis" name="own" />
			</RadioGroup>,
		);
		expect(screen.getByLabelText('SNES')).toHaveAttribute('name', 'console');
		expect(screen.getByLabelText('Genesis')).toHaveAttribute('name', 'own');
	});

	it('moves the selection with the arrow keys', async () => {
		const onChange = vi.fn();
		render(
			<RadioGroup name="console" defaultValue="snes" onChange={onChange}>
				{radios}
			</RadioGroup>,
		);
		await userEvent.tab();
		expect(screen.getByLabelText('SNES')).toHaveFocus();
		await userEvent.keyboard('{ArrowDown}');
		expect(screen.getByLabelText('Genesis')).toHaveFocus();
		expect(onChange).toHaveBeenCalledWith('genesis');
	});

	it("calls a Radio's own onChange as well", async () => {
		const onChange = vi.fn();
		render(
			<RadioGroup>
				<Radio label="SNES" value="snes" onChange={onChange} />
			</RadioGroup>,
		);
		await userEvent.click(screen.getByLabelText('SNES'));
		expect(onChange).toHaveBeenCalledTimes(1);
	});

	it('exposes a radiogroup and forwards ref and class', () => {
		const ref = createRef<HTMLFieldSetElement>();
		render(
			<RadioGroup ref={ref} className="mine" aria-label="Console">
				{radios}
			</RadioGroup>,
		);
		expect(ref.current).toBe(
			screen.getByRole('radiogroup', { name: 'Console' }),
		);
		expect(ref.current).toHaveClass('radio-group-root', 'mine');
	});
});

describe('Radio', () => {
	it('forwards the ref to the input and accepts a node as label', () => {
		const ref = createRef<HTMLInputElement>();
		render(
			<Radio
				ref={ref}
				label={<strong>Tile</strong>}
				name="wallpaper"
				value="tile"
			/>,
		);
		expect(ref.current).toBe(screen.getByLabelText('Tile'));
		expect(ref.current).toHaveAttribute('type', 'radio');
	});
});

describe('RadioGroup child onChange', () => {
	it('runs before the group and can veto the change', async () => {
		const calls: string[] = [];
		render(
			<RadioGroup defaultValue="snes" onChange={() => calls.push('group')}>
				<Radio label="SNES" value="snes" />
				<Radio
					label="Genesis"
					value="genesis"
					onChange={() => calls.push('child')}
				/>
				<Radio
					label="Jaguar"
					value="jaguar"
					onChange={(event) => event.preventDefault()}
				/>
			</RadioGroup>,
		);
		await userEvent.click(screen.getByLabelText('Genesis'));
		expect(calls).toEqual(['child', 'group']);
		expect(screen.getByLabelText('Genesis')).toBeChecked();

		await userEvent.click(screen.getByLabelText('Jaguar'));
		expect(calls).toEqual(['child', 'group']);
		expect(screen.getByLabelText('Genesis')).toBeChecked();
		expect(screen.getByLabelText('Jaguar')).not.toBeChecked();
	});
});
