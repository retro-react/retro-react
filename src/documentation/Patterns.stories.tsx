import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '../components/box';

const meta: Meta<typeof Box> = {
	title: 'Overview/Bevel patterns',
	id: 'overview-retro-design-patterns',
	tags: ['!autodocs'],
	component: Box,
	parameters: {
		controls: { hideNoControlsWarning: true, disable: true },
		docs: {
			description: {
				component:
					'The raised, sunken, flat and panel border styles used across retro-react, shown on the Box component.',
			},
		},
	},
	argTypes: {
		sx: {
			table: {
				disable: true,
			},
		},
	},
};

export default meta;
type Story = StoryObj<typeof Box>;

/**
 * Raised panel
 */
export const RaisedPanel: Story = {
	args: {
		variant: 'raised',
		children: 'Raised panel',
		style: { padding: '16px', margin: '8px' },
	},
	parameters: {
		docs: {
			description: {
				story:
					'The raised variant looks lifted off the surface, like a Windows button.',
			},
		},
	},
};

/**
 * Sunken panel
 */
export const SunkenPanel: Story = {
	args: {
		variant: 'sunken',
		children: 'Sunken panel',
		style: { padding: '16px', margin: '8px' },
	},
	parameters: {
		docs: {
			description: {
				story:
					'The sunken variant looks pressed into the surface, like a text field.',
			},
		},
	},
};

/**
 * Flat panel
 */
export const FlatPanel: Story = {
	args: {
		variant: 'flat',
		children: 'Flat panel',
		style: { padding: '16px', margin: '8px' },
	},
	parameters: {
		docs: {
			description: {
				story: 'The flat variant has a plain border and no bevel.',
			},
		},
	},
};

/**
 * Default panel
 */
export const PanelGroup: Story = {
	args: {
		variant: 'panel',
		children: 'Default panel',
		style: { padding: '16px', margin: '8px' },
	},
	parameters: {
		docs: {
			description: {
				story: 'The panel variant is the default grey container.',
			},
		},
	},
};
