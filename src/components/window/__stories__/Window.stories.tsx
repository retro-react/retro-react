import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../../button';
import { NotepadIcon } from '../../taskbar/__stories__/icons';
import { Text } from '../../text';
import { Window } from '../index';

const meta: Meta<typeof Window> = {
	title: 'Desktop shell/Window',
	id: 'components-window',
	component: Window,
	parameters: {
		layout: 'fullscreen',
		// These stories fill the viewport, so the Docs page shows them in
		// fixed-height frames.
		docs: { story: { inline: false, height: '480px' } },
	},
	argTypes: {
		color: {
			control: { type: 'select' },
			options: ['primary', 'secondary', 'success', 'warn', 'error'],
		},
		draggable: { control: 'boolean' },
		resizable: { control: 'boolean' },
		closable: { control: 'boolean' },
	},
};
export default meta;
type Story = StoryObj<typeof Window>;

const Stage = ({ children }: { children: React.ReactNode }) => (
	<div
		style={{
			position: 'relative',
			minHeight: '100vh',
			background: '#008080',
			overflow: 'hidden',
		}}
	>
		{children}
	</div>
);

export const Default: Story = {
	args: {
		title: 'My Computer',
		defaultPosition: { x: 80, y: 60 },
		defaultSize: { width: 360, height: 220 },
	},
	render: (args) => (
		<Stage>
			<Window {...args}>
				<Text>A draggable window. Grab the title bar to move it.</Text>
			</Window>
		</Stage>
	),
};

export const Resizable: Story = {
	args: {
		title: 'Notepad - Untitled',
		resizable: true,
		defaultPosition: { x: 80, y: 60 },
		defaultSize: { width: 380, height: 240 },
	},
	render: (args) => (
		<Stage>
			<Window {...args}>
				<Text>
					Drag the bottom-right corner to resize. Drag the title bar to move.
				</Text>
			</Window>
		</Stage>
	),
};

export const ManyWindows: Story = {
	render: () => {
		const [active, setActive] = useState('a');
		const windows = [
			{
				id: 'a',
				title: 'My Computer',
				pos: { x: 60, y: 40 },
				color: 'primary' as const,
			},
			{
				id: 'b',
				title: 'Calculator',
				pos: { x: 220, y: 110 },
				color: 'success' as const,
			},
			{
				id: 'c',
				title: 'System Settings',
				pos: { x: 380, y: 180 },
				color: 'secondary' as const,
			},
		];
		return (
			<Stage>
				{windows.map((w) => (
					<Window
						key={w.id}
						title={w.title}
						defaultPosition={w.pos}
						defaultSize={{ width: 280, height: 160 }}
						color={w.color}
						active={active === w.id}
						onActivate={() => setActive(w.id)}
						resizable
					>
						<Text>
							Window {w.id.toUpperCase()}. Click another window to deactivate
							this one.
						</Text>
					</Window>
				))}
			</Stage>
		);
	},
};

export const Controlled: Story = {
	render: () => {
		const [pos, setPos] = useState({ x: 100, y: 80 });
		return (
			<Stage>
				<div
					style={{
						position: 'absolute',
						top: 10,
						left: 10,
						background: '#c0c0c0',
						padding: 8,
					}}
				>
					<Text>
						x: {pos.x}, y: {pos.y}
					</Text>
					<Button size="small" onClick={() => setPos({ x: 100, y: 80 })}>
						Reset
					</Button>
				</div>
				<Window
					title="Controlled position"
					position={pos}
					onPositionChange={setPos}
					defaultSize={{ width: 320, height: 180 }}
				>
					<Text>Position is controlled by parent state.</Text>
				</Window>
			</Stage>
		);
	},
};

export const WithIcon: Story = {
	args: {
		title: 'README.txt',
		icon: <NotepadIcon size={16} />,
		defaultPosition: { x: 80, y: 60 },
		defaultSize: { width: 360, height: 220 },
		resizable: true,
	},
	render: (args) => (
		<Stage>
			<Window {...args}>
				<Text>Window with a leading icon in the title bar.</Text>
			</Window>
		</Stage>
	),
};

export const CaptionButtons: Story = {
	render: () => {
		const [minimized, setMinimized] = useState(0);
		return (
			<Stage>
				<Window
					title="Minimize, Maximize and Close"
					defaultPosition={{ x: 40, y: 40 }}
					defaultSize={{ width: 320, height: 140 }}
					resizable
					onMinimize={() => setMinimized((count) => count + 1)}
					maximizable
				>
					<Text>
						Minimize was clicked {minimized} times. Maximize fills the viewport;
						double click the title bar to toggle it.
					</Text>
				</Window>
				<Window
					title="Minimize only"
					defaultPosition={{ x: 40, y: 200 }}
					defaultSize={{ width: 320, height: 100 }}
					minimizable
					defaultActive={false}
				>
					<Text>Each button shows only when it is asked for.</Text>
				</Window>
				<Window
					title="Maximize only"
					defaultPosition={{ x: 380, y: 200 }}
					defaultSize={{ width: 280, height: 100 }}
					maximizable
					closable={false}
					defaultActive={false}
				>
					<Text>No Close button here.</Text>
				</Window>
			</Stage>
		);
	},
};

export const Maximized: Story = {
	render: () => (
		<Stage>
			<Window
				title="Maximized window"
				defaultPosition={{ x: 80, y: 60 }}
				defaultSize={{ width: 360, height: 220 }}
				resizable
				minimizable
				maximizable
				defaultMaximized
			>
				<Text>
					The Restore button puts the window back at its earlier position and
					size.
				</Text>
			</Window>
		</Stage>
	),
};
