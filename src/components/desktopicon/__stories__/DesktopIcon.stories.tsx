import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import {
	BinIcon,
	ComputerIcon,
	FolderIcon,
} from '../../taskbar/__stories__/icons';
import { DesktopIcon } from '../index';

const meta: Meta<typeof DesktopIcon> = {
	title: 'Desktop shell/DesktopIcon',
	id: 'components-desktopicon',
	component: DesktopIcon,
	parameters: {
		layout: 'fullscreen',
	},
	decorators: [
		(Story) => (
			<div
				style={{
					display: 'flex',
					alignItems: 'flex-start',
					gap: 16,
					minHeight: 160,
					padding: 16,
					background: '#008080',
				}}
			>
				<Story />
			</div>
		),
	],
};
export default meta;
type Story = StoryObj<typeof DesktopIcon>;

export const Default: Story = {
	args: {
		icon: <ComputerIcon />,
		label: 'My Computer',
	},
};

export const Selected: Story = {
	args: {
		icon: <FolderIcon />,
		label: 'My Documents',
		selected: true,
	},
};

export const LongLabel: Story = {
	args: {
		icon: <FolderIcon />,
		label: 'Shortcut to Holiday Photos 1998',
	},
};

export const Disabled: Story = {
	args: {
		icon: <BinIcon />,
		label: 'Recycle Bin',
		disabled: true,
	},
};

const shortcuts = [
	{ id: 'computer', label: 'My Computer', icon: <ComputerIcon /> },
	{ id: 'documents', label: 'My Documents', icon: <FolderIcon /> },
	{ id: 'bin', label: 'Recycle Bin', icon: <BinIcon /> },
];

/**
 * One selection shared by a group of icons. Double click or press Enter to
 * open one.
 */
export const Group: Story = {
	render: () => {
		const [selectedId, setSelectedId] = useState<string | null>(null);
		const [opened, setOpened] = useState('nothing yet');
		return (
			<>
				{shortcuts.map((shortcut) => (
					<DesktopIcon
						key={shortcut.id}
						icon={shortcut.icon}
						label={shortcut.label}
						selected={selectedId === shortcut.id}
						onSelectionChange={(selected) =>
							setSelectedId((current) =>
								selected
									? shortcut.id
									: current === shortcut.id
										? null
										: current,
							)
						}
						onOpen={() => setOpened(shortcut.label)}
					/>
				))}
				<span style={{ color: '#fff', font: '11px sans-serif' }}>
					Opened: {opened}
				</span>
			</>
		);
	},
};
