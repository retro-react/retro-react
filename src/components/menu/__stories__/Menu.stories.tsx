import type { Meta, StoryObj } from '@storybook/react-vite';
import { Menu, MenuItem, MenuSeparator } from '../index';

const meta: Meta<typeof Menu> = {
	title: 'Components/Menu',
	component: Menu,
};

export default meta;
type Story = StoryObj<typeof Menu>;

export const Default: Story = {
	render: () => (
		<Menu>
			<MenuItem>New Document</MenuItem>
			<MenuItem>Open File...</MenuItem>
			<MenuItem>Save</MenuItem>
			<MenuItem>Save As...</MenuItem>
			<MenuItem>Exit</MenuItem>
		</Menu>
	),
};

export const ContextMenu: Story = {
	render: () => (
		<Menu>
			<MenuItem>Cut</MenuItem>
			<MenuItem>Copy</MenuItem>
			<MenuItem>Paste</MenuItem>
			<MenuItem>Delete</MenuItem>
			<MenuItem>Properties</MenuItem>
		</Menu>
	),
};

export const WithHandlers: Story = {
	render: () => (
		<Menu>
			<MenuItem onClick={() => alert('New')}>New</MenuItem>
			<MenuItem onClick={() => alert('Open')}>Open...</MenuItem>
			<MenuItem onClick={() => alert('Save')}>Save</MenuItem>
		</Menu>
	),
};

export const GroupedWithSeparators: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'The menu draws no lines of its own. Place `MenuSeparator` between groups, as Windows menus do. `separators` puts a line between every pair of items instead.',
			},
		},
	},
	render: () => (
		<Menu aria-label="Edit">
			<MenuItem>Undo</MenuItem>
			<MenuSeparator />
			<MenuItem>Cut</MenuItem>
			<MenuItem>Copy</MenuItem>
			<MenuItem>Paste</MenuItem>
			<MenuSeparator />
			<MenuItem>Select All</MenuItem>
		</Menu>
	),
};

export const DisabledItems: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'Disabled items are greyed out, skipped by the arrow keys, Home and End, and do not run `onClick`.',
			},
		},
	},
	render: () => (
		<Menu aria-label="Edit">
			<MenuItem disabled>Undo</MenuItem>
			<MenuItem>Cut</MenuItem>
			<MenuItem>Copy</MenuItem>
			<MenuItem disabled>Paste</MenuItem>
		</Menu>
	),
};
