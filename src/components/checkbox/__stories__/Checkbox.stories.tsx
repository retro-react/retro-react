import { Meta, StoryFn } from '@storybook/react-vite';
import React from 'react';
import { action } from 'storybook/actions';
import { Checkbox } from '../index';

export default {
	title: 'Form controls/Checkbox',
	id: 'forms-checkbox',
	component: Checkbox,
	decorators: [
		(Story) => (
			<div style={{ background: '#c0c0c0', padding: 16 }}>
				<Story />
			</div>
		),
	],
	argTypes: {
		color: {
			control: { type: 'select' },
			options: [
				'primary',
				'secondary',
				'success',
				'error',
				'warn',
				'greyscale',
				'greyscale-dark',
			],
			description: 'Color used for the checked state.',
		},
		label: {
			control: 'text',
			description: 'Optional label rendered next to the checkbox.',
		},
		checked: {
			control: 'boolean',
			description: 'Controlled checked state.',
		},
		indeterminate: {
			control: 'boolean',
			description: 'Renders the checkbox in an indeterminate state.',
		},
		disabled: {
			control: 'boolean',
			description: 'Disables interaction.',
		},
	},
} as Meta<typeof Checkbox>;

const Template: StoryFn<typeof Checkbox> = (args) => {
	const [checked, setChecked] = React.useState(args.checked ?? false);
	return (
		<Checkbox
			{...args}
			checked={checked}
			onChange={(e) => {
				setChecked(e.target.checked);
				action('changed')(e.target.checked);
			}}
		/>
	);
};

export const Default = Template.bind({});
Default.args = {
	color: 'primary',
	label: 'Accept terms and conditions',
};

export const Variants: StoryFn<typeof Checkbox> = () => (
	<div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
		<Checkbox color="primary" label="Primary" defaultChecked />
		<Checkbox color="secondary" label="Secondary" defaultChecked />
		<Checkbox color="success" label="Success" defaultChecked />
		<Checkbox color="warn" label="Warning" defaultChecked />
		<Checkbox color="error" label="Error" defaultChecked />
	</div>
);

export const States: StoryFn<typeof Checkbox> = () => (
	<div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
		<Checkbox label="Unchecked" />
		<Checkbox label="Checked" defaultChecked />
		<Checkbox label="Indeterminate" indeterminate />
		<Checkbox label="Disabled" disabled />
		<Checkbox label="Disabled & checked" disabled defaultChecked />
	</div>
);

export const WithoutLabel: StoryFn<typeof Checkbox> = () => (
	<div style={{ display: 'flex', gap: 8 }}>
		<Checkbox aria-label="Primary" color="primary" defaultChecked />
		<Checkbox aria-label="Success" color="success" defaultChecked />
		<Checkbox aria-label="Error" color="error" defaultChecked />
	</div>
);
