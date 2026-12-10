import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ContextMenu } from '../../contextmenu';
import { MenuItem, MenuSeparator } from '../../menu';
import {
	DocumentIcon,
	FolderIcon,
	NotepadIcon,
} from '../../taskbar/__stories__/icons';
import { ListView, ListViewItem, ListViewSortDirection } from '../index';

const meta: Meta<typeof ListView> = {
	title: 'App chrome/ListView',
	id: 'components-listview',
	component: ListView,
	argTypes: {
		view: {
			control: { type: 'select' },
			options: ['icons', 'list', 'details'],
		},
		selectionMode: {
			control: { type: 'select' },
			options: ['single', 'multiple'],
		},
	},
	decorators: [
		(Story) => (
			<div style={{ maxWidth: 520, padding: 8, background: '#c0c0c0' }}>
				<Story />
			</div>
		),
	],
};
export default meta;
type Story = StoryObj<typeof ListView>;

const files = [
	{ name: 'Games', type: 'File Folder', kb: 0, modified: '25/06/98' },
	{ name: 'My Documents', type: 'File Folder', kb: 0, modified: '12/03/98' },
	{ name: 'autoexec.bat', type: 'Batch File', kb: 1, modified: '24/08/95' },
	{ name: 'config.sys', type: 'System File', kb: 1, modified: '24/08/95' },
	{ name: 'letter.doc', type: 'Document', kb: 24, modified: '02/11/97' },
	{ name: 'notes.txt', type: 'Text Document', kb: 3, modified: '19/01/98' },
	{ name: 'readme.txt', type: 'Text Document', kb: 12, modified: '25/06/98' },
	{ name: 'todo.txt', type: 'Text Document', kb: 2, modified: '30/04/98' },
];

const iconFor = (type: string, size: number) => {
	if (type === 'File Folder') return <FolderIcon size={size} />;
	if (type === 'Text Document') return <NotepadIcon size={size} />;
	return <DocumentIcon size={size} />;
};

const toItems = (rows: typeof files, iconSize: number): ListViewItem[] =>
	rows.map((file) => ({
		id: file.name,
		label: file.name,
		icon: iconFor(file.type, iconSize),
		values: {
			size: file.kb ? `${file.kb} KB` : '',
			type: file.type,
			modified: file.modified,
		},
	}));

const columns = [
	{ key: 'name', label: 'Name', width: 'minmax(140px, 2fr)' },
	{ key: 'size', label: 'Size', width: 70 },
	{ key: 'type', label: 'Type' },
	{ key: 'modified', label: 'Modified', width: 90 },
];

export const Default: Story = {
	args: {
		'aria-label': 'Files',
		items: toItems(files, 32),
		view: 'icons',
		defaultSelectedIds: ['Games'],
		sx: { height: 220 },
	},
};

export const List: Story = {
	args: {
		'aria-label': 'Files',
		items: toItems(files, 16),
		view: 'list',
		defaultSelectedIds: ['notes.txt'],
		sx: { height: 110 },
	},
};

export const Details: Story = {
	args: {
		'aria-label': 'Files',
		items: toItems(files, 16),
		view: 'details',
		columns,
		defaultSelectedIds: ['letter.doc'],
		sx: { height: 180 },
	},
};

/**
 * Ctrl click toggles, Shift click selects a range, Ctrl+A selects all.
 */
export const MultipleSelection: Story = {
	args: {
		'aria-label': 'Files',
		items: toItems(files, 16),
		view: 'details',
		columns,
		selectionMode: 'multiple',
		defaultSelectedIds: ['autoexec.bat', 'config.sys', 'notes.txt'],
		sx: { height: 180 },
	},
};

/**
 * The list does not sort on its own: `onSort` reports the clicked column and
 * the story sorts the rows.
 */
export const Sortable: Story = {
	render: () => {
		const [sortKey, setSortKey] = useState('name');
		const [direction, setDirection] =
			useState<ListViewSortDirection>('ascending');

		const field = { name: 'name', size: 'kb', type: 'type' }[sortKey] as
			'name' | 'kb' | 'type';
		const sorted = [...files].sort((a, b) => {
			const order =
				field === 'kb' ? a.kb - b.kb : a[field].localeCompare(b[field]);
			return direction === 'ascending' ? order : -order;
		});

		return (
			<ListView
				aria-label="Files"
				view="details"
				items={toItems(sorted, 16)}
				columns={columns.map((column) => ({
					...column,
					sortable: column.key !== 'modified',
				}))}
				sortKey={sortKey}
				sortDirection={direction}
				onSort={(key) => {
					setDirection(
						key === sortKey && direction === 'ascending'
							? 'descending'
							: 'ascending',
					);
					setSortKey(key);
				}}
				sx={{ height: 180 }}
			/>
		);
	},
};

export const OpenAndSelect: Story = {
	render: () => {
		const [selectedIds, setSelectedIds] = useState<string[]>([]);
		const [opened, setOpened] = useState('nothing yet');
		return (
			<div style={{ font: '11px sans-serif' }}>
				<ListView
					aria-label="Files"
					items={toItems(files, 32)}
					selectionMode="multiple"
					selectedIds={selectedIds}
					onSelectionChange={setSelectedIds}
					onOpen={(item) => setOpened(item.id)}
					sx={{ height: 200 }}
				/>
				<p>Selected: {selectedIds.join(', ') || 'none'}</p>
				<p>Opened: {opened}</p>
			</div>
		);
	},
};

/**
 * Right click, Shift+F10 or the ContextMenu key selects the item and calls
 * `onItemContextMenu`. A right click on an item that is already part of a
 * multiple selection keeps the selection. Wrap the list in a `ContextMenu`
 * and choose its items from what is selected.
 */
export const WithContextMenu: Story = {
	render: () => {
		const [selectedIds, setSelectedIds] = useState<string[]>([]);
		const [log, setLog] = useState('nothing yet');
		const count = selectedIds.length;
		return (
			<div style={{ font: '11px sans-serif' }}>
				<ContextMenu
					menuLabel={count ? 'Selection' : 'Folder'}
					menu={
						count ? (
							<>
								<MenuItem onClick={() => setLog(`Open ${selectedIds}`)}>
									Open
								</MenuItem>
								<MenuSeparator />
								<MenuItem
									onClick={() => setLog(`Delete ${selectedIds.join(', ')}`)}
								>
									Delete {count > 1 ? `${count} items` : ''}
								</MenuItem>
								<MenuItem disabled={count > 1}>Rename</MenuItem>
							</>
						) : (
							<>
								<MenuItem onClick={() => setLog('New Folder')}>
									New Folder
								</MenuItem>
								<MenuItem onClick={() => setLog('Refresh')}>Refresh</MenuItem>
							</>
						)
					}
				>
					<ListView
						aria-label="Files"
						items={toItems(files, 16)}
						view="details"
						columns={columns}
						selectionMode="multiple"
						selectedIds={selectedIds}
						onSelectionChange={setSelectedIds}
						onItemContextMenu={(item) => setLog(`Menu for ${item.id}`)}
						sx={{ height: 180 }}
					/>
				</ContextMenu>
				<p>Last action: {log}</p>
			</div>
		);
	},
};
