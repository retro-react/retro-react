/** @jsxImportSource theme-ui */
import { forwardRef, useEffect, useMemo, useRef, useState } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import { NumberInput } from '../numberinput';
import { Select } from '../select';
import * as Sc from './DatePicker.styled';

export interface DatePickerProps extends Omit<
	React.HTMLAttributes<HTMLDivElement>,
	'onChange' | 'defaultValue'
> {
	/**
	 * The selected day, or `null` for none. Pass it to control the component.
	 * Only the year, month and day are used.
	 *
	 * @default undefined
	 */
	value?: Date | null;
	/**
	 * The day selected at first when uncontrolled.
	 *
	 * @default null
	 */
	defaultValue?: Date | null;
	/**
	 * Called with the chosen day at local midnight.
	 *
	 * @default undefined
	 */
	onChange?: (date: Date | null) => void;
	/**
	 * Earliest day that can be chosen.
	 *
	 * @default undefined
	 */
	min?: Date;
	/**
	 * Latest day that can be chosen.
	 *
	 * @default undefined
	 */
	max?: Date;
	/**
	 * First column of the grid: 0 for Sunday, 1 for Monday, up to 6.
	 *
	 * @default 0
	 */
	weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
	/**
	 * BCP 47 locale for the month and weekday names.
	 *
	 * @default 'en-US'
	 */
	locale?: string;
	/**
	 * Disables the month list, the year field and every day.
	 *
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Accessible name of the month list.
	 *
	 * @default 'Month'
	 */
	monthLabel?: string;
	/**
	 * Accessible name of the year field.
	 *
	 * @default 'Year'
	 */
	yearLabel?: string;
	/**
	 * Accessible name of the button that moves to the next year.
	 *
	 * @default 'Next year'
	 */
	nextYearLabel?: string;
	/**
	 * Accessible name of the button that moves to the previous year.
	 *
	 * @default 'Previous year'
	 */
	previousYearLabel?: string;
	/**
	 * The day marked as today, and the month shown when there is no value.
	 * Pass it when rendering on a server so the markup does not depend on the
	 * server's clock.
	 *
	 * @default new Date()
	 */
	today?: Date;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

// Built with setFullYear so years below 100 are not read as 19xx.
const makeDate = (year: number, month: number, day: number) => {
	const date = new Date(0);
	date.setFullYear(year, month, day);
	date.setHours(0, 0, 0, 0);
	return date;
};

const startOfDay = (date: Date) =>
	makeDate(date.getFullYear(), date.getMonth(), date.getDate());

const addDays = (date: Date, days: number) =>
	makeDate(date.getFullYear(), date.getMonth(), date.getDate() + days);

const daysInMonth = (year: number, month: number) =>
	makeDate(year, month + 1, 0).getDate();

// Keeps the day of the month where the target month is long enough.
const withMonth = (date: Date, year: number, month: number) => {
	const first = makeDate(year, month, 1);
	const length = daysInMonth(first.getFullYear(), first.getMonth());
	return makeDate(
		first.getFullYear(),
		first.getMonth(),
		Math.min(date.getDate(), length),
	);
};

const MONTHS = Array.from({ length: 12 }, (_, month) => month);
const WEEKDAYS = Array.from({ length: 7 }, (_, day) => day);
const WEEKS = Array.from({ length: 6 }, (_, week) => week);

/**
 * An inline month calendar in the style of the Windows 98 Date/Time
 * Properties dialog: a month list and a year field above a grid of days.
 *
 * In the grid the arrow keys move by day and week, Home and End go to the
 * ends of the week, Page Up and Page Down change the month (with Shift, the
 * year) and Enter or Space choose the focused day.
 *
 * @example
 * <DatePicker
 * 	value={date}
 * 	onChange={setDate}
 * 	min={new Date(1998, 0, 1)}
 * 	weekStartsOn={1}
 * />
 */
export const DatePicker = forwardRef<HTMLDivElement, DatePickerProps>(
	(
		{
			value,
			defaultValue = null,
			onChange,
			min,
			max,
			weekStartsOn = 0,
			locale = 'en-US',
			disabled = false,
			monthLabel = 'Month',
			yearLabel = 'Year',
			nextYearLabel = 'Next year',
			previousYearLabel = 'Previous year',
			today: todayProp,
			className,
			sx,
			onKeyDown,
			...rest
		},
		ref,
	) => {
		const minTime = min ? startOfDay(min).getTime() : -Infinity;
		const maxTime = max ? startOfDay(max).getTime() : Infinity;
		const clamp = (date: Date) =>
			date.getTime() < minTime
				? new Date(minTime)
				: date.getTime() > maxTime
					? new Date(maxTime)
					: date;

		const isControlled = value !== undefined;
		const [internalValue, setInternalValue] = useState(defaultValue);
		const selectedDate = isControlled ? value : internalValue;
		const selectedTime = selectedDate
			? startOfDay(selectedDate).getTime()
			: null;

		const [clockToday] = useState(() => startOfDay(new Date()));
		const today = todayProp ? startOfDay(todayProp) : clockToday;

		// The day that holds the grid's tab stop. Its month is the one shown.
		const [rawCursor, setCursor] = useState(() =>
			selectedTime !== null ? new Date(selectedTime) : today,
		);
		// Clamped on every render, so the tab stop stays on an enabled day when
		// `min` or `max` change.
		const cursor = clamp(rawCursor);

		// Show the month of a value that was changed from outside.
		const [shownTime, setShownTime] = useState(selectedTime);
		if (selectedTime !== shownTime) {
			setShownTime(selectedTime);
			if (selectedTime !== null) setCursor(new Date(selectedTime));
		}

		const year = cursor.getFullYear();
		const month = cursor.getMonth();

		const names = useMemo(() => {
			const monthName = new Intl.DateTimeFormat(locale, { month: 'long' });
			const narrow = new Intl.DateTimeFormat(locale, { weekday: 'narrow' });
			const long = new Intl.DateTimeFormat(locale, { weekday: 'long' });
			// 3 January 2021 was a Sunday.
			const weekday = (day: number) => makeDate(2021, 0, 3 + day);
			return {
				months: MONTHS.map((m) => monthName.format(makeDate(2021, m, 1))),
				weekdays: WEEKDAYS.map((day) => ({
					narrow: narrow.format(weekday(day)),
					long: long.format(weekday(day)),
				})),
				day: new Intl.DateTimeFormat(locale, { dateStyle: 'full' }),
				title: new Intl.DateTimeFormat(locale, {
					month: 'long',
					year: 'numeric',
				}),
			};
		}, [locale]);

		const gridRef = useRef<HTMLTableElement>(null);
		const focusCursor = useRef(false);

		useEffect(() => {
			if (!focusCursor.current) return;
			focusCursor.current = false;
			gridRef.current
				?.querySelector<HTMLButtonElement>('button[tabindex="0"]')
				?.focus();
		}, [cursor]);

		const select = (date: Date) => {
			setCursor(date);
			if (date.getTime() === selectedTime) return;
			if (!isControlled) setInternalValue(date);
			onChange?.(new Date(date));
		};

		const moveFocus = (date: Date) => {
			const next = clamp(date);
			if (next.getTime() === cursor.getTime()) return;
			focusCursor.current = true;
			setCursor(next);
		};

		// Handled at the root, after the consumer's handler, and only for keys
		// pressed in the grid.
		const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
			onKeyDown?.(event);
			if (event.defaultPrevented) return;
			if (!gridRef.current?.contains(event.target as Node)) return;
			const column = (cursor.getDay() - weekStartsOn + 7) % 7;
			const months = event.shiftKey ? 12 : 1;
			const targets: Record<string, () => Date> = {
				ArrowLeft: () => addDays(cursor, -1),
				ArrowRight: () => addDays(cursor, 1),
				ArrowUp: () => addDays(cursor, -7),
				ArrowDown: () => addDays(cursor, 7),
				Home: () => addDays(cursor, -column),
				End: () => addDays(cursor, 6 - column),
				PageUp: () => withMonth(cursor, year, month - months),
				PageDown: () => withMonth(cursor, year, month + months),
			};
			if (!(event.key in targets)) return;
			event.preventDefault();
			moveFocus(targets[event.key]());
		};

		const minYear = min ? min.getFullYear() : 1;
		const maxYear = max ? max.getFullYear() : 9999;
		const monthAllowed = (m: number) =>
			makeDate(year, m + 1, 0).getTime() >= minTime &&
			makeDate(year, m, 1).getTime() <= maxTime;

		const offset = (makeDate(year, month, 1).getDay() - weekStartsOn + 7) % 7;
		const length = daysInMonth(year, month);

		return (
			<Sc.Root
				ref={ref}
				role="group"
				sx={sx}
				className={classNames('datepicker-root', className, commonClassNames)}
				{...rest}
				onKeyDown={handleKeyDown}
			>
				<Sc.Header className="datepicker-header">
					<Select
						variant="classic"
						size="small"
						aria-label={monthLabel}
						clearable={false}
						disabled={disabled}
						value={String(month)}
						onChange={(event) =>
							setCursor(
								clamp(withMonth(cursor, year, Number(event.target.value))),
							)
						}
					>
						{names.months.map((name, m) => (
							<option key={m} value={m} disabled={!monthAllowed(m)}>
								{name}
							</option>
						))}
					</Select>
					<NumberInput
						size="small"
						aria-label={yearLabel}
						incrementLabel={nextYearLabel}
						decrementLabel={previousYearLabel}
						disabled={disabled}
						min={minYear}
						max={maxYear}
						value={year}
						onChange={(next) => {
							// Ignore the partial years typed on the way to a full one.
							if (next === null || !Number.isInteger(next)) return;
							if (next < minYear || next > maxYear) return;
							setCursor(clamp(withMonth(cursor, next, month)));
						}}
					/>
				</Sc.Header>
				<Sc.Calendar className="datepicker-calendar">
					<Sc.Grid
						ref={gridRef}
						role="grid"
						aria-label={names.title.format(cursor)}
						aria-disabled={disabled || undefined}
					>
						<thead>
							<tr>
								{WEEKDAYS.map((column) => {
									const weekday = names.weekdays[(column + weekStartsOn) % 7];
									return (
										<Sc.Weekday
											key={column}
											scope="col"
											aria-label={weekday.long}
										>
											{weekday.narrow}
										</Sc.Weekday>
									);
								})}
							</tr>
						</thead>
						<tbody>
							{WEEKS.map((week) => (
								<tr key={week}>
									{WEEKDAYS.map((column) => {
										const day = week * 7 + column - offset + 1;
										if (day < 1 || day > length) {
											return <Sc.Cell key={column} />;
										}
										const date = makeDate(year, month, day);
										const time = date.getTime();
										const selected = time === selectedTime;
										return (
											<Sc.Cell
												key={column}
												role="gridcell"
												aria-selected={selected}
											>
												<Sc.Day
													type="button"
													$selected={selected}
													tabIndex={time === cursor.getTime() ? 0 : -1}
													aria-label={names.day.format(date)}
													aria-current={
														time === today.getTime() ? 'date' : undefined
													}
													disabled={
														disabled || time < minTime || time > maxTime
													}
													onClick={() => select(date)}
												>
													{day}
												</Sc.Day>
											</Sc.Cell>
										);
									})}
								</tr>
							))}
						</tbody>
					</Sc.Grid>
				</Sc.Calendar>
			</Sc.Root>
		);
	},
);

DatePicker.displayName = 'DatePicker';
