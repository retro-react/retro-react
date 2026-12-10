import type { Meta, StoryObj } from '@storybook/react-vite';
import { useId, useState } from 'react';
import {
	type ColorScheme,
	type ColorSchemeName,
	colorSchemeNames,
	colorSchemes,
} from '../../../themes/colorSchemes';
import { Alert } from '../../alert';
import { Badge } from '../../badge';
import { Button } from '../../button';
import { Checkbox } from '../../checkbox';
import { Chip } from '../../chip';
import { DatePicker } from '../../datepicker';
import { GroupBox } from '../../groupbox';
import { Input } from '../../input';
import { ListView } from '../../listview';
import { Menu } from '../../menu';
import { MenuItem, MenuSeparator } from '../../menu';
import { Menubar, MenubarMenu } from '../../menubar';
import { MessageBox } from '../../messagebox';
import { NumberInput } from '../../numberinput';
import { ProgressBar } from '../../progress_bar';
import { Radio, RadioGroup } from '../../radio';
import { Select } from '../../select';
import { Slider } from '../../slider';
import { StatusBar, StatusBarField } from '../../statusbar';
import { Stepper } from '../../stepper';
import { Table } from '../../table';
import { Tab, TabContent, Tabs } from '../../tabs';
import { Text } from '../../text';
import { TextArea } from '../../textarea';
import { ToggleButton } from '../../togglebutton';
import { Tooltip } from '../../tooltip';
import { Tree } from '../../tree';
import { Window } from '../../window';
import { ColorSchemeProvider } from '../index';

const meta: Meta<typeof ColorSchemeProvider> = {
	title: 'Desktop shell/ColorSchemeProvider',
	id: 'components-colorschemeprovider',
	component: ColorSchemeProvider,
	parameters: {
		layout: 'fullscreen',
	},
	argTypes: {
		scheme: { control: 'object' },
	},
};
export default meta;
type Story = StoryObj<typeof ColorSchemeProvider>;

const names = Object.keys(colorSchemes) as ColorSchemeName[];

const PREVIEW_WIDTH = 284;
const PREVIEW_HEIGHT = 196;

/**
 * The preview of the Appearance tab: an inactive window, an active window
 * and a message box on the desktop, in one colour scheme. The desktop is a
 * plain element painted with the scheme's `--retro-desktop` variable.
 */
const SchemePreview = ({ scheme }: { scheme: Partial<ColorScheme> }) => (
	<ColorSchemeProvider scheme={scheme}>
		<div
			style={{
				position: 'relative',
				// Makes the fixed windows position themselves inside the preview.
				transform: 'translate(0)',
				width: PREVIEW_WIDTH,
				height: PREVIEW_HEIGHT,
				overflow: 'hidden',
				background: 'var(--retro-desktop)',
			}}
		>
			<Window
				title="Inactive Window"
				active={false}
				defaultPosition={{ x: 8, y: 8 }}
				defaultSize={{ width: 236, height: 80 }}
				draggable={false}
				bounds={false}
			/>
			<Window
				title="Active Window"
				active
				defaultPosition={{ x: 18, y: 32 }}
				defaultSize={{ width: 250, height: 118 }}
				draggable={false}
				bounds={false}
			>
				<div style={{ margin: -8 }}>
					<Menubar>
						<MenubarMenu label="Normal">
							<MenuItem>Open</MenuItem>
							<MenuItem disabled>Save</MenuItem>
							<MenuSeparator />
							<MenuItem>Exit</MenuItem>
						</MenubarMenu>
						<MenubarMenu label="Disabled" disabled>
							<MenuItem>Nothing</MenuItem>
						</MenubarMenu>
					</Menubar>
					<TextArea
						aria-label="Window text"
						defaultValue={'Window Text\n\n\n\n\n'}
						readOnly={false}
						sx={{ display: 'block', width: '100%', height: 58, resize: 'none' }}
					/>
				</div>
			</Window>
			<Window
				title="Message Box"
				active
				defaultPosition={{ x: 44, y: 106 }}
				defaultSize={{ width: 190, height: 82 }}
				draggable={false}
				bounds={false}
			>
				<div style={{ margin: '-4px 0 6px' }}>Message Text</div>
				<div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
					<Button size="small">OK</Button>
					<Button size="small" disabled>
						Cancel
					</Button>
					<Checkbox defaultChecked aria-label="Sample check box" />
				</div>
			</Window>
		</div>
	</ColorSchemeProvider>
);

/** A provider scopes a scheme to its children. */
export const Default: Story = {
	args: {
		scheme: colorSchemes.rose,
	},
	render: (args) => (
		<div style={{ padding: 16 }}>
			<ColorSchemeProvider {...args}>
				<div
					style={{
						display: 'inline-flex',
						flexDirection: 'column',
						gap: 8,
						padding: 12,
						background: 'var(--retro-button-face)',
						color: 'var(--retro-button-text)',
					}}
				>
					<Input aria-label="Name" defaultValue="Text in a field" />
					<Select aria-label="Drive">
						<option>Drive C:</option>
						<option>Drive D:</option>
					</Select>
					<RadioGroup defaultValue="one" name="default-scheme-radio">
						<Radio value="one" label="First choice" />
						<Radio value="two" label="Second choice" />
					</RadioGroup>
					<Checkbox defaultChecked label="Checked" />
					<Checkbox disabled label="Disabled" />
					<Slider aria-label="Volume" defaultValue={40} />
					<ProgressBar aria-label="Progress" value={60} />
					<div style={{ display: 'flex', gap: 6 }}>
						<Button variant="primary">Primary</Button>
						<Button>OK</Button>
						<Button disabled>Cancel</Button>
					</div>
				</div>
			</ColorSchemeProvider>
		</div>
	),
};

/** Every scheme that ships with the library, side by side. */
export const AllSchemes: Story = {
	render: () => (
		<div
			style={{
				display: 'grid',
				gridTemplateColumns: `repeat(auto-fill, ${PREVIEW_WIDTH}px)`,
				gap: 12,
				padding: 12,
				background: '#ffffff',
				fontFamily: "'Pixelated MS Sans Serif', Tahoma, sans-serif",
				fontSize: 11,
			}}
		>
			{names.map((name) => (
				<figure key={name} style={{ margin: 0 }}>
					<SchemePreview scheme={colorSchemes[name]} />
					<figcaption style={{ padding: '4px 0 0', color: '#000000' }}>
						{colorSchemeNames[name]} (<code>{name}</code>)
					</figcaption>
				</figure>
			))}
		</div>
	),
};

const AppearanceDialog = () => {
	const [selected, setSelected] = useState<ColorSchemeName>('windowsStandard');
	const [applied, setApplied] = useState<ColorSchemeName>('windowsStandard');

	return (
		<ColorSchemeProvider scheme={colorSchemes[applied]}>
			<div
				style={{
					position: 'relative',
					transform: 'translate(0)',
					minHeight: 440,
					background: 'var(--retro-desktop)',
				}}
			>
				<Window
					title="Display Properties"
					defaultPosition={{ x: 24, y: 16 }}
					defaultSize={{ width: 340, height: 404 }}
					draggable={false}
					bounds={false}
				>
					<Tabs defaultActiveTabLabel="appearance">
						<Tab label="background">Background</Tab>
						<Tab label="appearance">Appearance</Tab>
						<TabContent label="background">
							The wallpaper list would go here.
						</TabContent>
						<TabContent label="appearance">
							<div
								style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
							>
								<SchemePreview scheme={colorSchemes[selected]} />
								<Select
									label="Scheme:"
									clearable={false}
									value={selected}
									onChange={(event) =>
										setSelected(event.target.value as ColorSchemeName)
									}
								>
									{names.map((name) => (
										<option key={name} value={name}>
											{colorSchemeNames[name]}
										</option>
									))}
								</Select>
							</div>
						</TabContent>
					</Tabs>
					<div
						style={{
							display: 'flex',
							gap: 6,
							justifyContent: 'flex-end',
							marginTop: 10,
						}}
					>
						<Button onClick={() => setApplied(selected)}>OK</Button>
						<Button onClick={() => setSelected(applied)}>Cancel</Button>
						<Tooltip label="Applies the scheme to this dialog and the desktop">
							<Button
								disabled={selected === applied}
								onClick={() => setApplied(selected)}
							>
								Apply
							</Button>
						</Tooltip>
					</div>
				</Window>
			</div>
		</ColorSchemeProvider>
	);
};

/**
 * The Appearance tab of Display Properties. The preview follows the list.
 * Apply puts the scheme on the dialog and the desktop around it.
 */
export const AppearancePicker: Story = {
	render: () => <AppearanceDialog />,
};

/**
 * Two providers side by side, and one nested in the other. The message box
 * is rendered into `document.body` and still takes the scheme of the
 * provider it was opened from.
 */
export const SideBySide: Story = {
	render: () => (
		<div style={{ display: 'flex', gap: 12, padding: 12 }}>
			<SchemePreview scheme={colorSchemes.marine} />
			<SchemePreview scheme={colorSchemes.pumpkin} />
			<ColorSchemeProvider scheme={colorSchemes.highContrastBlack}>
				<MessageBox
					open
					title="High Contrast Black"
					icon="warning"
					buttons="okCancel"
				>
					This dialog is in a portal.
				</MessageBox>
			</ColorSchemeProvider>
		</div>
	),
};

/** A scheme of your own is an object with the same keys. */
export const CustomScheme: Story = {
	render: () => (
		<div style={{ padding: 12 }}>
			<SchemePreview
				scheme={{
					...colorSchemes.windowsStandard,
					buttonFace: '#d4d0c8',
					buttonLight: '#d4d0c8',
					buttonDkShadow: '#404040',
					menu: '#d4d0c8',
					activeTitle: '#0a246a',
					highlight: '#0a246a',
					inactiveTitleText: '#d4d0c8',
					desktop: '#3a6ea5',
				}}
			/>
		</div>
	),
};

const folders = [
	{
		label: 'Desktop',
		children: [
			{ label: 'My Computer', children: [{ label: 'Floppy (A:)' }] },
			{ label: 'Recycle Bin' },
		],
	},
];

/** A dialog with one of most controls, to check a scheme against. */
const Controls = ({ title }: { title: string }) => {
	const radioName = useId();
	return (
		<div
			style={{
				position: 'relative',
				transform: 'translate(0)',
				width: 430,
				height: 690,
				background: 'var(--retro-desktop, #008080)',
			}}
		>
			<Window
				title={title}
				defaultPosition={{ x: 6, y: 6 }}
				defaultSize={{ width: 418, height: 678 }}
				draggable={false}
				resizable
				bounds={false}
			>
				<div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
					<div style={{ display: 'flex', gap: 8 }}>
						<Tree
							data={folders}
							selectedNode="My Computer"
							sx={{ width: 150, minHeight: 0, height: 96 }}
						/>
						<ListView
							aria-label="Files"
							view="list"
							items={[
								{ id: 'a', label: 'Readme.txt' },
								{ id: 'b', label: 'Setup.exe' },
								{ id: 'c', label: 'System.ini' },
							]}
							defaultSelectedIds={['b']}
							sx={{ flex: 1, height: 96 }}
						/>
						<Menu>
							<MenuItem>Open</MenuItem>
							<MenuItem disabled>Print</MenuItem>
							<MenuSeparator />
							<MenuItem>Exit</MenuItem>
						</Menu>
					</div>
					<Table
						headers={['Name', 'Type']}
						data={[
							['Ada Lovelace', 'Engineer'],
							['Grace Hopper', 'Admiral'],
							['Alan Turing', 'Cryptographer'],
						]}
						striped
						bordered
						sortable
					/>
					<GroupBox label="Options">
						<div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
							<Checkbox defaultChecked label="Checked" />
							<Checkbox indeterminate label="Mixed" />
							<Checkbox disabled defaultChecked label="Disabled" />
							<RadioGroup defaultValue="a" name={radioName}>
								<Radio value="a" label="Radio" />
							</RadioGroup>
							<ToggleButton selected>B</ToggleButton>
						</div>
					</GroupBox>
					<div style={{ display: 'flex', gap: 8 }}>
						<Input aria-label="Text" defaultValue="Text" />
						<Input aria-label="Off" defaultValue="Disabled" disabled />
					</div>
					<TextArea
						aria-label="Notes"
						rows={3}
						resize="both"
						defaultValue={'One\nTwo\nThree\nFour\nFive\nSix'}
					/>
					<div style={{ display: 'flex', gap: 8 }}>
						<Select aria-label="List" clearable={false}>
							<option>Select</option>
						</Select>
						<NumberInput aria-label="Copies" defaultValue={3} />
					</div>
					<div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
						<DatePicker
							aria-label="Date"
							defaultValue={new Date(1998, 5, 25)}
						/>
						<div
							style={{
								display: 'flex',
								flexDirection: 'column',
								gap: 8,
								flex: 1,
							}}
						>
							<Slider aria-label="Level" defaultValue={30} />
							<ProgressBar aria-label="Progress" value={45} />
							<Stepper steps={['One', 'Two', 'Three']} activeStep={1} />
							<div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
								<Chip color="primary">Chip</Chip>
								<Badge color="primary" badgeContent={4}>
									<Text>Text</Text>
								</Badge>
							</div>
							<Alert color="primary" title="Alert" showCloseButton>
								An alert.
							</Alert>
						</div>
					</div>
					<div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
						<Button variant="primary">Primary</Button>
						<Button>OK</Button>
						<Button disabled>Cancel</Button>
					</div>
				</div>
				<div style={{ margin: '8px -8px -8px' }}>
					<StatusBar>
						<StatusBarField grow>3 object(s)</StatusBarField>
						<StatusBarField>1.44 MB</StatusBarField>
					</StatusBar>
				</div>
			</Window>
		</div>
	);
};

/**
 * The two high contrast schemes on one of most controls. Title, selection,
 * disabled and menu text all come from the scheme, so they stay readable.
 */
export const HighContrast: Story = {
	render: () => (
		<div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, padding: 12 }}>
			<ColorSchemeProvider scheme={colorSchemes.highContrastBlack}>
				<Controls title="High Contrast Black" />
			</ColorSchemeProvider>
			<ColorSchemeProvider scheme={colorSchemes.highContrastWhite}>
				<Controls title="High Contrast White" />
			</ColorSchemeProvider>
		</div>
	),
};

/**
 * The same controls with no provider and inside a Windows Standard provider.
 * The two must look the same.
 */
export const StandardMatchesDefault: Story = {
	render: () => (
		<div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, padding: 12 }}>
			<Controls title="Controls" />
			<ColorSchemeProvider scheme={colorSchemes.windowsStandard}>
				<Controls title="Controls" />
			</ColorSchemeProvider>
		</div>
	),
};
