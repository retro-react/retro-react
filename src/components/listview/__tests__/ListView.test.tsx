import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { ContextMenu } from '../../contextmenu';
import { MenuItem } from '../../menu';
import { ListView } from '../ListView';

const items = [
	{ id: 'a', label: 'Apple.txt', values: { size: '1 KB' } },
	{ id: 'b', label: 'Banana.txt', values: { size: '2 KB' } },
	{ id: 'c', label: 'Cherry.txt', values: { size: '3 KB' } },
	{ id: 'd', label: 'Damson.txt', values: { size: '4 KB' } },
];

const columns = [
	{ key: 'name', label: 'Name' },
	{ key: 'size', label: 'Size' },
];

const renderList = (
	props: Partial<React.ComponentProps<typeof ListView>> = {},
) =>
	render(<ListView aria-label="Files" items={items} view="list" {...props} />);

const option = (name: string) => screen.getByRole('option', { name });
const selectedNames = () =>
	screen.getAllByRole('option', { selected: true }).map((el) => el.textContent);

describe('ListView semantics', () => {
	it('is a listbox with options in icons and list view', () => {
		renderList({ view: 'icons' });
		const listbox = screen.getByRole('listbox', { name: 'Files' });
		expect(listbox).toHaveClass('listview-root', 'retro-ui');
		expect(listbox).not.toHaveAttribute('aria-multiselectable');
		expect(screen.getAllByRole('option')).toHaveLength(4);
	});

	it('is a grid with column headers and rows in details view', () => {
		renderList({ view: 'details', columns, selectionMode: 'multiple' });
		const grid = screen.getByRole('grid', { name: 'Files' });
		expect(grid).toHaveAttribute('aria-multiselectable', 'true');
		expect(screen.getAllByRole('columnheader')).toHaveLength(2);
		const row = screen.getByRole('row', { name: /Banana/ });
		expect(within(row).getAllByRole('gridcell')).toHaveLength(2);
		expect(within(row).getByText('2 KB')).toBeInTheDocument();
	});

	it('points aria-activedescendant at the active item', async () => {
		renderList();
		const listbox = screen.getByRole('listbox');
		expect(listbox).toHaveAttribute(
			'aria-activedescendant',
			option('Apple.txt').id,
		);
		await userEvent.click(option('Cherry.txt'));
		expect(listbox).toHaveAttribute(
			'aria-activedescendant',
			option('Cherry.txt').id,
		);
	});

	it('forwards its ref', () => {
		const ref = createRef<HTMLDivElement>();
		renderList({ ref });
		expect(ref.current).toBe(screen.getByRole('listbox'));
	});
});

describe('ListView single selection', () => {
	it('selects one item on click', async () => {
		const onSelectionChange = vi.fn();
		renderList({ onSelectionChange });
		await userEvent.click(option('Banana.txt'));
		await userEvent.click(option('Cherry.txt'));
		expect(onSelectionChange).toHaveBeenLastCalledWith(['c']);
		expect(selectedNames()).toEqual(['Cherry.txt']);
	});

	it('ignores Ctrl and Shift clicks for adding to the selection', async () => {
		const user = userEvent.setup();
		renderList({ defaultSelectedIds: ['a'] });
		await user.keyboard('{Control>}');
		await user.click(option('Cherry.txt'));
		await user.keyboard('{/Control}');
		expect(selectedNames()).toEqual(['Cherry.txt']);
	});

	it('moves the selection with the arrow keys, Home and End', async () => {
		renderList({ defaultSelectedIds: ['a'] });
		screen.getByRole('listbox').focus();
		await userEvent.keyboard('{ArrowDown}');
		expect(selectedNames()).toEqual(['Banana.txt']);
		await userEvent.keyboard('{End}');
		expect(selectedNames()).toEqual(['Damson.txt']);
		await userEvent.keyboard('{ArrowDown}');
		expect(selectedNames()).toEqual(['Damson.txt']);
		await userEvent.keyboard('{Home}{ArrowUp}');
		expect(selectedNames()).toEqual(['Apple.txt']);
	});

	it('uses Left and Right in icons view', async () => {
		renderList({ view: 'icons', defaultSelectedIds: ['a'] });
		screen.getByRole('listbox').focus();
		await userEvent.keyboard('{ArrowRight}{ArrowRight}{ArrowLeft}');
		expect(selectedNames()).toEqual(['Banana.txt']);
	});

	it('selects the active item with Space', async () => {
		const onSelectionChange = vi.fn();
		renderList({ onSelectionChange });
		screen.getByRole('listbox').focus();
		await userEvent.keyboard(' ');
		expect(onSelectionChange).toHaveBeenCalledWith(['a']);
	});

	it('clears the selection on a click on the empty background', async () => {
		const onSelectionChange = vi.fn();
		const { container } = renderList({
			defaultSelectedIds: ['a'],
			onSelectionChange,
		});
		// eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
		await userEvent.click(container.querySelector('.listview-body') as Element);
		expect(onSelectionChange).toHaveBeenCalledWith([]);
	});

	it('does not change on its own when controlled', async () => {
		const onSelectionChange = vi.fn();
		renderList({ selectedIds: ['a'], onSelectionChange });
		await userEvent.click(option('Banana.txt'));
		expect(onSelectionChange).toHaveBeenCalledWith(['b']);
		expect(selectedNames()).toEqual(['Apple.txt']);
	});
});

describe('ListView multiple selection', () => {
	it('toggles items with Ctrl click', async () => {
		const user = userEvent.setup();
		renderList({ selectionMode: 'multiple' });
		await user.click(option('Apple.txt'));
		await user.keyboard('{Control>}');
		await user.click(option('Cherry.txt'));
		expect(selectedNames()).toEqual(['Apple.txt', 'Cherry.txt']);
		await user.click(option('Apple.txt'));
		await user.keyboard('{/Control}');
		expect(selectedNames()).toEqual(['Cherry.txt']);
	});

	it('selects a range with Shift click, reported in item order', async () => {
		const user = userEvent.setup();
		const onSelectionChange = vi.fn();
		renderList({ selectionMode: 'multiple', onSelectionChange });
		await user.click(option('Damson.txt'));
		await user.keyboard('{Shift>}');
		await user.click(option('Banana.txt'));
		await user.keyboard('{/Shift}');
		expect(onSelectionChange).toHaveBeenLastCalledWith(['b', 'c', 'd']);
	});

	it('extends the selection with Shift and the arrow keys', async () => {
		renderList({ selectionMode: 'multiple', defaultSelectedIds: ['b'] });
		screen.getByRole('listbox').focus();
		await userEvent.keyboard('{Shift>}{ArrowDown}{ArrowDown}{/Shift}');
		expect(selectedNames()).toEqual(['Banana.txt', 'Cherry.txt', 'Damson.txt']);
		await userEvent.keyboard('{Shift>}{ArrowUp}{/Shift}');
		expect(selectedNames()).toEqual(['Banana.txt', 'Cherry.txt']);
	});

	it('moves with Ctrl and arrows without selecting, then toggles with Ctrl Space', async () => {
		renderList({ selectionMode: 'multiple', defaultSelectedIds: ['a'] });
		screen.getByRole('listbox').focus();
		const user = userEvent.setup();
		await user.keyboard('{Control>}{ArrowDown}{ArrowDown}');
		expect(selectedNames()).toEqual(['Apple.txt']);
		await user.keyboard(' {/Control}');
		expect(selectedNames()).toEqual(['Apple.txt', 'Cherry.txt']);
	});

	it('selects everything with Ctrl A', async () => {
		renderList({ selectionMode: 'multiple' });
		screen.getByRole('listbox').focus();
		await userEvent.keyboard('{Control>}a{/Control}');
		expect(selectedNames()).toHaveLength(4);
	});
});

describe('ListView open', () => {
	it('opens on double click', async () => {
		const onOpen = vi.fn();
		renderList({ onOpen });
		await userEvent.dblClick(option('Banana.txt'));
		expect(onOpen).toHaveBeenCalledWith(items[1]);
	});

	it('opens the active item on Enter', async () => {
		const onOpen = vi.fn();
		renderList({ onOpen, defaultSelectedIds: ['c'] });
		screen.getByRole('listbox').focus();
		await userEvent.keyboard('{Enter}');
		expect(onOpen).toHaveBeenCalledWith(items[2]);
	});

	it('runs the consumer onKeyDown first and respects preventDefault', async () => {
		const onOpen = vi.fn();
		const onKeyDown = vi.fn((event: React.KeyboardEvent) =>
			event.preventDefault(),
		);
		renderList({ onOpen, onKeyDown });
		screen.getByRole('listbox').focus();
		await userEvent.keyboard('{Enter}');
		expect(onKeyDown).toHaveBeenCalled();
		expect(onOpen).not.toHaveBeenCalled();
	});
});

describe('ListView details headers', () => {
	it('renders plain headers without onSort', () => {
		renderList({ view: 'details', columns });
		expect(screen.queryByRole('button')).not.toBeInTheDocument();
	});

	it('calls onSort with the column key and marks the sorted column', async () => {
		const onSort = vi.fn();
		renderList({
			view: 'details',
			columns: [columns[0], { ...columns[1], sortable: false }],
			onSort,
			sortKey: 'name',
			sortDirection: 'descending',
		});
		expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveAttribute(
			'aria-sort',
			'descending',
		);
		expect(screen.getAllByRole('button')).toHaveLength(1);
		await userEvent.click(screen.getByRole('button', { name: 'Name' }));
		expect(onSort).toHaveBeenCalledWith('name');
	});

	it('keeps row selection keys away from the header buttons', async () => {
		const onOpen = vi.fn();
		renderList({ view: 'details', columns, onSort: vi.fn(), onOpen });
		screen.getByRole('button', { name: 'Size' }).focus();
		await userEvent.keyboard('{Enter}');
		expect(onOpen).not.toHaveBeenCalled();
	});

	it('selects rows in details view', async () => {
		renderList({ view: 'details', columns });
		await userEvent.click(screen.getByText('3 KB'));
		expect(screen.getByRole('row', { name: /Cherry/ })).toHaveAttribute(
			'aria-selected',
			'true',
		);
	});
});

describe('ListView on mount', () => {
	it('does not scroll the page to itself', () => {
		const scrollIntoView = vi.fn();
		Element.prototype.scrollIntoView = scrollIntoView;
		try {
			render(
				<ListView
					aria-label="Files"
					items={[
						{ id: 'a', label: 'A' },
						{ id: 'b', label: 'B' },
					]}
				/>,
			);
			expect(scrollIntoView).not.toHaveBeenCalled();
		} finally {
			// jsdom has no scrollIntoView of its own.
			delete (Element.prototype as { scrollIntoView?: unknown }).scrollIntoView;
		}
	});
});

describe('ListView context menu', () => {
	it('selects the item under a right click and reports it', async () => {
		const onItemContextMenu = vi.fn();
		renderList({ onItemContextMenu });
		await userEvent.pointer({
			keys: '[MouseRight]',
			target: option('Cherry.txt'),
		});
		expect(selectedNames()).toEqual(['Cherry.txt']);
		expect(onItemContextMenu).toHaveBeenCalledTimes(1);
		expect(onItemContextMenu.mock.calls[0][0]).toMatchObject({ id: 'c' });
		expect(onItemContextMenu.mock.calls[0][1].type).toBe('contextmenu');
	});

	it('keeps a multiple selection that contains the item', async () => {
		renderList({
			selectionMode: 'multiple',
			defaultSelectedIds: ['a', 'c'],
			onItemContextMenu: () => {},
		});
		await userEvent.pointer({
			keys: '[MouseRight]',
			target: option('Cherry.txt'),
		});
		expect(selectedNames()).toEqual(['Apple.txt', 'Cherry.txt']);
		fireEvent.contextMenu(option('Banana.txt'));
		expect(selectedNames()).toEqual(['Banana.txt']);
	});

	it('selects the row in details view', async () => {
		const onItemContextMenu = vi.fn();
		renderList({ view: 'details', columns, onItemContextMenu });
		await userEvent.pointer({
			keys: '[MouseRight]',
			target: screen.getByText('2 KB'),
		});
		expect(screen.getByRole('row', { name: /Banana/ })).toHaveAttribute(
			'aria-selected',
			'true',
		);
		expect(onItemContextMenu.mock.calls[0][0]).toMatchObject({ id: 'b' });
	});

	it('reports the focused item on Shift+F10 and the ContextMenu key', async () => {
		const onItemContextMenu = vi.fn();
		renderList({ onItemContextMenu });
		await userEvent.tab();
		await userEvent.keyboard('{ArrowDown}{Shift>}{F10}{/Shift}');
		expect(onItemContextMenu).toHaveBeenLastCalledWith(
			expect.objectContaining({ id: 'b' }),
			expect.objectContaining({ key: 'F10' }),
		);
		await userEvent.keyboard('{ArrowDown}{ContextMenu}');
		expect(onItemContextMenu).toHaveBeenLastCalledWith(
			expect.objectContaining({ id: 'c' }),
			expect.objectContaining({ key: 'ContextMenu' }),
		);
		expect(selectedNames()).toEqual(['Cherry.txt']);
	});

	it('skips its own handling when the consumer prevents default', async () => {
		const onItemContextMenu = vi.fn();
		renderList({
			onItemContextMenu,
			onContextMenu: (event) => event.preventDefault(),
		});
		await userEvent.pointer({
			keys: '[MouseRight]',
			target: option('Cherry.txt'),
		});
		expect(onItemContextMenu).not.toHaveBeenCalled();
		expect(screen.queryAllByRole('option', { selected: true })).toHaveLength(0);
	});

	it('leaves the selection alone on a right click without onItemContextMenu', async () => {
		const onSelectionChange = vi.fn();
		renderList({ defaultSelectedIds: ['a'], onSelectionChange });
		await userEvent.pointer({
			keys: '[MouseRight]',
			target: option('Cherry.txt'),
		});
		// eslint-disable-next-line testing-library/no-node-access
		const body = screen.getByRole('listbox').querySelector('.listview-body')!;
		await userEvent.pointer({ keys: '[MouseRight]', target: body });
		await userEvent.keyboard('{ContextMenu}');
		expect(selectedNames()).toEqual(['Apple.txt']);
		expect(onSelectionChange).not.toHaveBeenCalled();
	});

	it('clears the selection on a right click on the background', async () => {
		renderList({ defaultSelectedIds: ['a'], onItemContextMenu: () => {} });
		// eslint-disable-next-line testing-library/no-node-access
		const body = screen.getByRole('listbox').querySelector('.listview-body')!;
		await userEvent.pointer({ keys: '[MouseRight]', target: body });
		expect(screen.queryAllByRole('option', { selected: true })).toHaveLength(0);
	});

	it('opens a surrounding ContextMenu for the selected item', async () => {
		render(
			<ContextMenu menu={<MenuItem>Open</MenuItem>}>
				<ListView
					aria-label="Files"
					items={items}
					view="list"
					onItemContextMenu={() => {}}
				/>
			</ContextMenu>,
		);
		const damson = option('Damson.txt');
		await userEvent.pointer({ keys: '[MouseRight]', target: damson });
		expect(damson).toHaveAttribute('aria-selected', 'true');
		expect(screen.getByRole('menu')).toBeInTheDocument();
	});
});
