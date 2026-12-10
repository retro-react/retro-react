import { Meta, StoryFn } from '@storybook/react-vite';
import React from 'react';
import { action } from 'storybook/actions';
import { Select } from '../index';

export default {
	title: 'Form controls/Select',
	id: 'forms-select',
	component: Select,
	decorators: [
		(Story) => (
			<div style={{ background: '#c0c0c0', padding: 16 }}>
				<Story />
			</div>
		),
	],
	argTypes: {
		variant: {
			options: ['classic', 'filled', 'outlined', 'terminal'],
			control: { type: 'radio' },
			description: 'Visual style of the dropdown.',
		},
		size: {
			options: ['small', 'medium', 'large'],
			control: { type: 'radio' },
		},
		label: { description: 'Label rendered above the select.' },
		required: { control: { type: 'boolean' } },
		disabled: { control: { type: 'boolean' } },
		errorMessage: {
			control: { type: 'text' },
			description: 'Error message displayed below the select.',
		},
		children: { control: false },
	},
} as Meta<typeof Select>;

const countries = (
	<>
		<option value="">Select a country...</option>
		<option value="us">United States</option>
		<option value="uk">United Kingdom</option>
		<option value="de">Germany</option>
		<option value="jp">Japan</option>
		<option value="br">Brazil</option>
	</>
);

const Template: StoryFn<typeof Select> = (args) => {
	const [value, setValue] = React.useState('');
	return (
		<div style={{ width: 280 }}>
			<Select
				{...args}
				value={value}
				onChange={(e) => {
					setValue(e.target.value);
					args.onChange?.(e);
				}}
			>
				{countries}
			</Select>
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	variant: 'classic',
	size: 'medium',
	label: 'Country',
	required: false,
	disabled: false,
	onChange: action('onChange'),
};

export const Variants: StoryFn<typeof Select> = () => (
	<div
		style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 320 }}
	>
		<Select variant="classic" label="Classic">
			{countries}
		</Select>
		<Select variant="filled" label="Filled">
			{countries}
		</Select>
		<Select variant="outlined" label="Outlined">
			{countries}
		</Select>
		{/* The terminal look is drawn for a dark screen, label included. */}
		<div style={{ background: '#000000', padding: 8 }}>
			<Select variant="terminal" label="Terminal">
				{countries}
			</Select>
		</div>
	</div>
);

export const Sizes: StoryFn<typeof Select> = () => (
	<div
		style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 320 }}
	>
		<Select size="small" label="Small">
			{countries}
		</Select>
		<Select size="medium" label="Medium">
			{countries}
		</Select>
		<Select size="large" label="Large">
			{countries}
		</Select>
	</div>
);

export const WithError = Template.bind({});
WithError.args = {
	variant: 'classic',
	label: 'Country',
	required: true,
	errorMessage: 'Please select a country.',
};

export const Disabled = Template.bind({});
Disabled.args = {
	variant: 'classic',
	label: 'Country',
	disabled: true,
};
