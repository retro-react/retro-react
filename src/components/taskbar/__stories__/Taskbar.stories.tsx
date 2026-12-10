import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { action } from 'storybook/actions';
import { userEvent, within } from 'storybook/test';
import { DesktopIcon } from '../../desktopicon';
import { ListView } from '../../listview';
import { MenuItem } from '../../menu';
import { StatusBar, StatusBarField } from '../../statusbar';
import { Toolbar, ToolbarButton, ToolbarSeparator } from '../../toolbar';
import { Window } from '../../window';
import {
	StartButton,
	StartMenu,
	StartMenuItem,
	StartMenuSeparator,
	Taskbar,
	TaskbarButton,
	TaskbarClock,
	TaskbarTray,
} from '../index';
import {
	BinIcon,
	ComputerIcon,
	DocumentIcon,
	FindIcon,
	FolderIcon,
	HelpIcon,
	NotepadIcon,
	RunIcon,
	SettingsIcon,
} from './icons';

const meta: Meta<typeof Taskbar> = {
	title: 'Desktop shell/Taskbar',
	id: 'components-taskbar',
	component: Taskbar,
	parameters: {
		layout: 'fullscreen',
		// These stories fill the viewport, so the Docs page shows them in
		// fixed-height frames.
		docs: { story: { inline: false, height: '480px' } },
	},
};
export default meta;
type Story = StoryObj<typeof Taskbar>;

// A fixed time keeps the stories and screenshots stable.
const FOUR_TWENTY = new Date(1998, 5, 25, 16, 20);

const Stage = ({
	children,
	height = 360,
}: {
	children: React.ReactNode;
	height?: number | string;
}) => (
	<div
		style={{
			position: 'relative',
			height,
			background: '#008080',
			overflow: 'hidden',
		}}
	>
		{children}
	</div>
);

const menuItems = (
	<>
		<StartMenuItem icon={<FolderIcon />}>Programs</StartMenuItem>
		<StartMenuItem icon={<DocumentIcon />}>Documents</StartMenuItem>
		<StartMenuItem icon={<SettingsIcon />}>Settings</StartMenuItem>
		<StartMenuItem icon={<FindIcon />}>Find</StartMenuItem>
		<StartMenuItem icon={<HelpIcon />}>Help</StartMenuItem>
		<StartMenuItem icon={<RunIcon />}>Run...</StartMenuItem>
		<StartMenuSeparator />
		<StartMenuItem icon={<ComputerIcon screen="#000" />}>
			Shut Down...
		</StartMenuItem>
	</>
);

export const Default: Story = {
	args: { position: 'absolute' },
	render: (args) => (
		<Stage>
			<Taskbar {...args}>
				<StartMenu banner="retro-react">{menuItems}</StartMenu>
				<TaskbarButton icon={<ComputerIcon size={16} />} active>
					My Computer
				</TaskbarButton>
				<TaskbarButton icon={<NotepadIcon size={16} />}>
					Untitled - Notepad
				</TaskbarButton>
				<TaskbarTray>
					<TaskbarClock date={FOUR_TWENTY} />
				</TaskbarTray>
			</Taskbar>
		</Stage>
	),
};

export const StartMenuOpen: Story = {
	args: { position: 'absolute' },
	render: (args) => (
		<Stage height={420}>
			<Taskbar {...args}>
				<StartMenu banner="retro-react" defaultOpen>
					{menuItems}
				</StartMenu>
				<TaskbarTray>
					<TaskbarClock date={FOUR_TWENTY} />
				</TaskbarTray>
			</Taskbar>
		</Stage>
	),
};

export const StartMenuWithoutBanner: Story = {
	args: { position: 'absolute' },
	render: (args) => (
		<Stage>
			<Taskbar {...args}>
				<StartMenu defaultOpen>
					<StartMenuItem icon={<FolderIcon />}>Programs</StartMenuItem>
					<StartMenuItem icon={<DocumentIcon />} disabled>
						Documents
					</StartMenuItem>
					<StartMenuSeparator />
					<StartMenuItem icon={<RunIcon />}>Run...</StartMenuItem>
				</StartMenu>
			</Taskbar>
		</Stage>
	),
};

export const ControlledStartMenu: Story = {
	args: { position: 'absolute' },
	render: (args) => {
		const [open, setOpen] = useState(false);
		const [last, setLast] = useState('nothing yet');
		return (
			<Stage>
				<Taskbar {...args}>
					<StartMenu banner="retro-react" open={open} onOpenChange={setOpen}>
						<StartMenuItem icon={<RunIcon />} onClick={() => setLast('Run...')}>
							Run...
						</StartMenuItem>
						<StartMenuItem icon={<HelpIcon />} onClick={() => setLast('Help')}>
							Help
						</StartMenuItem>
					</StartMenu>
					<TaskbarTray>
						Menu is {open ? 'open' : 'closed'}, last picked: {last}
					</TaskbarTray>
				</Taskbar>
			</Stage>
		);
	},
};

export const StartButtonOnly: Story = {
	args: { position: 'absolute' },
	render: (args) => (
		<Stage height={120}>
			<Taskbar {...args}>
				<StartButton />
				<StartButton icon={<ComputerIcon size={16} />}>Go</StartButton>
				<StartButton disabled />
			</Taskbar>
		</Stage>
	),
};

export const ManyWindows: Story = {
	args: { position: 'absolute' },
	render: (args) => {
		const titles = [
			'My Computer',
			'Untitled - Notepad',
			'A very long document title that does not fit - WordPad',
			'Control Panel',
			'Recycle Bin',
			'Exploring - C:\\',
		];
		const [active, setActive] = useState(titles[2]);
		return (
			<Stage height={120}>
				<Taskbar {...args}>
					<StartMenu>{menuItems}</StartMenu>
					{titles.map((title) => (
						<TaskbarButton
							key={title}
							icon={<FolderIcon size={16} />}
							active={title === active}
							onClick={() => setActive(title)}
						>
							{title}
						</TaskbarButton>
					))}
					<TaskbarTray>
						<TaskbarClock date={FOUR_TWENTY} />
					</TaskbarTray>
				</Taskbar>
			</Stage>
		);
	},
};

export const LiveClock: Story = {
	args: { position: 'absolute' },
	render: (args) => (
		<Stage height={120}>
			<Taskbar {...args}>
				<StartButton />
				<TaskbarTray>
					<TaskbarClock />
				</TaskbarTray>
			</Taskbar>
		</Stage>
	),
};

const drives = [
	{ id: 'floppy', label: '3½ Floppy (A:)', icon: <DocumentIcon /> },
	{ id: 'c', label: 'System (C:)', icon: <ComputerIcon /> },
	{ id: 'd', label: 'Games (D:)', icon: <FolderIcon /> },
	{ id: 'settings', label: 'Control Panel', icon: <SettingsIcon /> },
	{ id: 'docs', label: 'My Documents', icon: <FolderIcon /> },
	{ id: 'bin', label: 'Recycle Bin', icon: <BinIcon /> },
];

const shortcuts = [
	{ id: 'computer', label: 'My Computer', icon: <ComputerIcon /> },
	{ id: 'documents', label: 'My Documents', icon: <FolderIcon /> },
	{ id: 'notepad', label: 'Notepad', icon: <NotepadIcon /> },
	{ id: 'bin', label: 'Recycle Bin', icon: <BinIcon /> },
];

const DesktopScene = () => {
	const [active, setActive] = useState('computer');
	const [selectedIds, setSelectedIds] = useState(['c']);
	const selectedDrive = drives.find((drive) => drive.id === selectedIds[0]);

	return (
		<Stage height="100vh">
			<div
				style={{
					position: 'absolute',
					top: 16,
					left: 12,
					display: 'flex',
					flexDirection: 'column',
					gap: 20,
				}}
			>
				{shortcuts.map((shortcut) => (
					<DesktopIcon
						key={shortcut.id}
						icon={shortcut.icon}
						label={shortcut.label}
						defaultSelected={shortcut.id === 'documents'}
					/>
				))}
			</div>

			<Window
				title="Untitled - Notepad"
				icon={<NotepadIcon size={16} />}
				defaultPosition={{ x: 800, y: 150 }}
				defaultSize={{ width: 420, height: 320 }}
				active={active === 'notepad'}
				onActivate={() => setActive('notepad')}
			>
				<textarea
					aria-label="Notepad text"
					defaultValue={
						'retro-react\n\nWindows 95 style components for React.\n\n- Taskbar and Start menu\n- Desktop icons\n- Toolbar, status bar and list view'
					}
					style={{
						display: 'block',
						boxSizing: 'border-box',
						width: 'calc(100% + 16px)',
						height: 'calc(100% + 16px)',
						margin: -8,
						padding: 4,
						border: '1px solid',
						borderColor: '#808080 #fff #fff #808080',
						boxShadow: 'inset 1px 1px 0 #000, inset -1px -1px 0 #dfdfdf',
						borderRadius: 0,
						background: '#fff',
						font: '13px "Courier New", monospace',
						resize: 'none',
					}}
				/>
			</Window>

			<Window
				title="My Computer"
				icon={<ComputerIcon size={16} />}
				defaultPosition={{ x: 250, y: 60 }}
				defaultSize={{ width: 520, height: 360 }}
				active={active === 'computer'}
				onActivate={() => setActive('computer')}
			>
				<div
					style={{
						display: 'flex',
						flexDirection: 'column',
						height: 'calc(100% + 16px)',
						margin: -8,
					}}
				>
					<Toolbar aria-label="Navigation">
						<ToolbarButton>Back</ToolbarButton>
						<ToolbarButton disabled>Forward</ToolbarButton>
						<ToolbarButton>Up</ToolbarButton>
						<ToolbarSeparator />
						<ToolbarButton>Cut</ToolbarButton>
						<ToolbarButton>Copy</ToolbarButton>
						<ToolbarButton>Paste</ToolbarButton>
						<ToolbarSeparator />
						<ToolbarButton active>Large Icons</ToolbarButton>
						<ToolbarButton>Details</ToolbarButton>
					</Toolbar>
					<ListView
						aria-label="My Computer"
						items={drives}
						selectedIds={selectedIds}
						onSelectionChange={setSelectedIds}
						sx={{ flex: 1, minHeight: 0 }}
					/>
					<StatusBar sizeGrip>
						<StatusBarField grow>
							{selectedIds.length} object(s) selected
						</StatusBarField>
						<StatusBarField sx={{ width: 160 }}>
							{selectedDrive?.label}
						</StatusBarField>
					</StatusBar>
				</div>
			</Window>

			<Taskbar position="absolute">
				<StartMenu banner="retro-react" defaultOpen>
					{menuItems}
				</StartMenu>
				<TaskbarButton
					icon={<ComputerIcon size={16} />}
					active={active === 'computer'}
					onClick={() => setActive('computer')}
				>
					My Computer
				</TaskbarButton>
				<TaskbarButton
					icon={<NotepadIcon size={16} />}
					active={active === 'notepad'}
					onClick={() => setActive('notepad')}
				>
					Untitled - Notepad
				</TaskbarButton>
				<TaskbarTray>
					<TaskbarClock date={FOUR_TWENTY} />
				</TaskbarTray>
			</Taskbar>
		</Stage>
	);
};

/**
 * Taskbar, Start menu, desktop icons and windows put together.
 */
export const Desktop: Story = {
	render: () => <DesktopScene />,
};

const start = action('start');
const pickProgram = (name: string) => () => start(name);

const programs = (
	<>
		<MenuItem
			icon={<FolderIcon size={16} />}
			submenu={
				<>
					<MenuItem
						icon={<NotepadIcon size={16} />}
						onClick={pickProgram('Notepad')}
					>
						Notepad
					</MenuItem>
					<MenuItem
						icon={<DocumentIcon size={16} />}
						onClick={pickProgram('WordPad')}
					>
						WordPad
					</MenuItem>
				</>
			}
		>
			Accessories
		</MenuItem>
		<MenuItem
			icon={<FolderIcon size={16} />}
			submenu={<MenuItem>Solitaire</MenuItem>}
		>
			Games
		</MenuItem>
		<MenuItem icon={<FindIcon size={16} />} onClick={pickProgram('Explorer')}>
			Explorer
		</MenuItem>
	</>
);

const startMenuWithSubmenus = (
	<>
		<StartMenuItem icon={<FolderIcon />} submenu={programs}>
			Programs
		</StartMenuItem>
		<StartMenuItem
			icon={<SettingsIcon />}
			submenu={
				<>
					<MenuItem icon={<SettingsIcon size={16} />}>Control Panel</MenuItem>
					<MenuItem icon={<ComputerIcon size={16} />}>Printers</MenuItem>
				</>
			}
		>
			Settings
		</StartMenuItem>
		<StartMenuItem icon={<HelpIcon />}>Help</StartMenuItem>
		<StartMenuItem icon={<RunIcon />}>Run...</StartMenuItem>
		<StartMenuSeparator />
		<StartMenuItem icon={<ComputerIcon screen="#000" />}>
			Shut Down...
		</StartMenuItem>
	</>
);

export const StartMenuWithSubmenus: Story = {
	args: { position: 'absolute' },
	parameters: {
		docs: {
			description: {
				story:
					'Programs and Settings open submenus of `MenuItem`s with 16px icons. Hover an entry or press Right to open its submenu, and Left or Escape to close it. Choosing an item in any submenu closes the Start menu.',
			},
		},
	},
	render: (args) => (
		<Stage height={420}>
			<Taskbar {...args}>
				<StartMenu banner="retro-react">{startMenuWithSubmenus}</StartMenu>
				<TaskbarTray>
					<TaskbarClock date={FOUR_TWENTY} />
				</TaskbarTray>
			</Taskbar>
		</Stage>
	),
};

export const StartMenuWithSubmenusOpen: Story = {
	...StartMenuWithSubmenus,
	parameters: {
		docs: {
			description: {
				story:
					'The same Start menu, opened from the keyboard down to Accessories.',
			},
		},
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		canvas.getByRole('button', { name: 'Start' }).focus();
		await userEvent.keyboard('{ArrowDown}{ArrowRight}{ArrowRight}');
	},
};
