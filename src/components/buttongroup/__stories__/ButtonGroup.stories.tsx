import type { Meta, StoryFn } from '@storybook/react-vite';
import { Button } from '../../../index';
import { ButtonGroup } from '../index';

const meta: Meta<typeof ButtonGroup> = {
	title: 'Form controls/ButtonGroup',
	id: 'components-buttongroup',
	component: ButtonGroup,
	decorators: [
		(Story) => (
			<div style={{ background: '#c0c0c0', padding: 16 }}>
				<Story />
			</div>
		),
	],
	argTypes: {
		size: {
			control: { type: 'radio' },
			options: ['small', 'medium', 'large'],
			description: 'Applied to all child buttons in the group.',
		},
		children: { control: { disable: true } },
	},
};

export default meta;

const Template: StoryFn = (args) => (
	<ButtonGroup {...args}>
		<Button>Save</Button>
		<Button>Edit</Button>
		<Button>Delete</Button>
	</ButtonGroup>
);

export const Default = Template.bind({});
Default.args = { size: 'medium' };

export const Outline: StoryFn = (args) => (
	<ButtonGroup {...args}>
		<Button variant="outline">Left</Button>
		<Button variant="outline">Center</Button>
		<Button variant="outline">Right</Button>
	</ButtonGroup>
);
Outline.args = { size: 'medium' };

export const Sizes: StoryFn = () => (
	<div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
		<ButtonGroup size="small">
			<Button>One</Button>
			<Button>Two</Button>
			<Button>Three</Button>
		</ButtonGroup>
		<ButtonGroup size="medium">
			<Button>One</Button>
			<Button>Two</Button>
			<Button>Three</Button>
		</ButtonGroup>
		<ButtonGroup size="large">
			<Button>One</Button>
			<Button>Two</Button>
			<Button>Three</Button>
		</ButtonGroup>
	</div>
);
