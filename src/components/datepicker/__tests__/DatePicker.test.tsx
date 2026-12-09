import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, useState } from 'react';
import { DatePicker } from '../DatePicker';

// Thursday. June 1998 starts on a Monday.
const JUNE_25 = new Date(1998, 5, 25);

const day = (name: string) => screen.getByRole('button', { name });
const selectedCells = () =>
	screen.queryAllByRole('gridcell', { selected: true });

describe('DatePicker', () => {
	beforeEach(() => {
		vi.useFakeTimers({ toFake: ['Date'] });
		vi.setSystemTime(new Date(1998, 5, 10, 15, 30));
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it('shows the month of the selected day', () => {
		render(<DatePicker defaultValue={JUNE_25} />);
		expect(screen.getByRole('grid', { name: 'June 1998' })).toBeInTheDocument();
		expect(screen.getByRole('combobox', { name: 'Month' })).toHaveValue('5');
		expect(screen.getByRole('spinbutton', { name: 'Year' })).toHaveValue(
			'1998',
		);
		expect(screen.getAllByRole('columnheader')).toHaveLength(7);
		expect(
			within(screen.getByRole('grid')).getAllByRole('button'),
		).toHaveLength(30);
	});

	it('marks the selected day and gives it the only tab stop', () => {
		render(<DatePicker defaultValue={JUNE_25} />);
		expect(selectedCells()).toHaveLength(1);
		expect(selectedCells()[0]).toContainElement(day('Thursday, June 25, 1998'));
		const tabStops = within(screen.getByRole('grid'))
			.getAllByRole('button')
			.filter((button) => button.tabIndex === 0);
		expect(tabStops).toEqual([day('Thursday, June 25, 1998')]);
	});

	it('opens on today with nothing selected when there is no value', () => {
		render(<DatePicker />);
		expect(screen.getByRole('grid', { name: 'June 1998' })).toBeInTheDocument();
		expect(selectedCells()).toHaveLength(0);
		expect(day('Wednesday, June 10, 1998')).toHaveAttribute(
			'aria-current',
			'date',
		);
		expect(day('Wednesday, June 10, 1998')).toHaveAttribute('tabindex', '0');
	});

	it('selects a clicked day and reports it at local midnight', async () => {
		const onChange = vi.fn();
		render(<DatePicker defaultValue={JUNE_25} onChange={onChange} />);
		await userEvent.click(day('Tuesday, June 9, 1998'));
		expect(onChange).toHaveBeenCalledTimes(1);
		expect(onChange.mock.calls[0][0]).toEqual(new Date(1998, 5, 9));
		expect(selectedCells()[0]).toContainElement(day('Tuesday, June 9, 1998'));

		await userEvent.click(day('Tuesday, June 9, 1998'));
		expect(onChange).toHaveBeenCalledTimes(1);
	});

	it('leaves a controlled value alone until the prop changes', async () => {
		const onChange = vi.fn();
		const { rerender } = render(
			<DatePicker value={JUNE_25} onChange={onChange} />,
		);
		await userEvent.click(day('Tuesday, June 9, 1998'));
		expect(onChange).toHaveBeenCalledWith(new Date(1998, 5, 9));
		expect(selectedCells()[0]).toContainElement(day('Thursday, June 25, 1998'));

		rerender(<DatePicker value={new Date(2000, 0, 1)} onChange={onChange} />);
		expect(
			screen.getByRole('grid', { name: 'January 2000' }),
		).toBeInTheDocument();
		expect(selectedCells()[0]).toContainElement(
			day('Saturday, January 1, 2000'),
		);
	});

	it('moves focus by day and week with the arrow keys', async () => {
		const onChange = vi.fn();
		render(<DatePicker defaultValue={JUNE_25} onChange={onChange} />);
		day('Thursday, June 25, 1998').focus();
		await userEvent.keyboard('{ArrowRight}');
		expect(day('Friday, June 26, 1998')).toHaveFocus();
		await userEvent.keyboard('{ArrowLeft}{ArrowLeft}');
		expect(day('Wednesday, June 24, 1998')).toHaveFocus();
		await userEvent.keyboard('{ArrowUp}');
		expect(day('Wednesday, June 17, 1998')).toHaveFocus();
		await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}');
		expect(screen.getByRole('grid', { name: 'July 1998' })).toBeInTheDocument();
		expect(day('Wednesday, July 8, 1998')).toHaveFocus();
		expect(onChange).not.toHaveBeenCalled();
	});

	it('goes to the ends of the week with Home and End', async () => {
		render(<DatePicker defaultValue={JUNE_25} />);
		day('Thursday, June 25, 1998').focus();
		await userEvent.keyboard('{Home}');
		expect(day('Sunday, June 21, 1998')).toHaveFocus();
		await userEvent.keyboard('{End}');
		expect(day('Saturday, June 27, 1998')).toHaveFocus();
	});

	it('changes month with Page Up and Page Down, and year with Shift', async () => {
		render(<DatePicker defaultValue={new Date(1998, 0, 31)} />);
		day('Saturday, January 31, 1998').focus();
		await userEvent.keyboard('{PageDown}');
		expect(day('Saturday, February 28, 1998')).toHaveFocus();
		await userEvent.keyboard('{PageUp}{PageUp}');
		expect(day('Sunday, December 28, 1997')).toHaveFocus();
		await userEvent.keyboard('{Shift>}{PageDown}{/Shift}');
		expect(day('Monday, December 28, 1998')).toHaveFocus();
		await userEvent.keyboard('{Shift>}{PageUp}{/Shift}');
		expect(day('Sunday, December 28, 1997')).toHaveFocus();
	});

	it('selects the focused day with Enter and Space', async () => {
		const onChange = vi.fn();
		render(<DatePicker defaultValue={JUNE_25} onChange={onChange} />);
		day('Thursday, June 25, 1998').focus();
		await userEvent.keyboard('{ArrowRight}{Enter}');
		expect(onChange).toHaveBeenLastCalledWith(new Date(1998, 5, 26));
		await userEvent.keyboard('{ArrowRight} ');
		expect(onChange).toHaveBeenLastCalledWith(new Date(1998, 5, 27));
	});

	it('starts the week on the given day', async () => {
		render(<DatePicker defaultValue={JUNE_25} weekStartsOn={1} />);
		const headers = screen.getAllByRole('columnheader');
		expect(headers[0]).toHaveAccessibleName('Monday');
		expect(headers[6]).toHaveAccessibleName('Sunday');
		day('Thursday, June 25, 1998').focus();
		await userEvent.keyboard('{Home}');
		expect(day('Monday, June 22, 1998')).toHaveFocus();
		await userEvent.keyboard('{End}');
		expect(day('Sunday, June 28, 1998')).toHaveFocus();
	});

	it('disables days outside min and max and keeps the keyboard inside', async () => {
		render(
			<DatePicker
				defaultValue={JUNE_25}
				min={new Date(1998, 5, 24, 18)}
				max={new Date(1998, 5, 26)}
			/>,
		);
		expect(day('Tuesday, June 23, 1998')).toBeDisabled();
		expect(day('Wednesday, June 24, 1998')).toBeEnabled();
		expect(day('Friday, June 26, 1998')).toBeEnabled();
		expect(day('Saturday, June 27, 1998')).toBeDisabled();

		day('Thursday, June 25, 1998').focus();
		await userEvent.keyboard('{ArrowUp}');
		expect(day('Wednesday, June 24, 1998')).toHaveFocus();
		await userEvent.keyboard('{PageDown}');
		expect(day('Friday, June 26, 1998')).toHaveFocus();
		expect(screen.getByRole('grid', { name: 'June 1998' })).toBeInTheDocument();

		expect(screen.getByRole('option', { name: 'May' })).toBeDisabled();
		expect(screen.getByRole('option', { name: 'June' })).toBeEnabled();
		expect(screen.getByRole('option', { name: 'July' })).toBeDisabled();
		expect(screen.getByRole('spinbutton', { name: 'Year' })).toHaveAttribute(
			'aria-valuemax',
			'1998',
		);
	});

	it('changes the shown month from the month list without selecting', async () => {
		const onChange = vi.fn();
		render(
			<DatePicker defaultValue={new Date(1998, 0, 31)} onChange={onChange} />,
		);
		await userEvent.selectOptions(
			screen.getByRole('combobox', { name: 'Month' }),
			'February',
		);
		expect(
			screen.getByRole('grid', { name: 'February 1998' }),
		).toBeInTheDocument();
		expect(day('Saturday, February 28, 1998')).toHaveAttribute('tabindex', '0');
		expect(selectedCells()).toHaveLength(0);
		expect(onChange).not.toHaveBeenCalled();
	});

	it('changes the shown year from the year field', async () => {
		render(<DatePicker defaultValue={JUNE_25} />);
		const year = screen.getByRole('spinbutton', { name: 'Year' });
		year.focus();
		await userEvent.keyboard('{ArrowUp}');
		expect(screen.getByRole('grid', { name: 'June 1999' })).toBeInTheDocument();

		await userEvent.clear(year);
		await userEvent.type(year, '2004');
		expect(screen.getByRole('grid', { name: 'June 2004' })).toBeInTheDocument();
	});

	it('uses the locale for month and weekday names', () => {
		render(
			<DatePicker
				defaultValue={JUNE_25}
				locale="de-DE"
				monthLabel="Monat"
				yearLabel="Jahr"
			/>,
		);
		expect(screen.getByRole('grid', { name: 'Juni 1998' })).toBeInTheDocument();
		expect(screen.getByRole('combobox', { name: 'Monat' })).toBeInTheDocument();
		expect(
			screen.getByRole('option', { name: 'Dezember' }),
		).toBeInTheDocument();
		expect(screen.getAllByRole('columnheader')[0]).toHaveAccessibleName(
			'Sonntag',
		);
	});

	it('disables every control when disabled', () => {
		render(<DatePicker defaultValue={JUNE_25} disabled />);
		expect(screen.getByRole('combobox', { name: 'Month' })).toBeDisabled();
		expect(screen.getByRole('spinbutton', { name: 'Year' })).toBeDisabled();
		expect(day('Thursday, June 25, 1998')).toBeDisabled();
	});

	it('works as a controlled component', async () => {
		const Harness = () => {
			const [date, setDate] = useState<Date | null>(JUNE_25);
			return <DatePicker value={date} onChange={setDate} />;
		};
		render(<Harness />);
		await userEvent.click(day('Monday, June 1, 1998'));
		expect(selectedCells()[0]).toContainElement(day('Monday, June 1, 1998'));
	});

	it('forwards ref, className and other props to the root', () => {
		const ref = createRef<HTMLDivElement>();
		render(
			<DatePicker
				ref={ref}
				className="custom"
				aria-label="Start date"
				defaultValue={JUNE_25}
			/>,
		);
		expect(ref.current).toBe(screen.getByRole('group', { name: 'Start date' }));
		expect(ref.current).toHaveClass('datepicker-root', 'custom');
	});
});

describe('DatePicker review fixes', () => {
	it('keeps an enabled tab stop when min moves past the shown month', () => {
		const { rerender } = render(<DatePicker defaultValue={JUNE_25} />);
		rerender(<DatePicker defaultValue={JUNE_25} min={new Date(1998, 6, 10)} />);
		const grid = screen.getByRole('grid', { name: 'July 1998' });
		// eslint-disable-next-line testing-library/no-node-access
		const tabStop = grid.querySelector('[tabindex="0"]');
		expect(tabStop).toHaveTextContent('10');
		expect(tabStop).not.toHaveAttribute('aria-disabled', 'true');
	});
});

describe('DatePicker onKeyDown', () => {
	it('runs the consumer handler first and skips navigation it prevented', async () => {
		const onKeyDown = vi.fn((event: React.KeyboardEvent) => {
			if (event.key === 'ArrowRight') event.preventDefault();
		});
		render(<DatePicker defaultValue={JUNE_25} onKeyDown={onKeyDown} />);
		day('Thursday, June 25, 1998').focus();

		await userEvent.keyboard('{ArrowRight}');
		expect(onKeyDown).toHaveBeenCalledTimes(1);
		expect(day('Thursday, June 25, 1998')).toHaveFocus();

		await userEvent.keyboard('{ArrowLeft}');
		expect(day('Wednesday, June 24, 1998')).toHaveFocus();
	});
});
