import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { action } from 'storybook/actions';
import { MenuItem, MenuSeparator } from '../../menu';
import { Modal } from '../../modal';
import { Menubar, MenubarMenu } from '../index';

const meta: Meta<typeof Menubar> = {
	title: 'Components/Menubar',
	component: Menubar,
	subcomponents: { MenubarMenu },
	parameters: { layout: 'fullscreen' },
	decorators: [
		(Story) => (
			<div style={{ minHeight: 280, background: '#ffffff' }}>
				<Story />
			</div>
		),
	],
};
export default meta;
type Story = StoryObj<typeof Menubar>;

const pick = action('pick');

export const Default: Story = {
	render: (args) => (
		<Menubar {...args}>
			<MenubarMenu label="File">
				<MenuItem onClick={() => pick('New')}>New</MenuItem>
				<MenuItem onClick={() => pick('Open')}>Open...</MenuItem>
				<MenuItem onClick={() => pick('Save')}>Save</MenuItem>
				<MenuItem disabled>Print...</MenuItem>
				<MenuSeparator />
				<MenuItem onClick={() => pick('Exit')}>Exit</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="Edit">
				<MenuItem disabled>Undo</MenuItem>
				<MenuItem onClick={() => pick('Cut')}>Cut</MenuItem>
				<MenuItem onClick={() => pick('Copy')}>Copy</MenuItem>
				<MenuItem onClick={() => pick('Paste')}>Paste</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="Search">
				<MenuItem onClick={() => pick('Find')}>Find...</MenuItem>
				<MenuItem onClick={() => pick('Find Next')}>Find Next</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="Help">
				<MenuItem onClick={() => pick('Help Topics')}>Help Topics</MenuItem>
				<MenuItem onClick={() => pick('About')}>About Notepad</MenuItem>
			</MenubarMenu>
		</Menubar>
	),
};

export const WithMnemonics: Story = {
	render: (args) => (
		<Menubar {...args}>
			<MenubarMenu label="File" mnemonic="F">
				<MenuItem onClick={() => pick('New')}>New</MenuItem>
				<MenuItem onClick={() => pick('Open')}>Open...</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="Edit" mnemonic="E">
				<MenuItem onClick={() => pick('Cut')}>Cut</MenuItem>
				<MenuItem onClick={() => pick('Copy')}>Copy</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="Format" mnemonic="o">
				<MenuItem onClick={() => pick('Word Wrap')}>Word Wrap</MenuItem>
				<MenuItem onClick={() => pick('Font')}>Font...</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="Help" mnemonic="H">
				<MenuItem onClick={() => pick('About')}>About Notepad</MenuItem>
			</MenubarMenu>
		</Menubar>
	),
};

export const OpenByDefault: Story = {
	render: (args) => (
		<Menubar {...args}>
			<MenubarMenu label="File" mnemonic="F" defaultOpen>
				<MenuItem onClick={() => pick('New')}>New</MenuItem>
				<MenuItem onClick={() => pick('Open')}>Open...</MenuItem>
				<MenuItem onClick={() => pick('Save')}>Save</MenuItem>
				<MenuItem disabled>Print...</MenuItem>
				<MenuSeparator />
				<MenuItem onClick={() => pick('Exit')}>Exit</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="Edit" mnemonic="E">
				<MenuItem onClick={() => pick('Cut')}>Cut</MenuItem>
				<MenuItem onClick={() => pick('Copy')}>Copy</MenuItem>
			</MenubarMenu>
		</Menubar>
	),
};

export const DisabledMenu: Story = {
	render: (args) => (
		<Menubar {...args}>
			<MenubarMenu label="File">
				<MenuItem onClick={() => pick('New')}>New</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="Edit" disabled>
				<MenuItem>Cut</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="Help">
				<MenuItem onClick={() => pick('About')}>About Notepad</MenuItem>
			</MenubarMenu>
		</Menubar>
	),
};

const MenubarInModal = () => {
	const [open, setOpen] = useState(true);
	return (
		<div style={{ padding: 16 }}>
			<button type="button" onClick={() => setOpen(true)}>
				Open dialog
			</button>
			<Modal open={open} onClose={() => setOpen(false)} title="Notepad">
				<Menubar>
					<MenubarMenu label="File" mnemonic="F">
						<MenuItem onClick={() => pick('New')}>New</MenuItem>
						<MenuItem onClick={() => pick('Open')}>Open...</MenuItem>
						<MenuSeparator />
						<MenuItem onClick={() => setOpen(false)}>Exit</MenuItem>
					</MenubarMenu>
					<MenubarMenu label="Edit" mnemonic="E">
						<MenuItem onClick={() => pick('Cut')}>Cut</MenuItem>
						<MenuItem onClick={() => pick('Copy')}>Copy</MenuItem>
					</MenubarMenu>
				</Menubar>
				<p style={{ margin: '12px 4px' }}>
					Escape closes an open menu first, then the dialog.
				</p>
			</Modal>
		</div>
	);
};

export const InsideModal: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'The dropdown opens under its entry inside a Modal, which is a transformed element, and Escape closes the menu before the dialog.',
			},
		},
	},
	render: () => <MenubarInModal />,
};
