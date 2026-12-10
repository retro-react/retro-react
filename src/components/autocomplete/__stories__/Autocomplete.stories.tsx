import { Meta, StoryFn } from '@storybook/react-vite';
import { Autocomplete } from '../index';

const suggestions = [
	'Bell-bottom jeans',
	'Vinyl records',
	'Polaroid cameras',
	'Disco balls',
	'Roller skates',
	'Jukeboxes',
	'Cassette tapes',
	'Tube televisions',
	'Rotary phones',
	'Typewriters',
];

export default {
	title: 'Form controls/Autocomplete',
	id: 'forms-autocomplete',
	component: Autocomplete,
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
			options: ['filled', 'outlined'],
			description: 'Visual style of the input.',
		},
		color: {
			control: { type: 'select' },
			options: [
				'primary',
				'secondary',
				'success',
				'error',
				'warn',
				'greyscale',
			],
			description:
				'Color scheme applied to the input and highlighted suggestion.',
		},
		size: {
			control: { type: 'radio' },
			options: ['small', 'medium', 'large'],
			description: 'Size of the input field.',
		},
		clearable: {
			control: 'boolean',
			description: 'Shows a clear (×) button when the input has a value.',
		},
		noResultsMessage: {
			control: 'text',
			description: 'Message shown when no suggestions match the input.',
		},
		disabled: {
			control: 'boolean',
			description: 'Disables the input.',
		},
		placeholder: {
			control: 'text',
			description: 'Placeholder text for the input.',
		},
	},
} as Meta<typeof Autocomplete>;

const Template: StoryFn<typeof Autocomplete> = (args) => (
	<div style={{ width: 300, minHeight: 400 }}>
		<Autocomplete {...args} />
	</div>
);

export const Default = Template.bind({});
Default.args = {
	suggestions,
	placeholder: 'Search retro items...',
	variant: 'filled',
	size: 'medium',
	clearable: true,
};

export const Outlined = Template.bind({});
Outlined.args = {
	...Default.args,
	variant: 'outlined',
};

export const Disabled = Template.bind({});
Disabled.args = {
	...Default.args,
	disabled: true,
	placeholder: 'Disabled',
};

export const Sizes: StoryFn<typeof Autocomplete> = () => (
	<div style={{ display: 'grid', gap: 12, width: 300, minHeight: 400 }}>
		<Autocomplete suggestions={suggestions} size="small" placeholder="Small" />
		<Autocomplete
			suggestions={suggestions}
			size="medium"
			placeholder="Medium"
		/>
		<Autocomplete suggestions={suggestions} size="large" placeholder="Large" />
	</div>
);

export const WithDefaultValue = Template.bind({});
WithDefaultValue.args = {
	...Default.args,
	defaultValue: 'Vinyl records',
};
WithDefaultValue.parameters = {
	docs: {
		description: {
			story:
				'The list stays closed until the user types or presses an arrow key.',
		},
	},
};

export const NotClearable = Template.bind({});
NotClearable.args = {
	...Default.args,
	defaultValue: 'Jukeboxes',
	clearable: false,
};
