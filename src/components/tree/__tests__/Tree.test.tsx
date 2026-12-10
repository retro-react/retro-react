import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Tree } from '../Tree';

const data = [
	{
		label: 'Documents',
		children: [{ label: 'Resume.doc' }, { label: 'Letter.doc' }],
	},
	{ label: 'Readme.txt' },
];

const item = (name: string) =>
	// eslint-disable-next-line testing-library/no-node-access
	screen.getByText(name).closest('[role="treeitem"]') as HTMLElement;

describe('Tree', () => {
	it('makes the first node the tab stop before anything is focused', async () => {
		render(<Tree data={data} />);
		expect(item('Documents')).toHaveAttribute('tabindex', '0');
		expect(item('Resume.doc')).toHaveAttribute('tabindex', '-1');
		await userEvent.tab();
		expect(item('Documents')).toHaveFocus();
	});

	it('navigates with the arrow keys from the default tab stop', async () => {
		render(<Tree data={data} />);
		await userEvent.tab();
		await userEvent.keyboard('{ArrowDown}');
		expect(item('Resume.doc')).toHaveFocus();
		expect(item('Resume.doc')).toHaveAttribute('tabindex', '0');
		expect(item('Documents')).toHaveAttribute('tabindex', '-1');
	});

	it('moves focus to the ancestor when its subtree collapses', async () => {
		render(<Tree data={data} />);
		await userEvent.click(screen.getByText('Letter.doc'));
		expect(item('Letter.doc')).toHaveFocus();

		await userEvent.click(screen.getByText('−'));
		expect(item('Documents')).toHaveAttribute('aria-expanded', 'false');
		expect(item('Documents')).toHaveFocus();
		expect(item('Documents')).toHaveAttribute('tabindex', '0');
	});

	it('groups child nodes and applies the documented node class', () => {
		render(<Tree data={data} />);
		const group = screen.getByRole('group');
		expect(group).toContainElement(item('Resume.doc'));
		expect(item('Documents')).toHaveClass('tree-node');
		expect(item('Resume.doc')).toHaveClass('tree-node');
	});

	it('still handles keys when the consumer passes onKeyDown', async () => {
		const onKeyDown = vi.fn();
		render(<Tree data={data} onKeyDown={onKeyDown} />);
		await userEvent.tab();
		await userEvent.keyboard('{ArrowDown}');
		expect(onKeyDown).toHaveBeenCalled();
		expect(item('Resume.doc')).toHaveFocus();
	});
});

describe('Tree keyboard and ARIA', () => {
	it('names each node by its own label only', () => {
		render(<Tree data={data} />);
		expect(
			screen.getByRole('treeitem', { name: 'Documents' }),
		).toBeInTheDocument();
		expect(screen.getAllByRole('treeitem')).toHaveLength(4);
	});

	it('labels each node by its own visible label element', () => {
		render(
			<>
				<Tree data={data} />
				<Tree data={data} />
			</>,
		);
		const [first, second] = screen.getAllByRole('treeitem', {
			name: 'Documents',
		});
		expect(first).not.toHaveAttribute('aria-label');
		const labelId = first.getAttribute('aria-labelledby') ?? '';
		// eslint-disable-next-line testing-library/no-node-access
		expect(document.getElementById(labelId)).toHaveTextContent(/^Documents$/);
		expect(second.getAttribute('aria-labelledby')).not.toBe(labelId);
	});

	it('moves to the first and last visible node with Home and End', async () => {
		render(<Tree data={data} />);
		await userEvent.tab();
		await userEvent.keyboard('{End}');
		expect(item('Readme.txt')).toHaveFocus();
		await userEvent.keyboard('{Home}');
		expect(item('Documents')).toHaveFocus();
	});

	it('collapses and expands with Left and Right and reports it', async () => {
		const onNodeToggle = vi.fn();
		render(<Tree data={data} onNodeToggle={onNodeToggle} />);
		await userEvent.tab();
		await userEvent.keyboard('{ArrowLeft}');
		expect(item('Documents')).toHaveAttribute('aria-expanded', 'false');
		expect(onNodeToggle).toHaveBeenLastCalledWith('Documents', false);

		await userEvent.keyboard('{ArrowRight}');
		expect(item('Documents')).toHaveAttribute('aria-expanded', 'true');
		expect(onNodeToggle).toHaveBeenLastCalledWith('Documents', true);

		// Right on an open node goes to its first child, Left goes back up.
		await userEvent.keyboard('{ArrowRight}');
		expect(item('Resume.doc')).toHaveFocus();
		await userEvent.keyboard('{ArrowLeft}');
		expect(item('Documents')).toHaveFocus();
	});

	it('selects the focused node with Enter and Space', async () => {
		const onNodeSelect = vi.fn();
		render(<Tree data={data} onNodeSelect={onNodeSelect} />);
		await userEvent.tab();
		await userEvent.keyboard('{ArrowDown}{Enter}');
		expect(onNodeSelect).toHaveBeenLastCalledWith('Resume.doc');
		await userEvent.keyboard('{ArrowDown} ');
		expect(onNodeSelect).toHaveBeenLastCalledWith('Letter.doc');
		expect(onNodeSelect).toHaveBeenCalledTimes(2);
	});

	it('selects on click and marks the selected node', async () => {
		const onNodeSelect = vi.fn();
		render(
			<Tree
				data={data}
				selectedNode="Readme.txt"
				onNodeSelect={onNodeSelect}
			/>,
		);
		expect(item('Readme.txt')).toHaveAttribute('aria-selected', 'true');
		expect(item('Documents')).toHaveAttribute('aria-selected', 'false');
		await userEvent.click(screen.getByText('Resume.doc'));
		expect(onNodeSelect).toHaveBeenCalledWith('Resume.doc');
	});

	it('starts collapsed with defaultCollapsed unless a node says otherwise', () => {
		render(
			<Tree
				defaultCollapsed
				data={[
					{ label: 'Closed', children: [{ label: 'a' }] },
					{ label: 'Open', collapsed: false, children: [{ label: 'b' }] },
				]}
			/>,
		);
		expect(item('Closed')).toHaveAttribute('aria-expanded', 'false');
		expect(item('Open')).toHaveAttribute('aria-expanded', 'true');
	});

	it('leaves expansion to the consumer when expandedNodes is set', async () => {
		const onNodeToggle = vi.fn();
		render(<Tree data={data} expandedNodes={[]} onNodeToggle={onNodeToggle} />);
		expect(item('Documents')).toHaveAttribute('aria-expanded', 'false');
		await userEvent.click(screen.getByText('+'));
		expect(onNodeToggle).toHaveBeenCalledWith('Documents', true);
		expect(item('Documents')).toHaveAttribute('aria-expanded', 'false');
	});

	it('skips its own key handling when the consumer prevents the event', async () => {
		render(<Tree data={data} onKeyDown={(event) => event.preventDefault()} />);
		await userEvent.tab();
		await userEvent.keyboard('{ArrowDown}');
		expect(item('Documents')).toHaveFocus();
	});
});

describe('Tree node ids', () => {
	const twins = [
		{
			id: 'work',
			label: 'Work',
			children: [{ id: 'work-notes', label: 'Notes' }],
		},
		{
			id: 'home',
			label: 'Home',
			children: [{ id: 'home-notes', label: 'Notes' }],
		},
	];
	const notes = () => screen.getAllByRole('treeitem', { name: 'Notes' });

	it('selects by id, so nodes with the same label stay apart', async () => {
		const onNodeSelect = vi.fn();
		const { rerender } = render(
			<Tree data={twins} onNodeSelect={onNodeSelect} />,
		);
		await userEvent.click(screen.getAllByText('Notes')[1]);
		expect(onNodeSelect).toHaveBeenCalledWith('home-notes');

		rerender(
			<Tree
				data={twins}
				selectedNode="home-notes"
				onNodeSelect={onNodeSelect}
			/>,
		);
		expect(notes()[0]).toHaveAttribute('aria-selected', 'false');
		expect(notes()[1]).toHaveAttribute('aria-selected', 'true');
	});

	it('expands by id when controlled and reports toggles by id', async () => {
		const onNodeToggle = vi.fn();
		render(
			<Tree
				data={twins}
				expandedNodes={['home']}
				onNodeToggle={onNodeToggle}
			/>,
		);
		expect(screen.getByRole('treeitem', { name: 'Work' })).toHaveAttribute(
			'aria-expanded',
			'false',
		);
		expect(screen.getByRole('treeitem', { name: 'Home' })).toHaveAttribute(
			'aria-expanded',
			'true',
		);
		await userEvent.click(screen.getAllByText('+')[0]);
		expect(onNodeToggle).toHaveBeenCalledWith('work', true);
	});

	it('keeps an uncontrolled node expanded when it moves', async () => {
		const { rerender } = render(<Tree data={twins} defaultCollapsed />);
		await userEvent.click(screen.getAllByText('+')[1]);
		expect(screen.getByRole('treeitem', { name: 'Home' })).toHaveAttribute(
			'aria-expanded',
			'true',
		);
		rerender(<Tree data={[twins[1], twins[0]]} defaultCollapsed />);
		expect(screen.getByRole('treeitem', { name: 'Home' })).toHaveAttribute(
			'aria-expanded',
			'true',
		);
		expect(screen.getByRole('treeitem', { name: 'Work' })).toHaveAttribute(
			'aria-expanded',
			'false',
		);
	});

	it('still identifies nodes without an id by label', async () => {
		const onNodeSelect = vi.fn();
		render(<Tree data={data} onNodeSelect={onNodeSelect} />);
		await userEvent.click(screen.getByText('Letter.doc'));
		expect(onNodeSelect).toHaveBeenCalledWith('Letter.doc');
	});

	it('draws the icon a node provides', async () => {
		render(
			<Tree
				data={[
					{
						label: 'Drive',
						icon: <span data-testid="closed" />,
						expandedIcon: <span data-testid="open" />,
						collapsed: true,
						children: [{ label: 'File', icon: <span data-testid="leaf" /> }],
					},
				]}
			/>,
		);
		expect(screen.getByTestId('closed')).toBeInTheDocument();
		await userEvent.click(screen.getByText('+'));
		expect(screen.getByTestId('open')).toBeInTheDocument();
		expect(screen.queryByTestId('closed')).not.toBeInTheDocument();
		expect(screen.getByTestId('leaf')).toBeInTheDocument();
	});

	it('keeps keyboard focus on a node with an id when the nodes swap', async () => {
		const onNodeSelect = vi.fn();
		const pair = [
			{ id: 'a', label: 'Alpha' },
			{ id: 'b', label: 'Beta' },
		];
		const { rerender } = render(
			<Tree data={pair} onNodeSelect={onNodeSelect} />,
		);
		await userEvent.tab();
		expect(item('Alpha')).toHaveFocus();
		rerender(<Tree data={[pair[1], pair[0]]} onNodeSelect={onNodeSelect} />);
		expect(item('Alpha')).toHaveFocus();
		expect(item('Alpha')).toHaveAttribute('tabindex', '0');
		expect(item('Beta')).toHaveAttribute('tabindex', '-1');
		await userEvent.keyboard('{Enter}');
		expect(onNodeSelect).toHaveBeenLastCalledWith('a');
		await userEvent.keyboard('{ArrowUp}');
		expect(item('Beta')).toHaveFocus();
	});

	it('keeps an id that looks like a path apart from that path', async () => {
		const error = vi.spyOn(console, 'error').mockImplementation(() => {});
		render(
			<Tree
				defaultCollapsed
				data={[
					{ id: 'root.1', label: 'First', children: [{ label: 'One' }] },
					{ label: 'Second', children: [{ label: 'Two' }] },
				]}
			/>,
		);
		await userEvent.click(screen.getAllByText('+')[0]);
		expect(item('First')).toHaveAttribute('aria-expanded', 'true');
		expect(item('Second')).toHaveAttribute('aria-expanded', 'false');
		expect(error).not.toHaveBeenCalled();
		error.mockRestore();
	});
});
