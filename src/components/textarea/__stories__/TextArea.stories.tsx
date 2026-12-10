import type { Meta, StoryObj } from '@storybook/react-vite';
import { action } from 'storybook/actions';
import { TextArea } from '../index';

const meta: Meta<typeof TextArea> = {
	title: 'Form controls/TextArea',
	id: 'components-textarea',
	component: TextArea,
	argTypes: {
		size: {
			control: { type: 'radio' },
			options: ['small', 'medium', 'large'],
		},
		resize: {
			control: { type: 'radio' },
			options: ['none', 'vertical', 'horizontal', 'both'],
		},
	},
	decorators: [
		(Story) => (
			<div style={{ background: '#c0c0c0', padding: 16 }}>
				<Story />
			</div>
		),
	],
};
export default meta;
type Story = StoryObj<typeof TextArea>;

const README = [
	'Welcome to Microsoft Windows 98.',
	'',
	'This document contains important information that was not',
	'available when the printed manual went to press.',
	'',
	'HOW TO USE THIS DOCUMENT',
	'To view Readme.txt on screen in Notepad, maximize the window.',
	'To print it, open it in Notepad and click Print on the File menu.',
].join('\n');

export const Default: Story = {
	args: {
		label: 'Comments',
		placeholder: 'Type your comments here',
		onChange: action('onChange'),
	},
};

export const WithScrollbars: Story = {
	args: {
		label: 'Readme.txt',
		defaultValue: README,
		rows: 7,
		wrap: 'off',
		sx: { width: 300 },
	},
};

export const WithHelperText: Story = {
	args: {
		label: 'Description',
		helperText: 'Shown next to the shortcut on the desktop.',
	},
};

export const Error: Story = {
	args: {
		label: 'Description',
		required: true,
		error: true,
		helperText: 'A description is required.',
	},
};

export const Disabled: Story = {
	args: {
		label: 'Comments',
		disabled: true,
		defaultValue: 'This field cannot be edited.',
	},
};

export const ReadOnly: Story = {
	args: {
		label: 'License agreement',
		readOnly: true,
		resize: 'none',
		defaultValue: README,
		sx: { width: 300 },
	},
};
