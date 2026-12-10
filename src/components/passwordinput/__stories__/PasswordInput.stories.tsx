import { Meta, StoryFn } from '@storybook/react-vite';
import React from 'react';
import { PasswordInput } from '../PasswordInput';

export default {
	title: 'Form controls/PasswordInput',
	id: 'forms-passwordinput',
	component: PasswordInput,
	decorators: [
		(Story) => (
			<div style={{ background: '#c0c0c0', padding: 16 }}>
				<Story />
			</div>
		),
	],
	argTypes: {
		variant: {
			control: { type: 'radio' },
			options: ['classic', 'filled', 'outlined', 'terminal'],
			description: 'Visual style of the input.',
		},
		size: {
			control: { type: 'radio' },
			options: ['small', 'medium', 'large'],
			description: 'Preset size, or any CSS font-size string.',
		},
		showToggle: {
			control: { type: 'boolean' },
			description: 'Show the show/hide password toggle button.',
		},
		disabled: { control: { type: 'boolean' } },
		placeholder: { control: { type: 'text' } },
		children: { control: false },
	},
} as Meta<typeof PasswordInput>;

const Template: StoryFn<typeof PasswordInput> = (args) => {
	const [value, setValue] = React.useState('');
	return <PasswordInput {...args} value={value} onPasswordChange={setValue} />;
};

export const Default = Template.bind({});
Default.args = {
	variant: 'classic',
	size: 'medium',
	showToggle: true,
	placeholder: 'Enter password...',
};

export const Variants: StoryFn<typeof PasswordInput> = () => (
	<div
		style={{
			display: 'flex',
			flexDirection: 'column',
			gap: '1rem',
			maxWidth: 320,
		}}
	>
		<PasswordInput variant="classic" placeholder="Classic (sunken white)" />
		<PasswordInput variant="filled" placeholder="Filled (raised grey)" />
		<PasswordInput variant="outlined" placeholder="Outlined (flat)" />
		<PasswordInput variant="terminal" placeholder="terminal:// passphrase" />
	</div>
);

export const Sizes: StoryFn<typeof PasswordInput> = () => (
	<div
		style={{
			display: 'flex',
			flexDirection: 'column',
			gap: '1rem',
			maxWidth: 320,
		}}
	>
		<PasswordInput size="small" placeholder="Small" />
		<PasswordInput size="medium" placeholder="Medium" />
		<PasswordInput size="large" placeholder="Large" />
	</div>
);

export const Disabled = Template.bind({});
Disabled.args = {
	variant: 'classic',
	disabled: true,
	placeholder: 'Disabled',
};

export const WithoutToggle = Template.bind({});
WithoutToggle.args = {
	variant: 'classic',
	showToggle: false,
	placeholder: 'No visibility toggle',
};
