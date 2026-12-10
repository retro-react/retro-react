import type { Meta, StoryObj } from '@storybook/react-vite';
import { Menu, MenuItem, MenuSeparator } from '../index';

const meta: Meta<typeof Menu> = {
	title: 'Menus and dialogs/Menu',
	id: 'components-menu',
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

const FolderIcon = () => (
	<svg
		width="16"
		height="16"
		viewBox="0 0 16 16"
		shapeRendering="crispEdges"
		aria-hidden="true"
	>
		<path fill="#000" d="M1 3h5v1h8v10H1z" />
		<path fill="#ffff80" d="M2 4h3v1h8v8H2z" />
		<path fill="#808000" d="M2 12h11v1H2z" />
	</svg>
);

export const ItemParts: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'`shortcut` adds a key hint on the right, `checked` a check mark, `radio` with `checked` a bullet, `icon` a 16px picture, `mnemonic` an underlined access key and `submenu` an arrow and a nested menu. The glyphs take the text colour, so they follow the colour scheme and turn white on the highlight.',
			},
		},
	},
	render: () => (
		<div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
			<Menu aria-label="View">
				<MenuItem mnemonic="T" checked>
					Toolbar
				</MenuItem>
				<MenuItem mnemonic="S" checked={false}>
					Status Bar
				</MenuItem>
				<MenuSeparator />
				<MenuItem radio checked mnemonic="g">
					Large Icons
				</MenuItem>
				<MenuItem radio mnemonic="m">
					Small Icons
				</MenuItem>
				<MenuSeparator />
				<MenuItem submenu={<MenuItem>by Name</MenuItem>} mnemonic="I">
					Arrange Icons
				</MenuItem>
				<MenuItem shortcut="F5" mnemonic="R">
					Refresh
				</MenuItem>
				<MenuItem disabled checked submenu={<MenuItem>Never</MenuItem>}>
					Disabled
				</MenuItem>
			</Menu>
			<Menu aria-label="File">
				<MenuItem icon={<FolderIcon />} shortcut="Ctrl+O" mnemonic="O">
					Open...
				</MenuItem>
				<MenuItem shortcut="Ctrl+S" mnemonic="S">
					Save
				</MenuItem>
				<MenuItem checked>Read Only</MenuItem>
				<MenuSeparator />
				<MenuItem icon={<FolderIcon />} submenu={<MenuItem>a.txt</MenuItem>}>
					Recent Files
				</MenuItem>
			</Menu>
		</div>
	),
};
