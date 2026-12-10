import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Slider } from '../Slider';

describe('Slider', () => {
	it('shows the value tooltip on keyboard focus', async () => {
		render(<Slider defaultValue={42} />);
		expect(screen.queryByText('42')).not.toBeInTheDocument();
		await userEvent.tab();
		expect(screen.getByRole('slider')).toHaveFocus();
		expect(screen.getByText('42')).toBeInTheDocument();
		await userEvent.tab();
		expect(screen.queryByText('42')).not.toBeInTheDocument();
	});

	it('keeps its hover tooltip when the consumer passes mouse handlers', async () => {
		const onMouseEnter = vi.fn();
		render(<Slider defaultValue={7} onMouseEnter={onMouseEnter} />);
		await userEvent.hover(screen.getByRole('slider'));
		expect(onMouseEnter).toHaveBeenCalledTimes(1);
		expect(screen.getByText('7')).toBeInTheDocument();
	});

	it('positions marks at the start when min equals max', () => {
		render(<Slider min={5} max={5} defaultValue={5} marks={{ 5: 'Only' }} />);
		// The old division by zero produced "left: NaN%", which is dropped.
		// The mark sits where the thumb centre is at 0% of the range.
		expect(getComputedStyle(screen.getByText('Only')).left).toMatch(
			/^calc\(.*\b0 \* /,
		);
	});

	it('forwards form attributes to the input', () => {
		render(<Slider name="volume" form="settings" />);
		const input = screen.getByRole('slider');
		expect(input).toHaveAttribute('name', 'volume');
		expect(input).toHaveAttribute('form', 'settings');
	});
});

describe('Slider value', () => {
	it('reports a number and moves when uncontrolled', () => {
		const onChange = vi.fn();
		render(<Slider defaultValue={10} onChange={onChange} />);
		const input = screen.getByRole('slider');
		fireEvent.change(input, { target: { value: '30' } });
		expect(onChange).toHaveBeenCalledWith(30);
		expect(input).toHaveValue('30');
	});

	it('leaves a controlled value alone until the prop changes', () => {
		const onChange = vi.fn();
		const { rerender } = render(<Slider value={10} onChange={onChange} />);
		const input = screen.getByRole('slider');
		fireEvent.change(input, { target: { value: '30' } });
		expect(onChange).toHaveBeenCalledWith(30);
		expect(input).toHaveValue('10');
		rerender(<Slider value={30} onChange={onChange} />);
		expect(input).toHaveValue('30');
	});

	it('passes min, max and step to the input', () => {
		render(<Slider min={1} max={9} step={2} defaultValue={3} />);
		const input = screen.getByRole('slider');
		expect(input).toHaveAttribute('min', '1');
		expect(input).toHaveAttribute('max', '9');
		expect(input).toHaveAttribute('step', '2');
	});

	it('announces the label of the current mark', () => {
		const marks = { 0: 'Low', 1: 'High' };
		const { rerender } = render(
			<Slider min={0} max={2} value={1} marks={marks} />,
		);
		const input = screen.getByRole('slider');
		expect(input).toHaveAttribute('aria-valuetext', 'High');
		rerender(<Slider min={0} max={2} value={2} marks={marks} />);
		expect(input).not.toHaveAttribute('aria-valuetext');
	});

	it('lets the consumer set aria-valuetext', () => {
		render(<Slider value={1} marks={{ 1: 'High' }} aria-valuetext="Loud" />);
		expect(screen.getByRole('slider')).toHaveAttribute(
			'aria-valuetext',
			'Loud',
		);
	});

	it('shows no tooltip when disabled or when showTooltip is off', async () => {
		render(
			<>
				<Slider defaultValue={11} disabled />
				<Slider defaultValue={22} showTooltip={false} />
			</>,
		);
		const [disabled, quiet] = screen.getAllByRole('slider');
		expect(disabled).toBeDisabled();
		await userEvent.hover(disabled);
		expect(screen.queryByText('11')).not.toBeInTheDocument();
		await userEvent.hover(quiet);
		expect(screen.queryByText('22')).not.toBeInTheDocument();
	});

	it('forwards the ref to the input and the class to the root', () => {
		const ref = createRef<HTMLInputElement>();
		const { container } = render(<Slider ref={ref} className="mine" />);
		expect(ref.current).toBe(screen.getByRole('slider'));
		// eslint-disable-next-line testing-library/no-node-access
		expect(container.firstChild).toHaveClass('slider-root', 'mine');
	});
});

describe('Slider label', () => {
	it('names the slider with a label element', async () => {
		render(<Slider label="Volume" defaultValue={10} />);
		const slider = screen.getByRole('slider', { name: 'Volume' });
		expect(slider).toHaveAttribute('id');
		await userEvent.click(screen.getByText('Volume'));
		expect(slider).toHaveFocus();
	});

	it('keeps an id that is passed in', () => {
		render(<Slider id="speed" label="Speed" />);
		expect(screen.getByLabelText('Speed')).toHaveAttribute('id', 'speed');
	});
});
