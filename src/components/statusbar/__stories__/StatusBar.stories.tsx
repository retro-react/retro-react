import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../../button';
import { StatusBar, StatusBarField } from '../index';

const meta: Meta<typeof StatusBar> = {
	title: 'App chrome/StatusBar',
	id: 'components-statusbar',
	component: StatusBar,
	decorators: [
		(Story) => (
			<div style={{ maxWidth: 520, padding: 8, background: '#c0c0c0' }}>
				<Story />
			</div>
		),
	],
};
export default meta;
type Story = StoryObj<typeof StatusBar>;

export const Default: Story = {
	render: (args) => (
		<StatusBar {...args}>
			<StatusBarField grow>6 object(s)</StatusBarField>
			<StatusBarField>1.44 MB</StatusBarField>
			<StatusBarField>My Computer</StatusBarField>
		</StatusBar>
	),
};

export const SingleField: Story = {
	render: (args) => (
		<StatusBar {...args}>
			<StatusBarField grow>For Help, press F1</StatusBarField>
		</StatusBar>
	),
};

/**
 * `sizeGrip` draws the grip that the status bar of a resizable window has.
 */
export const SizeGrip: Story = {
	args: { sizeGrip: true },
	render: (args) => (
		<StatusBar {...args}>
			<StatusBarField grow>For Help, press F1</StatusBarField>
			<StatusBarField>NUM</StatusBarField>
		</StatusBar>
	),
};

export const FixedWidths: Story = {
	render: (args) => (
		<StatusBar {...args}>
			<StatusBarField grow>
				A long message is cut off with an ellipsis when the window is too narrow
				to show all of it
			</StatusBarField>
			<StatusBarField sx={{ width: 60 }}>Ln 12</StatusBarField>
			<StatusBarField sx={{ width: 60 }}>Col 40</StatusBarField>
			<StatusBarField sx={{ width: 40 }}>INS</StatusBarField>
		</StatusBar>
	),
};

/**
 * `role="status"` on one field makes screen readers announce its changes.
 */
export const AnnouncedField: Story = {
	render: (args) => {
		const [saves, setSaves] = useState(0);
		return (
			<div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
				<Button
					variant="secondary"
					onClick={() => setSaves((count) => count + 1)}
				>
					Save
				</Button>
				<StatusBar {...args}>
					<StatusBarField grow role="status">
						{saves === 0 ? 'Ready' : `Saved ${saves} time(s)`}
					</StatusBarField>
					<StatusBarField>readme.txt</StatusBarField>
				</StatusBar>
			</div>
		);
	},
};
