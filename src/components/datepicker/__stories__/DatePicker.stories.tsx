import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { action } from 'storybook/actions';
import { DatePicker } from '../index';

const meta: Meta<typeof DatePicker> = {
	title: 'Form controls/DatePicker',
	id: 'components-datepicker',
	component: DatePicker,
	argTypes: {
		weekStartsOn: {
			control: { type: 'select' },
			options: [0, 1, 2, 3, 4, 5, 6],
		},
		value: { control: false },
		defaultValue: { control: false },
		min: { control: false },
		max: { control: false },
	},
	args: {
		onChange: action('onChange'),
	},
};
export default meta;
type Story = StoryObj<typeof DatePicker>;

export const Default: Story = {
	args: {
		defaultValue: new Date(1998, 5, 25),
		'aria-label': 'Date',
	},
};

export const MondayFirst: Story = {
	args: {
		defaultValue: new Date(1998, 5, 25),
		weekStartsOn: 1,
	},
};

export const MinAndMax: Story = {
	args: {
		defaultValue: new Date(1998, 5, 25),
		min: new Date(1998, 5, 10),
		max: new Date(1998, 7, 20),
	},
};

export const Localized: Story = {
	args: {
		defaultValue: new Date(1998, 5, 25),
		locale: 'de-DE',
		weekStartsOn: 1,
		monthLabel: 'Monat',
		yearLabel: 'Jahr',
	},
};

export const Controlled: Story = {
	render: (args) => {
		const [date, setDate] = useState<Date | null>(new Date(1999, 11, 31));
		return (
			<div style={{ fontFamily: "'MS Sans Serif', Tahoma, sans-serif" }}>
				<DatePicker {...args} value={date} onChange={setDate} />
				<p style={{ fontSize: 11 }}>
					Selected: {date ? date.toDateString() : 'none'}
				</p>
			</div>
		);
	},
};

export const NoSelection: Story = {
	args: { defaultValue: null },
};

export const Disabled: Story = {
	args: {
		defaultValue: new Date(1998, 5, 25),
		disabled: true,
	},
};
