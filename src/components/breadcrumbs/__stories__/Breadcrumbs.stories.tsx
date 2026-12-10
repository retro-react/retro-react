import type { Meta, StoryObj } from '@storybook/react-vite';
import {
	ComputerIcon,
	DocumentIcon,
	FolderIcon,
	SettingsIcon,
} from '../../taskbar/__stories__/icons';
import { Breadcrumbs } from '../index';

const meta: Meta<typeof Breadcrumbs> = {
	title: 'More components/Breadcrumbs',
	id: 'components-breadcrumbs',
	component: Breadcrumbs,
	parameters: { layout: 'padded' },
	argTypes: {
		items: {
			description:
				'Array of breadcrumb items. Each item supports `text`, `href`, `icon`, `active`, `disabled`, and `onClick`.',
		},
		separator: {
			control: { type: 'select' },
			options: ['arrow', 'backslash', 'dot', 'pipe'],
			description: 'Visual separator between items.',
		},
		maxItems: {
			control: { type: 'number', min: 2, max: 10 },
			description:
				'Maximum items shown before middle items collapse into an ellipsis.',
		},
		showCopyButton: {
			control: 'boolean',
			description: 'Shows a button that copies the full path to the clipboard.',
		},
		onCopy: {
			action: 'copied',
			description: 'Called with the joined path string after copy succeeds.',
		},
	},
};

export default meta;
type Story = StoryObj<typeof Breadcrumbs>;

export const Default: Story = {
	args: {
		items: [
			{ text: 'Home', href: '#', icon: <ComputerIcon size={16} /> },
			{ text: 'Products', href: '#', icon: <FolderIcon size={16} /> },
			{ text: 'Software', href: '#', icon: <FolderIcon size={16} /> },
			{ text: 'Utilities', active: true, icon: <SettingsIcon size={16} /> },
		],
		separator: 'arrow',
		showCopyButton: true,
	},
};

export const Separators: Story = {
	render: (args) => (
		<div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
			<Breadcrumbs
				{...args}
				separator="arrow"
				aria-label="Breadcrumbs, arrow separator"
			/>
			<Breadcrumbs
				{...args}
				separator="backslash"
				aria-label="Breadcrumbs, backslash separator"
			/>
			<Breadcrumbs
				{...args}
				separator="dot"
				aria-label="Breadcrumbs, dot separator"
			/>
			<Breadcrumbs
				{...args}
				separator="pipe"
				aria-label="Breadcrumbs, pipe separator"
			/>
		</div>
	),
	args: {
		items: [
			{ text: 'Home', href: '#' },
			{ text: 'Category', href: '#' },
			{ text: 'Current', active: true },
		],
	},
};

export const FilePath: Story = {
	args: {
		items: [
			{ text: 'C:\\', href: '#', icon: <ComputerIcon size={16} /> },
			{ text: 'Windows', href: '#', icon: <FolderIcon size={16} /> },
			{ text: 'System32', href: '#', icon: <FolderIcon size={16} /> },
			{ text: 'drivers', active: true, icon: <FolderIcon size={16} /> },
		],
		separator: 'backslash',
		showCopyButton: true,
	},
};

export const Truncated: Story = {
	args: {
		items: [
			{ text: 'Root', href: '#' },
			{ text: 'Category', href: '#' },
			{ text: 'Subcategory', href: '#' },
			{ text: 'Section', href: '#' },
			{ text: 'Subsection', href: '#' },
			{ text: 'Current Page', active: true },
		],
		maxItems: 4,
		separator: 'arrow',
	},
};

export const WithDisabledItem: Story = {
	args: {
		items: [
			{ text: 'Home', href: '#', icon: <ComputerIcon size={16} /> },
			{ text: 'Restricted', disabled: true, icon: <FolderIcon size={16} /> },
			{ text: 'Documents', href: '#', icon: <FolderIcon size={16} /> },
			{ text: 'Current', active: true, icon: <DocumentIcon size={16} /> },
		],
		separator: 'arrow',
	},
};
