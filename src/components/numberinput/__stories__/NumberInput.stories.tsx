import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { action } from 'storybook/actions';
import { NumberInput } from '../index';

const meta: Meta<typeof NumberInput> = {
	title: 'Form controls/NumberInput',
	id: 'components-numberinput',
	component: NumberInput,
	argTypes: {
		size: {
			control: { type: 'radio' },
			options: ['small', 'medium', 'large'],
		},
	},
	decorators: [
		(Story) => (
			<div style={{ background: '#c0c0c0', padding: 16 }}>
				<Story />
			</div>
		),
	],
};
export default meta;
type Story = StoryObj<typeof NumberInput>;

export const Default: Story = {
	args: {
		label: 'Copies',
		defaultValue: 1,
		min: 1,
		max: 99,
		onChange: action('onChange'),
	},
};

export const DecimalStep: Story = {
	args: {
		label: 'Zoom',
		defaultValue: 1,
		min: 0.5,
		max: 4,
		step: 0.25,
	},
};

export const Sizes: Story = {
	render: (args) => (
		<div style={{ display: 'flex', gap: 16, alignItems: 'flex-end' }}>
			<NumberInput {...args} size="small" label="Small" />
			<NumberInput {...args} size="medium" label="Medium" />
			<NumberInput {...args} size="large" label="Large" />
		</div>
	),
	args: { defaultValue: 10 },
};

export const Controlled: Story = {
	render: (args) => {
		const [value, setValue] = useState<number | null>(1998);
		return (
			<NumberInput
				{...args}
				label="Year"
				value={value}
				onChange={setValue}
				min={1980}
				max={2099}
			/>
		);
	},
};

export const Disabled: Story = {
	args: { label: 'Copies', defaultValue: 1, disabled: true },
};

export const ReadOnly: Story = {
	args: { label: 'Copies', defaultValue: 1, readOnly: true },
};
