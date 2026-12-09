import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { ToggleButton, ToggleButtonGroup } from '../ToggleButton';

describe('ToggleButtonGroup', () => {
	it('reports the selected state with aria-pressed', async () => {
		render(
			<ToggleButtonGroup>
				<ToggleButton value="a">A</ToggleButton>
				<ToggleButton value="b">B</ToggleButton>
			</ToggleButtonGroup>,
		);
		const a = screen.getByRole('button', { name: 'A' });
		const b = screen.getByRole('button', { name: 'B' });
		expect(a).toHaveAttribute('aria-pressed', 'false');
		await userEvent.click(a);
		expect(a).toHaveAttribute('aria-pressed', 'true');
		expect(b).toHaveAttribute('aria-pressed', 'false');
	});

	it("calls the child's own onClick as well as selecting it", async () => {
		const onClick = vi.fn();
		const onValueChange = vi.fn();
		render(
			<ToggleButtonGroup onValueChange={onValueChange}>
				<ToggleButton value="a" onClick={onClick}>
					A
				</ToggleButton>
			</ToggleButtonGroup>,
		);
		await userEvent.click(screen.getByRole('button', { name: 'A' }));
		expect(onClick).toHaveBeenCalledTimes(1);
		expect(onValueChange).toHaveBeenCalledWith(['a']);
	});
});

describe('ToggleButtonGroup selection', () => {
	// An array, because the group only manages its direct children.
	const buttons = [
		<ToggleButton key="a" value="a">
			A
		</ToggleButton>,
		<ToggleButton key="b" value="b">
			B
		</ToggleButton>,
	];
	const pressed = () =>
		screen
			.getAllByRole('button', { pressed: true })
			.map((button) => button.textContent);

	it('keeps one button selected in single mode', async () => {
		const onValueChange = vi.fn();
		render(
			<ToggleButtonGroup onValueChange={onValueChange}>
				{buttons}
			</ToggleButtonGroup>,
		);
		await userEvent.click(screen.getByRole('button', { name: 'A' }));
		await userEvent.click(screen.getByRole('button', { name: 'B' }));
		expect(onValueChange).toHaveBeenLastCalledWith(['b']);
		expect(pressed()).toEqual(['B']);
	});

	it('adds and removes values in multiple mode', async () => {
		const onValueChange = vi.fn();
		render(
			<ToggleButtonGroup multiple onValueChange={onValueChange}>
				{buttons}
			</ToggleButtonGroup>,
		);
		await userEvent.click(screen.getByRole('button', { name: 'A' }));
		await userEvent.click(screen.getByRole('button', { name: 'B' }));
		expect(onValueChange).toHaveBeenLastCalledWith(['a', 'b']);
		await userEvent.click(screen.getByRole('button', { name: 'A' }));
		expect(onValueChange).toHaveBeenLastCalledWith(['b']);
		expect(pressed()).toEqual(['B']);
	});

	it('leaves a controlled value alone until the prop changes', async () => {
		const onValueChange = vi.fn();
		render(
			<ToggleButtonGroup value={['a']} onValueChange={onValueChange}>
				{buttons}
			</ToggleButtonGroup>,
		);
		await userEvent.click(screen.getByRole('button', { name: 'B' }));
		expect(onValueChange).toHaveBeenCalledWith(['b']);
		expect(pressed()).toEqual(['A']);
	});

	it('is operated with the keyboard', async () => {
		render(<ToggleButtonGroup>{buttons}</ToggleButtonGroup>);
		await userEvent.tab();
		await userEvent.keyboard(' ');
		expect(pressed()).toEqual(['A']);
	});

	it('forwards the ref and class to the group', () => {
		const ref = createRef<HTMLDivElement>();
		render(
			<ToggleButtonGroup ref={ref} className="mine" aria-label="Letters">
				{buttons}
			</ToggleButtonGroup>,
		);
		expect(ref.current).toBe(screen.getByRole('group', { name: 'Letters' }));
		expect(ref.current).toHaveClass('toggle-button-group-root', 'mine');
	});
});

describe('ToggleButton', () => {
	it('reports selected with aria-pressed on its own', () => {
		const ref = createRef<HTMLButtonElement>();
		render(
			<ToggleButton ref={ref} selected>
				Bold
			</ToggleButton>,
		);
		expect(ref.current).toHaveAttribute('aria-pressed', 'true');
	});
});

describe('ToggleButtonGroup child that prevents default', () => {
	it('keeps the selection', async () => {
		const onValueChange = vi.fn();
		render(
			<ToggleButtonGroup onValueChange={onValueChange}>
				<ToggleButton value="a" onClick={(event) => event.preventDefault()}>
					A
				</ToggleButton>
			</ToggleButtonGroup>,
		);
		const a = screen.getByRole('button', { name: 'A' });
		await userEvent.click(a);
		expect(onValueChange).not.toHaveBeenCalled();
		expect(a).toHaveAttribute('aria-pressed', 'false');
	});
});
