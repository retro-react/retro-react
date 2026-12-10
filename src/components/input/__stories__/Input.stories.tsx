import type { Meta, StoryObj } from '@storybook/react-vite';
import { action } from 'storybook/actions';
import { Autocomplete } from '../../autocomplete';
import { Button } from '../../button';
import { NumberInput } from '../../numberinput';
import { PasswordInput } from '../../passwordinput';
import { Select } from '../../select';
import { Input } from '../index';

const meta: Meta<typeof Input> = {
	title: 'Form controls/Input',
	id: 'forms-input',
	component: Input,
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
		},
		size: {
			control: { type: 'radio' },
			options: ['small', 'medium', 'large'],
		},
		label: { description: 'Optional label rendered above the input.' },
		helperText: {
			description: 'Optional helper text rendered below the input.',
		},
		error: {
			description:
				'Marks the input invalid and shows the helper text as an error message with a warning sign.',
		},
		multiline: {
			description:
				'When true, renders a textarea instead of an input. Use the `rows` prop to size it.',
		},
	},
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
	args: {
		placeholder: 'Enter your username',
		variant: 'classic',
		size: 'medium',
		sx: { width: 260 },
		onChange: action('onChange'),
	},
};

export const WithLabel: Story = {
	args: {
		label: 'Email address',
		helperText: "We'll never share your email.",
		placeholder: 'you@example.com',
		variant: 'classic',
		sx: { width: 260 },
	},
};

export const Error: Story = {
	args: {
		label: 'Password',
		type: 'password',
		error: true,
		helperText: 'Password must be at least 8 characters.',
		defaultValue: 'abc',
		variant: 'classic',
		sx: { width: 260 },
	},
};

export const Variants: Story = {
	render: () => (
		<div style={{ display: 'grid', gap: 12, width: 320 }}>
			<Input variant="classic" placeholder="Classic, sunken white" />
			<Input variant="filled" placeholder="Filled, raised grey" />
			<Input variant="outlined" placeholder="Outlined, flat border" />
			<Input variant="terminal" placeholder="Terminal, C:\> _" />
		</div>
	),
};

export const Multiline: Story = {
	args: {
		multiline: true,
		rows: 4,
		placeholder: 'Write a longer message...',
		variant: 'classic',
		sx: { width: 320 },
	},
};

export const Sizes: Story = {
	render: () => (
		<div style={{ display: 'grid', gap: 12, width: 320 }}>
			<Input variant="classic" size="small" placeholder="Small, 21px" />
			<Input variant="classic" size="medium" placeholder="Medium, 23px" />
			<Input variant="classic" size="large" placeholder="Large, 26px" />
		</div>
	),
};

export const Disabled: Story = {
	render: () => (
		<div style={{ display: 'grid', gap: 12, width: 320 }}>
			<Input
				aria-label="Classic"
				variant="classic"
				disabled
				defaultValue="Classic"
			/>
			<Input
				aria-label="Filled"
				variant="filled"
				disabled
				defaultValue="Filled"
			/>
			<Input
				aria-label="Outlined"
				variant="outlined"
				disabled
				defaultValue="Outlined"
			/>
			<Input
				aria-label="Terminal"
				variant="terminal"
				disabled
				defaultValue="Terminal"
			/>
		</div>
	),
};

export const ReadOnly: Story = {
	args: {
		label: 'Computer name',
		readOnly: true,
		defaultValue: 'DESKTOP-95',
		variant: 'classic',
		sx: { width: 260 },
	},
};

export const ReadOnlyWithSx: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'A background set through `sx` wins over the grey of a read-only field.',
			},
		},
	},
	args: {
		label: 'Computer name',
		readOnly: true,
		defaultValue: 'DESKTOP-95',
		sx: { width: 260, backgroundColor: '#ffffe1' },
	},
};

export const InARow: Story = {
	render: () => (
		<div style={{ display: 'grid', gap: 8 }}>
			{(['small', 'medium', 'large'] as const).map((size) => (
				<div
					key={size}
					style={{ display: 'flex', alignItems: 'center', gap: 6 }}
				>
					<Input
						aria-label={`Input, ${size}`}
						size={size}
						defaultValue="Input"
						sx={{ minWidth: 90, width: 90 }}
					/>
					<PasswordInput
						aria-label={`Password, ${size}`}
						size={size}
						defaultValue="secret"
						sx={{ input: { minWidth: 90, width: 90 } }}
					/>
					<Select
						aria-label={`Select, ${size}`}
						size={size}
						defaultValue="a"
						clearable={false}
						sx={{ select: { minWidth: 90 } }}
					>
						<option value="a">Select</option>
					</Select>
					<Autocomplete
						aria-label={`Autocomplete, ${size}`}
						size={size}
						defaultValue="Autocomplete"
						clearable={false}
						sx={{ input: { minWidth: 100, width: 100 } }}
					/>
					<NumberInput
						aria-label={`Number, ${size}`}
						size={size}
						defaultValue={95}
						sx={{ width: 60 }}
					/>
					<Button size={size}>Button</Button>
				</div>
			))}
		</div>
	),
	parameters: {
		docs: {
			description: {
				story:
					'Fields of one size share a height and a text baseline, so they line up when placed side by side.',
			},
		},
	},
};
