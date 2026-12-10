import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { action } from 'storybook/actions';
import { userEvent, within } from 'storybook/test';
import { MenuItem, MenuSeparator } from '../../menu';
import { Modal } from '../../modal';
import { TextArea } from '../../textarea';
import { Window } from '../../window';
import { Menubar, MenubarMenu } from '../index';

const meta: Meta<typeof Menubar> = {
	title: 'Menus and dialogs/Menubar',
	id: 'components-menubar',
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

const SaveIcon = () => (
	<svg
		width="16"
		height="16"
		viewBox="0 0 16 16"
		shapeRendering="crispEdges"
		aria-hidden="true"
	>
		<path fill="#000" d="M1 1h14v14H1z" />
		<path fill="#808080" d="M2 2h12v12H2z" />
		<path fill="#fff" d="M4 2h8v5H4z" />
		<path fill="#c0c0c0" d="M4 10h8v4H4z" />
		<path fill="#000" d="M9 11h2v2H9z" />
	</svg>
);

const OpenIcon = () => (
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

export const WithItemParts: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'Items with icons, shortcuts, check marks, a radio group, access keys and two levels of submenu. Hover or press Right on Zoom to open its submenu, and Left or Escape to close it.',
			},
		},
	},
	render: (args) => {
		const [statusBar, setStatusBar] = useState(true);
		const [wrap, setWrap] = useState(false);
		const [view, setView] = useState('details');
		const [zoom, setZoom] = useState(100);
		return (
			<Menubar {...args}>
				<MenubarMenu label="File" mnemonic="F">
					<MenuItem mnemonic="N" shortcut="Ctrl+N" onClick={() => pick('New')}>
						New
					</MenuItem>
					<MenuItem
						icon={<OpenIcon />}
						mnemonic="O"
						shortcut="Ctrl+O"
						onClick={() => pick('Open')}
					>
						Open...
					</MenuItem>
					<MenuItem
						icon={<SaveIcon />}
						mnemonic="S"
						shortcut="Ctrl+S"
						onClick={() => pick('Save')}
					>
						Save
					</MenuItem>
					<MenuItem mnemonic="A" onClick={() => pick('Save As')}>
						Save As...
					</MenuItem>
					<MenuSeparator />
					<MenuItem mnemonic="x" onClick={() => pick('Exit')}>
						Exit
					</MenuItem>
				</MenubarMenu>
				<MenubarMenu label="View" mnemonic="V">
					<MenuItem
						mnemonic="S"
						checked={statusBar}
						onClick={() => setStatusBar(!statusBar)}
					>
						Status Bar
					</MenuItem>
					<MenuItem mnemonic="W" checked={wrap} onClick={() => setWrap(!wrap)}>
						Word Wrap
					</MenuItem>
					<MenuSeparator />
					{['Large Icons', 'List', 'Details'].map((name) => (
						<MenuItem
							key={name}
							radio
							checked={view === name.toLowerCase()}
							onClick={() => setView(name.toLowerCase())}
						>
							{name}
						</MenuItem>
					))}
					<MenuSeparator />
					<MenuItem
						mnemonic="Z"
						submenu={
							<>
								{[50, 100, 200].map((level) => (
									<MenuItem
										key={level}
										radio
										checked={zoom === level}
										onClick={() => setZoom(level)}
									>
										{`${level}%`}
									</MenuItem>
								))}
								<MenuSeparator />
								<MenuItem
									submenu={
										<>
											<MenuItem onClick={() => pick('Fit width')}>
												Fit Width
											</MenuItem>
											<MenuItem onClick={() => pick('Fit page')}>
												Fit Page
											</MenuItem>
										</>
									}
								>
									Fit
								</MenuItem>
							</>
						}
					>
						Zoom
					</MenuItem>
					<MenuItem disabled submenu={<MenuItem>Unavailable</MenuItem>}>
						Toolbars
					</MenuItem>
				</MenubarMenu>
			</Menubar>
		);
	},
};

export const WithItemPartsOpen: Story = {
	...WithItemParts,
	parameters: {
		docs: {
			description: {
				story:
					'The same menubar, opened from the keyboard down to the second submenu.',
			},
		},
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await userEvent.click(canvas.getByRole('menuitem', { name: 'View' }));
		await userEvent.keyboard('{ArrowDown}{End}{ArrowRight}{End}{ArrowRight}');
	},
};

const ScopedWindow = ({ title, x }: { title: string; x: number }) => (
	<Window
		title={title}
		defaultPosition={{ x, y: 16 }}
		defaultSize={{ width: 240, height: 180 }}
		draggable={false}
		bounds={false}
	>
		<div style={{ margin: -8 }}>
			<Menubar mnemonicScope="window">
				<MenubarMenu label="File" mnemonic="F">
					<MenuItem onClick={() => pick(`${title}: New`)}>New</MenuItem>
					<MenuItem onClick={() => pick(`${title}: Open`)}>Open...</MenuItem>
				</MenubarMenu>
				<MenubarMenu label="Help" mnemonic="H">
					<MenuItem onClick={() => pick(`${title}: About`)}>About</MenuItem>
				</MenubarMenu>
			</Menubar>
			<TextArea
				aria-label={`${title} text`}
				rows={5}
				sx={{ display: 'block', width: '100%', resize: 'none' }}
			/>
		</div>
	</Window>
);

/**
 * Two windows with a menubar each. With `mnemonicScope="window"`, Alt+F
 * opens the File menu of the window that has focus. Without a scope every
 * menubar on the page answers Alt plus its letters.
 */
export const MnemonicsInTwoWindows: Story = {
	render: () => (
		<div
			style={{
				position: 'relative',
				// Makes the fixed windows position themselves inside this box.
				transform: 'translate(0)',
				height: 220,
			}}
		>
			<ScopedWindow title="Notes 1" x={16} />
			<ScopedWindow title="Notes 2" x={272} />
		</div>
	),
};
