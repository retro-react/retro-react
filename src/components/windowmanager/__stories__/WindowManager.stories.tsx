import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../../button';
import {
	StartMenu,
	StartMenuItem,
	Taskbar,
	TaskbarClock,
	TaskbarTray,
} from '../../taskbar';
import { NotepadIcon } from '../../taskbar/__stories__/icons';
import { Text } from '../../text';
import {
	emptyWindowManagerState,
	ManagedWindow,
	TaskbarWindowList,
	useWindowManager,
	WindowManager,
	windowManagerReducer,
	type WindowManagerState,
} from '../index';

const meta: Meta<typeof WindowManager> = {
	title: 'Desktop shell/WindowManager',
	id: 'components-windowmanager',
	component: WindowManager,
	parameters: {
		layout: 'fullscreen',
		// These stories fill the viewport, so the Docs page shows them in
		// fixed-height frames.
		docs: { story: { inline: false, height: '480px' } },
	},
};
export default meta;
type Story = StoryObj<typeof WindowManager>;

const firstState = (): WindowManagerState =>
	[
		{
			type: 'open' as const,
			id: 'readme',
			title: 'Read me',
			position: { x: 40, y: 30 },
			size: { width: 320, height: 180 },
		},
		{
			type: 'open' as const,
			id: 'notes',
			title: 'Notes',
			position: { x: 220, y: 120 },
			size: { width: 340, height: 200 },
		},
	].reduce<WindowManagerState>(windowManagerReducer, emptyWindowManagerState);

const Windows = () => {
	const { state, open } = useWindowManager();
	return (
		<>
			{state.windows.map((win) => (
				<ManagedWindow
					key={win.id}
					windowId={win.id}
					icon={<NotepadIcon size={16} />}
					resizable
					bounds="parent"
				>
					<Text>
						Minimize sends this window to the taskbar. Click its taskbar button
						to bring it back.
					</Text>
					<Button size="small" onClick={() => open({ title: 'New window' })}>
						Open another window
					</Button>
				</ManagedWindow>
			))}
		</>
	);
};

const Desktop = () => {
	const { open } = useWindowManager();
	return (
		<div
			style={{
				position: 'relative',
				height: '100vh',
				background: '#008080',
				overflow: 'hidden',
			}}
		>
			<div style={{ position: 'absolute', inset: '0 0 28px 0' }}>
				<Windows />
			</div>
			<Taskbar position="absolute">
				<StartMenu banner="retro-react">
					<StartMenuItem
						icon={<NotepadIcon />}
						onClick={() => open({ title: 'New window' })}
					>
						New window
					</StartMenuItem>
				</StartMenu>
				<TaskbarWindowList getIcon={() => <NotepadIcon size={16} />} />
				<TaskbarTray>
					<TaskbarClock />
				</TaskbarTray>
			</Taskbar>
		</div>
	);
};

/**
 * A desktop with a taskbar. The active window's taskbar button is pressed
 * in. Clicking it minimizes the window; clicking another button restores
 * and activates that window.
 */
export const Default: Story = {
	render: () => (
		<WindowManager defaultState={firstState()}>
			<Desktop />
		</WindowManager>
	),
};

/** The state is kept by the story and shown under the desktop as JSON. */
export const Controlled: Story = {
	render: () => {
		const [state, setState] = useState(firstState);
		return (
			<WindowManager state={state} onStateChange={setState}>
				<Desktop />
				<pre
					style={{
						position: 'absolute',
						right: 8,
						top: 8,
						margin: 0,
						padding: 8,
						maxHeight: '50vh',
						overflow: 'auto',
						background: '#ffffff',
						font: '11px monospace',
					}}
				>
					{JSON.stringify(
						{ stack: state.stack, windows: state.windows.length },
						null,
						1,
					)}
				</pre>
			</WindowManager>
		);
	},
};
