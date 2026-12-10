import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ToggleButton, ToggleButtonGroup } from '../index';

const meta: Meta<typeof ToggleButtonGroup> = {
	title: 'Form controls/ToggleButtonGroup',
	id: 'components-togglebuttongroup',
	component: ToggleButtonGroup,
	decorators: [
		(Story) => (
			<div style={{ background: '#c0c0c0', padding: 16 }}>
				<Story />
			</div>
		),
	],
	parameters: {
		docs: {
			description: {
				component:
					'A group of toggle buttons used to pick one or many values from a small fixed set, similar to a segmented control.',
			},
		},
	},
	argTypes: {
		children: { control: { disable: true } },
		size: {
			control: 'inline-radio',
			options: ['small', 'medium', 'large'],
			description: 'Size of each toggle button in the group.',
		},
		value: { control: { disable: true } },
		onValueChange: { control: { disable: true } },
		multiple: {
			control: 'boolean',
			description:
				'Allow more than one option to be selected at the same time.',
		},
		color: {
			control: 'select',
			options: [
				'primary',
				'secondary',
				'success',
				'error',
				'warn',
				'greyscale',
				'greyscale-dark',
			],
		},
	},
};

export default meta;
type Story = StoryObj<typeof ToggleButtonGroup>;

export const Default: Story = {
	args: {
		size: 'medium',
		color: 'greyscale',
		multiple: false,
	},
	render: (args) => (
		<ToggleButtonGroup {...args}>
			<ToggleButton value="left">Left</ToggleButton>
			<ToggleButton value="center">Center</ToggleButton>
			<ToggleButton value="right">Right</ToggleButton>
		</ToggleButtonGroup>
	),
};

export const Multiple: Story = {
	args: {
		size: 'medium',
		color: 'primary',
		multiple: true,
	},
	render: (args) => (
		<ToggleButtonGroup {...args}>
			<ToggleButton value="bold">B</ToggleButton>
			<ToggleButton value="italic">I</ToggleButton>
			<ToggleButton value="underline">U</ToggleButton>
		</ToggleButtonGroup>
	),
};

export const Sizes: Story = {
	render: () => (
		<div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
			<ToggleButtonGroup size="small">
				<ToggleButton value="a">A</ToggleButton>
				<ToggleButton value="b">B</ToggleButton>
				<ToggleButton value="c">C</ToggleButton>
			</ToggleButtonGroup>
			<ToggleButtonGroup size="medium">
				<ToggleButton value="a">A</ToggleButton>
				<ToggleButton value="b">B</ToggleButton>
				<ToggleButton value="c">C</ToggleButton>
			</ToggleButtonGroup>
			<ToggleButtonGroup size="large">
				<ToggleButton value="a">A</ToggleButton>
				<ToggleButton value="b">B</ToggleButton>
				<ToggleButton value="c">C</ToggleButton>
			</ToggleButtonGroup>
		</div>
	),
};

export const Controlled: Story = {
	render: () => {
		const [value, setValue] = useState<string[]>(['left']);
		return (
			<div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
				<ToggleButtonGroup
					value={value}
					onValueChange={setValue}
					aria-label="Text alignment"
				>
					<ToggleButton value="left">Left</ToggleButton>
					<ToggleButton value="center">Center</ToggleButton>
					<ToggleButton value="right">Right</ToggleButton>
				</ToggleButtonGroup>
				<span>Selected: {value.join(', ')}</span>
			</div>
		);
	},
};

export const Disabled: Story = {
	render: () => (
		<ToggleButtonGroup value={['a']}>
			<ToggleButton value="a" disabled>
				A
			</ToggleButton>
			<ToggleButton value="b" disabled>
				B
			</ToggleButton>
			<ToggleButton value="c">C</ToggleButton>
		</ToggleButtonGroup>
	),
};
