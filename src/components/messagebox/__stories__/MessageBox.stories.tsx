import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { action } from 'storybook/actions';
import { Button } from '../../button';
import { MessageBox } from '../index';

const meta: Meta<typeof MessageBox> = {
	title: 'Menus and dialogs/MessageBox',
	id: 'components-messagebox',
	component: MessageBox,
	parameters: { layout: 'fullscreen' },
	argTypes: {
		icon: {
			control: { type: 'radio' },
			options: ['info', 'warning', 'error', 'question'],
		},
		buttons: {
			control: { type: 'radio' },
			options: ['ok', 'okCancel', 'yesNo', 'yesNoCancel', 'retryCancel'],
		},
	},
	args: {
		open: true,
		onAction: action('onAction'),
		onClose: action('onClose'),
	},
	decorators: [
		(Story) => (
			<div style={{ minHeight: 260, background: '#008080' }}>
				<Story />
			</div>
		),
	],
};
export default meta;
type Story = StoryObj<typeof MessageBox>;

export const Default: Story = {
	args: {
		title: 'Windows',
		icon: 'info',
		children: 'The operation completed successfully.',
	},
};

export const Warning: Story = {
	args: {
		title: 'Notepad',
		icon: 'warning',
		buttons: 'yesNoCancel',
		children: (
			<>
				The text in the Untitled file has changed.
				<br />
				<br />
				Do you want to save the changes?
			</>
		),
	},
};

export const Error: Story = {
	args: {
		title: 'Error Copying File',
		icon: 'error',
		buttons: 'retryCancel',
		children:
			'Cannot copy Setup: The disk is write-protected. Remove the write-protection or use another disk.',
	},
};

export const Question: Story = {
	args: {
		title: 'Confirm File Delete',
		icon: 'question',
		buttons: 'yesNo',
		defaultButton: 'no',
		children: "Are you sure you want to send 'Readme.txt' to the Recycle Bin?",
	},
};

export const OkCancel: Story = {
	args: {
		title: 'Format - 3½ Floppy (A:)',
		icon: 'warning',
		buttons: 'okCancel',
		children: 'Formatting will erase all data on this disk.',
	},
};

export const WithoutIcon: Story = {
	args: {
		title: 'About',
		children: 'retro-react, a Windows 95 styled component library.',
	},
};

export const OpenedFromButton: Story = {
	render: (args) => {
		const [open, setOpen] = useState(false);
		return (
			<div style={{ padding: 16 }}>
				<Button variant="secondary" type="button" onClick={() => setOpen(true)}>
					Shut Down...
				</Button>
				<MessageBox
					{...args}
					open={open}
					onClose={() => setOpen(false)}
					title="Shut Down Windows"
					icon="question"
					buttons="yesNo"
				>
					Are you sure you want to shut down your computer?
				</MessageBox>
			</div>
		);
	},
};
