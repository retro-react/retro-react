import type { Meta, StoryObj } from '@storybook/react-vite';
import { action } from 'storybook/actions';
import { Button } from '../../button';
import { MenuItem } from '../../menu';
import { ContextMenu } from '../index';

const pick = action('pick');

const desktopMenu = [
	<MenuItem key="arrange" onClick={() => pick('Arrange Icons')}>
		Arrange Icons
	</MenuItem>,
	<MenuItem key="line-up" onClick={() => pick('Line up Icons')}>
		Line up Icons
	</MenuItem>,
	<MenuItem key="paste" disabled>
		Paste
	</MenuItem>,
	<MenuItem key="new" onClick={() => pick('New')}>
		New
	</MenuItem>,
	<MenuItem key="properties" onClick={() => pick('Properties')}>
		Properties
	</MenuItem>,
];

const meta: Meta<typeof ContextMenu> = {
	title: 'Components/ContextMenu',
	component: ContextMenu,
	parameters: { layout: 'fullscreen' },
	args: {
		menu: desktopMenu,
		onOpenChange: action('onOpenChange'),
	},
};
export default meta;
type Story = StoryObj<typeof ContextMenu>;

const desktop = {
	minHeight: 320,
	padding: 16,
	background: '#008080',
	color: '#ffffff',
	fontFamily: "'MS Sans Serif', Tahoma, sans-serif",
	fontSize: 11,
};

export const Default: Story = {
	args: { tabIndex: 0, 'aria-label': 'Desktop' },
	render: (args) => (
		<ContextMenu {...args} style={desktop}>
			Right click anywhere on the desktop, or focus it and press Shift+F10.
		</ContextMenu>
	),
};

export const OnAButton: Story = {
	render: (args) => (
		<div style={{ padding: 16, background: '#c0c0c0', minHeight: 240 }}>
			<ContextMenu {...args} style={{ display: 'inline-block' }}>
				<Button variant="secondary" type="button">
					My Computer
				</Button>
			</ContextMenu>
		</div>
	),
};

export const NearTheEdge: Story = {
	render: (args) => (
		<div style={{ ...desktop, display: 'flex', justifyContent: 'flex-end' }}>
			<ContextMenu
				{...args}
				tabIndex={0}
				aria-label="Tray"
				style={{ alignSelf: 'flex-end', marginTop: 260, padding: 8 }}
			>
				Right click here: the menu opens up and to the left.
			</ContextMenu>
		</div>
	),
};

export const Disabled: Story = {
	args: { disabled: true },
	render: (args) => (
		<ContextMenu {...args} style={desktop}>
			Disabled: the browser menu appears instead.
		</ContextMenu>
	),
};
