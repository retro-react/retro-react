import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { Text } from '../../../components/text';
import {
	ComputerIcon,
	DocumentIcon,
	FolderIcon,
} from '../../taskbar/__stories__/icons';
import { Tree, TreeNodeData } from '../index';

const meta: Meta<typeof Tree> = {
	title: 'App chrome/Tree',
	id: 'components-tree',
	component: Tree,
	parameters: {
		docs: {
			description: {
				component:
					'Hierarchical tree view styled after the Windows 95 Explorer. Supports expand/collapse, selection and arbitrary node content.',
			},
		},
	},
	argTypes: {
		variant: {
			control: 'inline-radio',
			options: ['default', 'file-manager', 'explorer'],
			description: 'Visual treatment of the tree container and nodes.',
		},
		defaultCollapsed: {
			control: 'boolean',
			description: 'When true, all nodes start collapsed.',
		},
		data: { control: false },
	},
};

export default meta;
type Story = StoryObj<typeof Tree>;

const fileSystemData = [
	{
		label: 'C:\\',
		children: [
			{
				label: 'Windows',
				children: [
					{ label: 'System' },
					{ label: 'System32' },
					{ label: 'Temp' },
				],
			},
			{
				label: 'Program Files',
				children: [
					{
						label: 'Microsoft Office',
						children: [{ label: 'WINWORD.EXE' }, { label: 'EXCEL.EXE' }],
					},
					{ label: 'Adobe' },
				],
			},
			{
				label: 'Documents',
				children: [
					{ label: 'README.TXT' },
					{ label: 'AUTOEXEC.BAT' },
					{ label: 'CONFIG.SYS' },
				],
			},
		],
	},
];

export const Default: Story = {
	args: {
		variant: 'default',
		defaultCollapsed: false,
		data: fileSystemData,
	},
};

export const Variants: Story = {
	render: () => (
		<div
			style={{
				display: 'grid',
				gridTemplateColumns: 'repeat(3, 1fr)',
				gap: 16,
			}}
		>
			<div>
				<Text variant="h6">Default</Text>
				<Tree variant="default" data={fileSystemData} />
			</div>
			<div>
				<Text variant="h6">File Manager</Text>
				<Tree variant="file-manager" data={fileSystemData} />
			</div>
			<div>
				<Text variant="h6">Explorer</Text>
				<Tree variant="explorer" data={fileSystemData} />
			</div>
		</div>
	),
};

export const WithContent: Story = {
	args: {
		variant: 'default',
		data: [
			{
				label: 'Documents',
				content: <Text variant="body2">Important files and documents.</Text>,
				children: [
					{
						label: 'README.TXT',
						content: (
							<Text variant="body2">
								Project documentation and setup instructions.
							</Text>
						),
					},
					{
						label: 'Reports',
						children: [
							{
								label: 'Monthly Report.doc',
								content: (
									<Text variant="body2">Financial summary for the month.</Text>
								),
							},
						],
					},
				],
			},
		],
	},
};

export const WithSelection: Story = {
	render: () => {
		const [selectedNode, setSelectedNode] =
			React.useState<string>('README.TXT');
		return (
			<div>
				<Text variant="body2">Selected: {selectedNode || 'None'}</Text>
				<Tree
					variant="default"
					selectedNode={selectedNode}
					onNodeSelect={setSelectedNode}
					data={fileSystemData}
				/>
			</div>
		);
	},
};

export const ControlledExpansion: Story = {
	render: () => {
		const [expanded, setExpanded] = React.useState<string[]>([]);
		return (
			<div>
				<Text variant="body2">Expanded: {expanded.join(', ') || 'None'}</Text>
				<Tree
					data={fileSystemData}
					expandedNodes={expanded}
					onNodeToggle={(label, isExpanded) =>
						setExpanded((current) =>
							isExpanded
								? [...current, label]
								: current.filter((other) => other !== label),
						)
					}
				/>
			</div>
		);
	},
};

// An open folder on the same 16px grid as the story icons.
const OpenFolderIcon = () => (
	<svg
		width={16}
		height={16}
		viewBox="0 0 16 16"
		shapeRendering="crispEdges"
		aria-hidden="true"
	>
		<path fill="#000" d="M1 2h6v2H1zM1 3h12v3H1zM1 6h14v8H1z" />
		<path fill="#ffe680" d="M2 3h4v1H2zM2 4h10v2H2z" />
		<path fill="#e8b800" d="M3 7h11v6H3z" />
		<path fill="#a07800" d="M3 12h11v1H3z" />
	</svg>
);

const folder = (
	id: string,
	label: string,
	children: TreeNodeData[],
): TreeNodeData => ({
	id,
	label,
	icon: <FolderIcon size={16} />,
	expandedIcon: <OpenFolderIcon />,
	children,
});

const file = (id: string, label: string): TreeNodeData => ({
	id,
	label,
	icon: <DocumentIcon size={16} />,
});

const projectData: TreeNodeData[] = [
	{
		id: 'pc',
		label: 'My Computer',
		icon: <ComputerIcon size={16} />,
		children: [
			folder('work', 'Work', [
				folder('work-notes', 'Notes', [file('work-plan', 'plan.txt')]),
			]),
			folder('home', 'Home', [
				folder('home-notes', 'Notes', [file('home-list', 'list.txt')]),
			]),
		],
	},
];

/**
 * Nodes with an `id` are selected, expanded and reported by that id, so the
 * two folders called Notes stay apart. `icon` and `expandedIcon` replace the
 * built-in folder and document pictures.
 */
export const WithIdsAndIcons: Story = {
	render: () => {
		const [selectedNode, setSelectedNode] = React.useState('home-notes');
		return (
			<div>
				<Text variant="body2">Selected id: {selectedNode}</Text>
				<Tree
					aria-label="Folders"
					variant="file-manager"
					data={projectData}
					selectedNode={selectedNode}
					onNodeSelect={setSelectedNode}
				/>
			</div>
		);
	},
};
