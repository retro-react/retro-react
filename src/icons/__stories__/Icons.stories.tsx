import type { Meta, StoryObj } from '@storybook/react-vite';
import { DesktopIcon } from '../../components/desktopicon';
import {
	StartMenu,
	StartMenuItem,
	StartMenuSeparator,
	Taskbar,
	TaskbarButton,
	TaskbarClock,
	TaskbarTray,
} from '../../components/taskbar';
import {
	Toolbar,
	ToolbarButton,
	ToolbarSeparator,
} from '../../components/toolbar';
import { Tree } from '../../components/tree';
import * as actions from '../actions';
import * as apps from '../apps';
import type { IconComponent } from '../createIcon';
import * as files from '../files';
import {
	ComputerIcon,
	CopyIcon,
	CutIcon,
	DocumentIcon,
	FindIcon,
	FolderIcon,
	FolderOpenIcon,
	HelpIcon,
	ImageFileIcon,
	NetworkIcon,
	NewIcon,
	NotepadIcon,
	OpenIcon,
	PasteIcon,
	PowerIcon,
	ProgramIcon,
	PropertiesIcon,
	RecycleBinFullIcon,
	RedoIcon,
	SaveIcon,
	SettingsIcon,
	ShortcutIcon,
	TerminalIcon,
	TextFileIcon,
	UndoIcon,
} from '../index';
import * as media from '../media';
import * as status from '../status';

// The name-to-component map lives here, not in the package entry, so the
// package stays tree-shakable.
const pick = (mod: Record<string, unknown>) =>
	Object.entries(mod).filter(
		(entry): entry is [string, IconComponent] =>
			entry[0].endsWith('Icon') && typeof entry[1] === 'object',
	);

const GROUPS: [string, [string, IconComponent][]][] = [
	['Files and devices', pick(files)],
	['Actions', pick(actions)],
	['Status and dialogs', pick(status)],
	['Media', pick(media)],
	['Applications', pick(apps)],
];

interface GalleryArgs {
	/** Multiplies every size, so 4 draws the 16px icons at 64px. */
	zoom: number;
}

const meta: Meta<GalleryArgs> = {
	title: 'Overview/Icons',
	id: 'icons',
	tags: ['!autodocs'],
	args: { zoom: 1 },
	argTypes: {
		zoom: { control: { type: 'select' }, options: [1, 2, 3, 4] },
	},
};
export default meta;
type Story = StoryObj<GalleryArgs>;

const Swatch = ({
	bg,
	children,
}: {
	bg: string;
	children: React.ReactNode;
}) => (
	<span
		style={{
			display: 'inline-flex',
			alignItems: 'center',
			justifyContent: 'center',
			padding: 4,
			background: bg,
			color: '#000',
		}}
	>
		{children}
	</span>
);

const Gallery = ({ zoom }: GalleryArgs) => (
	<div
		style={{
			padding: 12,
			background: '#c0c0c0',
			fontFamily: 'sans-serif',
			fontSize: 11,
		}}
	>
		{GROUPS.map(([group, icons]) => (
			<section key={group} style={{ marginBottom: 16 }}>
				<h2 style={{ fontSize: 13, margin: '0 0 8px' }}>{group}</h2>
				<div
					style={{
						display: 'grid',
						gridTemplateColumns: `repeat(auto-fill, minmax(${120 + 48 * (zoom - 1) * 2}px, 1fr))`,
						gap: 8,
					}}
				>
					{icons.map(([name, Icon]) => (
						<figure
							key={name}
							style={{ margin: 0, display: 'grid', gap: 2 }}
							data-icon={name}
						>
							<div style={{ display: 'flex', alignItems: 'end' }}>
								<Swatch bg="#c0c0c0">
									<Icon size={16 * zoom} />
								</Swatch>
								<Swatch bg="#ffffff">
									<Icon size={16 * zoom} />
								</Swatch>
								<Swatch bg="#c0c0c0">
									<Icon size={32 * zoom} />
								</Swatch>
								<Swatch bg="#ffffff">
									<Icon size={32 * zoom} />
								</Swatch>
							</div>
							<figcaption>
								{name}
								{Icon.sizes.includes(32) ? '' : ' (32 scaled from 16)'}
							</figcaption>
						</figure>
					))}
				</div>
			</section>
		))}
	</div>
);

/**
 * Every icon at 16 and 32 pixels on the grey face colour and on white. Icons
 * without their own 32 pixel drawing show the 16 pixel one at twice the size.
 */
export const All: Story = {
	render: (args) => <Gallery {...args} />,
};

/** The same gallery at four times the size, for checking single pixels. */
export const Magnified: Story = {
	args: { zoom: 4 },
	render: (args) => <Gallery {...args} />,
};

const tree = [
	{
		label: 'My Computer',
		icon: <ComputerIcon />,
		children: [
			{
				label: 'Documents',
				icon: <FolderIcon />,
				expandedIcon: <FolderOpenIcon />,
				children: [
					{ label: 'letter.txt', icon: <TextFileIcon /> },
					{ label: 'report.doc', icon: <DocumentIcon /> },
					{ label: 'photo.bmp', icon: <ImageFileIcon /> },
				],
			},
			{
				label: 'Programs',
				icon: <FolderIcon />,
				expandedIcon: <FolderOpenIcon />,
				collapsed: true,
				children: [{ label: 'setup.exe', icon: <ProgramIcon /> }],
			},
		],
	},
];

/**
 * The icons inside the library's components: a toolbar, a tree, desktop
 * icons with a shortcut overlay, and a Start menu.
 */
export const InUse: Story = {
	parameters: { layout: 'fullscreen' },
	render: () => (
		<div
			style={{ background: '#c0c0c0', padding: 12, display: 'grid', gap: 12 }}
		>
			<Toolbar aria-label="Standard">
				<ToolbarButton aria-label="New">
					<NewIcon />
				</ToolbarButton>
				<ToolbarButton aria-label="Open">
					<OpenIcon />
				</ToolbarButton>
				<ToolbarButton aria-label="Save">
					<SaveIcon />
				</ToolbarButton>
				<ToolbarSeparator />
				<ToolbarButton aria-label="Cut">
					<CutIcon />
				</ToolbarButton>
				<ToolbarButton aria-label="Copy">
					<CopyIcon />
				</ToolbarButton>
				<ToolbarButton aria-label="Paste">
					<PasteIcon />
				</ToolbarButton>
				<ToolbarSeparator />
				<ToolbarButton aria-label="Undo">
					<UndoIcon />
				</ToolbarButton>
				<ToolbarButton aria-label="Redo" disabled>
					<RedoIcon />
				</ToolbarButton>
				<ToolbarSeparator />
				<ToolbarButton aria-label="Find">
					<FindIcon />
				</ToolbarButton>
				<ToolbarButton aria-label="Properties">
					<PropertiesIcon />
				</ToolbarButton>
			</Toolbar>

			<div style={{ display: 'flex', gap: 12, alignItems: 'start' }}>
				<div style={{ background: '#fff', padding: 4, width: 200 }}>
					<Tree data={tree} />
				</div>
				<div
					style={{
						background: '#008080',
						padding: 8,
						display: 'flex',
						gap: 8,
						alignItems: 'start',
					}}
				>
					<DesktopIcon icon={<ComputerIcon size={32} />} label="My Computer" />
					<DesktopIcon icon={<NetworkIcon size={32} />} label="Network" />
					<DesktopIcon
						icon={<RecycleBinFullIcon size={32} />}
						label="Recycle Bin"
					/>
					<DesktopIcon
						icon={
							<span style={{ position: 'relative', display: 'inline-flex' }}>
								<NotepadIcon size={32} />
								<ShortcutIcon
									size={32}
									style={{ position: 'absolute', left: 0, top: 0 }}
								/>
							</span>
						}
						label="Shortcut to Notepad"
					/>
				</div>
			</div>

			<div style={{ position: 'relative', height: 380, background: '#008080' }}>
				<Taskbar position="absolute">
					<StartMenu banner="retro-react" defaultOpen>
						<StartMenuItem icon={<FolderIcon size={32} />}>
							Programs
						</StartMenuItem>
						<StartMenuItem icon={<DocumentIcon size={32} />}>
							Documents
						</StartMenuItem>
						<StartMenuItem icon={<SettingsIcon size={32} />}>
							Settings
						</StartMenuItem>
						<StartMenuItem icon={<FindIcon size={32} />}>Find</StartMenuItem>
						<StartMenuItem icon={<HelpIcon size={32} />}>Help</StartMenuItem>
						<StartMenuItem icon={<TerminalIcon size={32} />}>
							Run...
						</StartMenuItem>
						<StartMenuSeparator />
						<StartMenuItem icon={<PowerIcon size={32} />}>
							Shut Down...
						</StartMenuItem>
					</StartMenu>
					<TaskbarButton icon={<NotepadIcon />} active>
						Untitled - Notepad
					</TaskbarButton>
					<TaskbarTray>
						<TaskbarClock date={new Date(1998, 5, 25, 16, 20)} />
					</TaskbarTray>
				</Taskbar>
			</div>
		</div>
	),
};

/**
 * Glyphs drawn in `currentColor` follow the text colour, including the grey
 * of a disabled control. Coloured icons keep their own colours.
 */
export const CurrentColor: Story = {
	render: () => (
		<div
			style={{ display: 'flex', gap: 16, padding: 12, background: '#c0c0c0' }}
		>
			{['#000000', '#000080', '#800000', '#808080'].map((color) => (
				<span key={color} style={{ color, display: 'flex', gap: 4 }}>
					<actions.BackIcon />
					<actions.ForwardIcon />
					<actions.UndoIcon />
					<actions.CloseIcon />
					<media.PlayIcon />
					<media.StopIcon />
				</span>
			))}
		</div>
	),
};
