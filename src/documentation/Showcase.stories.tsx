import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Alert } from '../components/alert';
import { Button } from '../components/button';
import { Checkbox } from '../components/checkbox';
import { Chip } from '../components/chip';
import { ContextMenu } from '../components/contextmenu';
import { CRT } from '../components/crt';
import { DesktopIcon } from '../components/desktopicon';
import { GroupBox } from '../components/groupbox';
import { Input } from '../components/input';
import { ListView } from '../components/listview';
import { MenuItem, MenuSeparator } from '../components/menu';
import { Menubar, MenubarMenu } from '../components/menubar';
import { MessageBox } from '../components/messagebox';
import { NumberInput } from '../components/numberinput';
import { Pager } from '../components/pager';
import { PasswordInput } from '../components/passwordinput';
import { ProgressBar } from '../components/progress_bar';
import { Radio, RadioGroup } from '../components/radio';
import { Select } from '../components/select';
import { Slider } from '../components/slider';
import { StatusBar, StatusBarField } from '../components/statusbar';
import { Stepper } from '../components/stepper';
import { Table } from '../components/table';
import { Tab, TabContent, Tabs } from '../components/tabs';
import {
	StartMenu,
	StartMenuItem,
	StartMenuSeparator,
	Taskbar,
	TaskbarButton,
	TaskbarClock,
	TaskbarTray,
} from '../components/taskbar';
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
} from '../components/taskbar/__stories__/icons';
import { TextArea } from '../components/textarea';
import { ToggleButton, ToggleButtonGroup } from '../components/togglebutton';
import {
	Toolbar,
	ToolbarButton,
	ToolbarSeparator,
} from '../components/toolbar';
import { Tree } from '../components/tree';
import { Window } from '../components/window';
import { WordArt } from '../components/wordart';

/**
 * The scenes behind the README screenshots in `docs/images`. Each story
 * names its file and the viewport it is captured at. Capture a story from
 * `iframe.html?id=<story id>&viewMode=story` at 2x device scale.
 */
const meta: Meta = {
	title: 'Showcase/README',
	id: 'showcase-readme',
	tags: ['!autodocs'],
	parameters: { layout: 'fullscreen' },
};
export default meta;

// A fixed time keeps the screenshots stable.
const CLOCK = new Date(1998, 5, 25, 16, 20);

const Desktop = ({
	children,
	width,
	height,
}: {
	children: React.ReactNode;
	width: number;
	height: number;
}) => (
	<div
		style={{
			position: 'relative',
			width,
			height,
			background: '#008080',
			overflow: 'hidden',
		}}
	>
		{children}
	</div>
);

const Surface = ({
	children,
	width,
	height,
	style,
}: {
	children: React.ReactNode;
	width: number;
	height: number;
	style?: React.CSSProperties;
}) => (
	<div
		className="retro-ui"
		style={{
			width,
			height,
			background: '#c0c0c0',
			boxSizing: 'border-box',
			fontFamily: "'Pixelated MS Sans Serif', Tahoma, sans-serif",
			fontSize: 11,
			...style,
		}}
	>
		{children}
	</div>
);

/** Lets window content run edge to edge, past the Window's own padding. */
const Flush = ({ children }: { children: React.ReactNode }) => (
	<div
		style={{
			display: 'flex',
			flexDirection: 'column',
			height: 'calc(100% + 16px)',
			margin: -8,
		}}
	>
		{children}
	</div>
);

const Row = ({
	children,
	gap = 6,
	style,
}: {
	children: React.ReactNode;
	gap?: number;
	style?: React.CSSProperties;
}) => (
	<div style={{ display: 'flex', alignItems: 'center', gap, ...style }}>
		{children}
	</div>
);

const DialogButtons = ({ children }: { children: React.ReactNode }) => (
	<div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
		{children}
	</div>
);

/** docs/images/banner.png, 372x172 */
export const Banner: StoryObj = {
	render: () => (
		<Desktop width={372} height={172}>
			<Window
				title="About retro-react"
				icon={<ComputerIcon size={16} />}
				defaultPosition={{ x: 0, y: 0 }}
				defaultSize={{ width: 372, height: 172 }}
				draggable={false}
				bounds={false}
			>
				<div style={{ display: 'flex', gap: 16, padding: '8px 8px 0' }}>
					<ComputerIcon size={32} />
					<div style={{ flex: 1 }}>
						<div style={{ fontWeight: 700 }}>retro-react</div>
						<div style={{ marginTop: 3 }}>
							Windows 95 and 98 components for React
						</div>
						<div style={{ marginTop: 12 }}>This product is licensed to:</div>
						<div
							style={{
								marginTop: 4,
								padding: '4px 6px',
								border: '1px solid',
								borderColor: '#808080 #fff #fff #808080',
							}}
						>
							Everyone (MIT)
						</div>
					</div>
				</div>
				<div style={{ padding: '14px 8px 0' }}>
					<DialogButtons>
						<Button>OK</Button>
					</DialogButtons>
				</div>
			</Window>
		</Desktop>
	),
};

const shortcuts = [
	{ id: 'computer', label: 'My Computer', icon: <ComputerIcon /> },
	{ id: 'readme', label: 'Readme.txt', icon: <NotepadIcon /> },
	{ id: 'bin', label: 'Recycle Bin', icon: <BinIcon /> },
];

const drives = [
	{ id: 'a', label: '3½ Floppy (A:)', icon: <DocumentIcon /> },
	{ id: 'c', label: 'System (C:)', icon: <ComputerIcon /> },
	{ id: 'd', label: 'Games (D:)', icon: <FolderIcon /> },
	{ id: 'control', label: 'Control Panel', icon: <SettingsIcon /> },
	{ id: 'printers', label: 'Printers', icon: <FolderIcon /> },
];

const startMenuItems = (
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

const README_TEXT = `retro-react 2.0
===============

Contents

1. Windows, menus and dialogs
2. Taskbar and Start menu
3. Form controls
4. Things from the same decade

To install, type the following at
the command prompt and press ENTER:

    npm install retro-react`;

/** docs/images/hero.png, 840x540 */
export const Hero: StoryObj = {
	render: () => (
		<Desktop width={840} height={540}>
			<div
				style={{
					position: 'absolute',
					top: 10,
					left: 6,
					display: 'flex',
					flexDirection: 'column',
					gap: 14,
				}}
			>
				{shortcuts.map((shortcut) => (
					<DesktopIcon
						key={shortcut.id}
						icon={shortcut.icon}
						label={shortcut.label}
						defaultSelected={shortcut.id === 'readme'}
					/>
				))}
			</div>

			<Window
				title="My Computer"
				icon={<ComputerIcon size={16} />}
				defaultPosition={{ x: 196, y: 20 }}
				defaultSize={{ width: 400, height: 236 }}
				active={false}
			>
				<Flush>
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
						defaultSelectedIds={['c']}
						sx={{ flex: 1, minHeight: 0 }}
					/>
					<StatusBar sizeGrip>
						<StatusBarField grow>1 object(s) selected</StatusBarField>
						<StatusBarField sx={{ width: 130 }}>
							Free Space: 412MB
						</StatusBarField>
					</StatusBar>
				</Flush>
			</Window>

			<Window
				title="Readme.txt - Notepad"
				icon={<NotepadIcon size={16} />}
				defaultPosition={{ x: 446, y: 150 }}
				defaultSize={{ width: 366, height: 330 }}
				active
			>
				<Flush>
					<Menubar>
						<MenubarMenu label="File" mnemonic="F">
							<MenuItem>New</MenuItem>
						</MenubarMenu>
						<MenubarMenu label="Edit" mnemonic="E">
							<MenuItem>Undo</MenuItem>
						</MenubarMenu>
						<MenubarMenu label="Search" mnemonic="S">
							<MenuItem>Find...</MenuItem>
						</MenubarMenu>
						<MenubarMenu label="Help" mnemonic="H">
							<MenuItem>About Notepad</MenuItem>
						</MenubarMenu>
					</Menubar>
					<TextArea
						aria-label="Readme.txt"
						rows={20}
						resize="none"
						defaultValue={README_TEXT}
						sx={{ flex: 1, minHeight: 0, width: '100%' }}
					/>
				</Flush>
			</Window>

			<Taskbar position="absolute">
				<StartMenu banner="retro-react" defaultOpen>
					{startMenuItems}
				</StartMenu>
				<TaskbarButton icon={<ComputerIcon size={16} />}>
					My Computer
				</TaskbarButton>
				<TaskbarButton icon={<NotepadIcon size={16} />} active>
					Readme.txt - Notepad
				</TaskbarButton>
				<TaskbarTray>
					<TaskbarClock date={CLOCK} />
				</TaskbarTray>
			</Taskbar>
		</Desktop>
	),
};

/** The README usage example, with its state exposed for the screenshot. */
const Run = ({ initialName = '', initialMissing = false }) => {
	const [name, setName] = useState(initialName);
	const [missing, setMissing] = useState(initialMissing);

	return (
		<Window title="Run" sx={{ width: 300 }}>
			<p>
				Type the name of a program, folder, or document, and Windows will open
				it for you.
			</p>
			<Input
				label="Open:"
				value={name}
				onChange={(event) => setName(event.target.value)}
			/>
			<Button sx={{ marginTop: '8px' }} onClick={() => setMissing(true)}>
				OK
			</Button>

			<MessageBox
				open={missing}
				title={name}
				icon="error"
				onClose={() => setMissing(false)}
			>
				Cannot find the file &apos;{name}&apos;.
			</MessageBox>
		</Window>
	);
};

/** docs/images/usage.png, 660x240 */
export const Usage: StoryObj = {
	render: () => (
		<Desktop width={660} height={240}>
			{/* Moves the centred message box aside so both windows are visible. */}
			<style>
				{'.modal-root.modal-root { top: 104px; left: 324px; transform: none; }'}
			</style>
			<Run initialName="doom.exe" initialMissing />
		</Desktop>
	),
};

const folders = [
	{
		label: 'Desktop',
		children: [
			{
				label: 'My Computer',
				children: [
					{ label: '3½ Floppy (A:)', children: [] },
					{
						label: 'System (C:)',
						children: [
							{
								label: 'Dos',
								collapsed: true,
								children: [{ label: 'Qbasic' }],
							},
							{
								label: 'Program Files',
								collapsed: true,
								children: [{ label: 'Accessories' }],
							},
							{
								label: 'Windows',
								children: [
									{
										label: 'Command',
										collapsed: true,
										children: [{ label: 'Command files' }],
									},
									{
										label: 'Fonts',
										collapsed: true,
										children: [{ label: 'Fonts files' }],
									},
									{
										label: 'Media',
										collapsed: true,
										children: [{ label: 'Media files' }],
									},
									{
										label: 'System',
										collapsed: true,
										children: [{ label: 'System files' }],
									},
								],
							},
						],
					},
					{
						label: 'Games (D:)',
						collapsed: true,
						children: [{ label: 'Doom' }],
					},
				],
			},
			{ label: 'Recycle Bin', children: [] },
		],
	},
];

const file = (
	label: string,
	size: string,
	type: string,
	modified: string,
	icon: React.ReactNode = <DocumentIcon />,
) => ({ id: label, label, icon, values: { size, type, modified } });

const windowsFiles = [
	file('Command', '', 'File Folder', '8/24/95 9:50 AM', <FolderIcon />),
	file('Fonts', '', 'File Folder', '8/24/95 9:50 AM', <FolderIcon />),
	file('Media', '', 'File Folder', '8/24/95 9:50 AM', <FolderIcon />),
	file('System', '', 'File Folder', '8/24/95 9:50 AM', <FolderIcon />),
	file('Calc.exe', '60KB', 'Application', '7/11/95 9:50 AM', <RunIcon />),
	file('Clouds.bmp', '302KB', 'Bitmap Image', '7/11/95 9:50 AM'),
	file('Explorer.exe', '201KB', 'Application', '7/11/95 9:50 AM', <RunIcon />),
	file(
		'Notepad.exe',
		'34KB',
		'Application',
		'7/11/95 9:50 AM',
		<NotepadIcon />,
	),
	file(
		'Readme.txt',
		'4KB',
		'Text Document',
		'7/11/95 9:50 AM',
		<NotepadIcon />,
	),
	file('Win.ini', '8KB', 'Configuration Settings', '6/25/98 4:20 PM'),
	file('Winhelp.exe', '3KB', 'Application', '7/11/95 9:50 AM', <HelpIcon />),
];

/** docs/images/explorer.png, 840x440 */
export const Explorer: StoryObj = {
	render: () => (
		<Desktop width={840} height={440}>
			<Window
				title="Exploring - Windows"
				icon={<FindIcon size={16} />}
				defaultPosition={{ x: 30, y: 26 }}
				defaultSize={{ width: 780, height: 388 }}
			>
				<Flush>
					<Menubar>
						{['File', 'Edit', 'View', 'Tools', 'Help'].map((label) => (
							<MenubarMenu key={label} label={label} mnemonic={label[0]}>
								<MenuItem>Close</MenuItem>
							</MenubarMenu>
						))}
					</Menubar>
					<Toolbar aria-label="Standard buttons">
						<ToolbarButton>Up One Level</ToolbarButton>
						<ToolbarSeparator />
						<ToolbarButton>Cut</ToolbarButton>
						<ToolbarButton>Copy</ToolbarButton>
						<ToolbarButton disabled>Paste</ToolbarButton>
						<ToolbarSeparator />
						<ToolbarButton>Undo</ToolbarButton>
						<ToolbarButton>Delete</ToolbarButton>
						<ToolbarButton>Properties</ToolbarButton>
						<ToolbarSeparator />
						<ToolbarButton>Large Icons</ToolbarButton>
						<ToolbarButton>List</ToolbarButton>
						<ToolbarButton active>Details</ToolbarButton>
					</Toolbar>
					<div style={{ display: 'flex', gap: 3, flex: 1, minHeight: 0 }}>
						<Tree
							aria-label="All Folders"
							data={folders}
							selectedNode="Windows"
							sx={{ width: 220, flexShrink: 0, overflow: 'hidden' }}
						/>
						<ListView
							aria-label="Contents of 'Windows'"
							view="details"
							items={windowsFiles}
							columns={[
								{ key: 'name', label: 'Name' },
								{ key: 'size', label: 'Size' },
								{ key: 'type', label: 'Type' },
								{ key: 'modified', label: 'Modified' },
							]}
							defaultSelectedIds={['Readme.txt']}
							sx={{ flex: 1, minWidth: 0 }}
						/>
					</div>
					<StatusBar sizeGrip>
						<StatusBarField sx={{ width: 220 }}>11 object(s)</StatusBarField>
						<StatusBarField grow>612KB (Disk free space: 412MB)</StatusBarField>
					</StatusBar>
				</Flush>
			</Window>
		</Desktop>
	),
};

/** docs/images/message-boxes.png, 840x332 */
export const MessageBoxes: StoryObj = {
	render: () => (
		<Desktop width={840} height={332}>
			<MessageBox
				open
				backdrop={false}
				title="Notepad"
				icon="warning"
				buttons="yesNoCancel"
				sx={{ top: 24, left: 30, width: 330, transform: 'none' }}
			>
				The text in the Untitled file has changed.
				<br />
				<br />
				Do you want to save the changes?
			</MessageBox>
			<MessageBox
				open
				backdrop={false}
				title="Confirm File Delete"
				icon="question"
				buttons="yesNo"
				sx={{ top: 24, left: 390, width: 420, transform: 'none' }}
			>
				Are you sure you want to send &apos;Readme.txt&apos; to the Recycle Bin?
			</MessageBox>
			<MessageBox
				open
				backdrop={false}
				title="My Computer"
				icon="error"
				buttons="retryCancel"
				sx={{ top: 178, left: 30, width: 330, transform: 'none' }}
			>
				A:\ is not accessible.
				<br />
				<br />
				The device is not ready.
			</MessageBox>
			<MessageBox
				open
				backdrop={false}
				title="Disk Defragmenter"
				icon="info"
				sx={{ top: 178, left: 390, width: 420, transform: 'none' }}
			>
				Drive C is 2% fragmented. You don&apos;t need to defragment this drive
				now.
			</MessageBox>
		</Desktop>
	),
};

/** Opens the surrounding ContextMenu the way a right click at x, y would. */
const openMenuAt = (x: number, y: number) => (element: HTMLElement | null) => {
	element?.dispatchEvent(
		new MouseEvent('contextmenu', { bubbles: true, clientX: x, clientY: y }),
	);
};

/** docs/images/menus.png, 416x300 */
export const Menus: StoryObj = {
	render: () => (
		<Desktop width={416} height={300}>
			<Window
				title="Untitled - Paint"
				defaultPosition={{ x: 14, y: 14 }}
				defaultSize={{ width: 250, height: 236 }}
			>
				<Flush>
					<Menubar>
						<MenubarMenu label="File" mnemonic="F">
							<MenuItem>New</MenuItem>
						</MenubarMenu>
						<MenubarMenu label="Edit" mnemonic="E" defaultOpen>
							<MenuItem>Undo</MenuItem>
							<MenuItem disabled>Repeat</MenuItem>
							<MenuSeparator />
							<MenuItem disabled>Cut</MenuItem>
							<MenuItem disabled>Copy</MenuItem>
							<MenuItem>Paste</MenuItem>
							<MenuItem disabled>Clear Selection</MenuItem>
							<MenuItem>Select All</MenuItem>
							<MenuSeparator />
							<MenuItem>Copy To...</MenuItem>
							<MenuItem>Paste From...</MenuItem>
						</MenubarMenu>
						<MenubarMenu label="View" mnemonic="V">
							<MenuItem>Tool Box</MenuItem>
						</MenubarMenu>
						<MenubarMenu label="Image" mnemonic="I">
							<MenuItem>Attributes...</MenuItem>
						</MenubarMenu>
						<MenubarMenu label="Help" mnemonic="H">
							<MenuItem>About Paint</MenuItem>
						</MenubarMenu>
					</Menubar>
					<div
						style={{
							flex: 1,
							background: '#fff',
							border: '1px solid',
							borderColor: '#808080 #fff #fff #808080',
						}}
					/>
				</Flush>
			</Window>
			<ContextMenu
				menu={
					<>
						<MenuItem>Arrange Icons</MenuItem>
						<MenuItem>Line up Icons</MenuItem>
						<MenuSeparator />
						<MenuItem disabled>Paste</MenuItem>
						<MenuItem disabled>Paste Shortcut</MenuItem>
						<MenuSeparator />
						<MenuItem>New</MenuItem>
						<MenuSeparator />
						<MenuItem>Properties</MenuItem>
					</>
				}
			>
				<div ref={openMenuAt(256, 72)} />
			</ContextMenu>
		</Desktop>
	),
};

/** docs/images/property-sheet.png, 416x300 */
export const PropertySheet: StoryObj = {
	render: () => (
		<Desktop width={416} height={300}>
			<Window
				title="Display Properties"
				defaultPosition={{ x: 28, y: 30 }}
				defaultSize={{ width: 360, height: 240 }}
			>
				<div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
					<Tabs defaultActiveTabLabel="Settings">
						<Tab label="Background">Background</Tab>
						<Tab label="Screen Saver">Screen Saver</Tab>
						<Tab label="Appearance">Appearance</Tab>
						<Tab label="Settings">Settings</Tab>
						<TabContent label="Background">Background</TabContent>
						<TabContent label="Screen Saver">Screen Saver</TabContent>
						<TabContent label="Appearance">Appearance</TabContent>
						<TabContent label="Settings">
							<div style={{ display: 'flex', gap: 10 }}>
								<GroupBox label="Color palette" sx={{ flex: 1, minWidth: 0 }}>
									<Select
										aria-label="Color palette"
										clearable={false}
										sx={{
											width: '100%',
											'& select': { width: '100%', minWidth: 0 },
										}}
									>
										<option>High Color (16 bit)</option>
										<option>256 Color</option>
									</Select>
								</GroupBox>
								<GroupBox label="Desktop area" sx={{ flex: 1, minWidth: 0 }}>
									<Slider
										aria-label="Desktop area"
										min={0}
										max={3}
										defaultValue={1}
										showTicks
										showTooltip={false}
										marks={{ 0: 'Less', 3: 'More' }}
									/>
									<div style={{ textAlign: 'center' }}>800 by 600 pixels</div>
								</GroupBox>
							</div>
							<div style={{ marginTop: 10 }}>
								<Checkbox
									label="Show settings icon on task bar"
									defaultChecked
								/>
							</div>
						</TabContent>
					</Tabs>
					<DialogButtons>
						<Button>OK</Button>
						<Button>Cancel</Button>
						<Button disabled>Apply</Button>
					</DialogButtons>
				</div>
			</Window>
		</Desktop>
	),
};

/** docs/images/controls.png, 840x280 */
export const Controls: StoryObj = {
	render: () => (
		<Surface
			width={840}
			height={280}
			style={{
				padding: 20,
				display: 'grid',
				gridTemplateColumns: '1fr 1fr 1fr',
				gap: '14px 16px',
				alignContent: 'start',
			}}
		>
			<GroupBox label="Buttons">
				<Row>
					<Button>OK</Button>
					<Button>Cancel</Button>
					<Button disabled>Apply</Button>
				</Row>
				<Row style={{ marginTop: 10 }}>
					<ToggleButtonGroup value={['bold']} multiple>
						<ToggleButton value="bold" aria-label="Bold">
							<b>B</b>
						</ToggleButton>
						<ToggleButton value="italic" aria-label="Italic">
							<i>I</i>
						</ToggleButton>
						<ToggleButton value="underline" aria-label="Underline">
							<u>U</u>
						</ToggleButton>
					</ToggleButtonGroup>
				</Row>
			</GroupBox>
			<GroupBox label="Check boxes">
				<div style={{ display: 'grid', gap: 6 }}>
					<Checkbox label="Hidden files" />
					<Checkbox label="Read-only" defaultChecked />
					<Checkbox label="Archive" indeterminate />
					<Checkbox label="System" defaultChecked disabled />
				</div>
			</GroupBox>
			<GroupBox label="Option buttons">
				<RadioGroup defaultValue="tile">
					<Radio label="Tile" name="display" value="tile" />
					<Radio label="Center" name="display" value="center" />
					<Radio label="Stretch" name="display" value="stretch" disabled />
				</RadioGroup>
			</GroupBox>
			<GroupBox label="Text boxes">
				<div style={{ display: 'grid', gap: 8 }}>
					<Input label="User name" defaultValue="Administrator" />
					<div>
						<div style={{ marginBottom: 2 }}>Password</div>
						<PasswordInput
							aria-label="Password"
							defaultValue="hunter2"
							sx={{ width: '100%' }}
						/>
					</div>
				</div>
			</GroupBox>
			<GroupBox label="Lists and spin boxes">
				<div style={{ display: 'grid', gap: 8 }}>
					<Select
						label="Screen saver"
						clearable={false}
						sx={{ width: '100%', '& select': { width: '100%' } }}
					>
						<option>3D Pipes</option>
						<option>Flying Windows</option>
					</Select>
					<NumberInput label="Wait (minutes)" defaultValue={15} min={1} />
				</div>
			</GroupBox>
			<GroupBox label="Sliders and progress">
				<div style={{ display: 'grid', gap: 12 }}>
					<Slider
						aria-label="Volume"
						defaultValue={60}
						showTicks
						showTooltip={false}
					/>
					<ProgressBar aria-label="Copying" value={62} />
				</div>
			</GroupBox>
		</Surface>
	),
};

/** docs/images/data.png, 840x216 */
export const Data: StoryObj = {
	render: () => (
		<Surface
			width={840}
			height={216}
			style={{
				padding: 20,
				display: 'grid',
				gridTemplateColumns: '1.25fr 1fr',
				gap: 20,
			}}
		>
			<div style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
				<Table
					headers={['Name', 'In Folder', 'Size', 'Type']}
					data={[
						['Autoexec.bat', 'C:\\', '1KB', 'MS-DOS Batch File'],
						['Config.sys', 'C:\\', '1KB', 'System file'],
						['Command.com', 'C:\\', '93KB', 'MS-DOS Application'],
						['Himem.sys', 'C:\\Windows', '33KB', 'System file'],
						['Win.com', 'C:\\Windows', '23KB', 'MS-DOS Application'],
					]}
					columnAlign={['left', 'left', 'right', 'left']}
					sortable
				/>
				<Row gap={8}>
					<Chip>5 file(s) found</Chip>
					<Chip color="primary">Monitoring New Items</Chip>
				</Row>
			</div>
			<div style={{ display: 'grid', gap: 14, alignContent: 'start' }}>
				<Stepper
					activeStep={2}
					steps={['Welcome', 'Directory', 'Copy files', 'Finish']}
				/>
				<div>
					<div style={{ marginBottom: 4 }}>Copying files: Shell32.dll</div>
					<ProgressBar aria-label="Copying files" value={45} />
				</div>
				<Alert color="warn" title="Low disk space">
					Drive C has 2MB of free space left.
				</Alert>
			</div>
		</Surface>
	),
};

/** docs/images/extras.png, 840x340 */
export const Extras: StoryObj = {
	render: () => (
		<Surface
			width={840}
			height={340}
			style={{
				padding: 20,
				display: 'grid',
				gridTemplateColumns: '1fr 300px',
				gap: 20,
			}}
		>
			<CRT phosphor="green">
				{`Starting MS-DOS...\n\nHIMEM is testing extended memory...done.\n\nC:\\>npm install retro-react\n\nadded 1 package\n\nC:\\>_`}
			</CRT>
			<div style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
				<div
					style={{
						background: '#fff',
						border: '1px solid',
						borderColor: '#808080 #fff #fff #808080',
						padding: '10px 0 14px',
						textAlign: 'center',
					}}
				>
					<WordArt artStyle="extruded" size="small">
						Welcome
					</WordArt>
				</div>
				<Pager messages={['CALL HOME', 'MEETING @ 3PM']} />
			</div>
		</Surface>
	),
};
