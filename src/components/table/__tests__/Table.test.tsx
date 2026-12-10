import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Table } from '../Table';

const headers = ['Name', 'Age'];
const data = [
	['Cara', 30],
	['Abe', 41],
	['Bo', 25],
];

const firstColumn = () =>
	screen
		.getAllByRole('row')
		.slice(1)
		.map((row) => within(row).getAllByRole('cell')[0].textContent);

describe('Table', () => {
	it('sorts from the keyboard and reports aria-sort', async () => {
		render(<Table headers={headers} data={data} sortable />);
		const nameHeader = screen.getByRole('columnheader', { name: 'Name' });
		expect(nameHeader).toHaveAttribute('aria-sort', 'none');

		await userEvent.tab();
		expect(screen.getByRole('button', { name: 'Name' })).toHaveFocus();
		await userEvent.keyboard('{Enter}');
		expect(firstColumn()).toEqual(['Abe', 'Bo', 'Cara']);
		expect(nameHeader).toHaveAttribute('aria-sort', 'ascending');

		await userEvent.keyboard('{Enter}');
		expect(firstColumn()).toEqual(['Cara', 'Bo', 'Abe']);
		expect(nameHeader).toHaveAttribute('aria-sort', 'descending');
	});

	it('has no sort buttons or aria-sort when not sortable', () => {
		render(<Table headers={headers} data={data} />);
		expect(screen.queryByRole('button')).not.toBeInTheDocument();
		expect(
			screen.getByRole('columnheader', { name: 'Name' }),
		).not.toHaveAttribute('aria-sort');
	});

	it('activates a clickable row with Enter and Space', async () => {
		const onRowClick = vi.fn();
		render(<Table headers={headers} data={data} onRowClick={onRowClick} />);
		await userEvent.tab();
		expect(screen.getAllByRole('row')[1]).toHaveFocus();
		await userEvent.keyboard('{Enter}');
		await userEvent.keyboard(' ');
		expect(onRowClick).toHaveBeenCalledTimes(2);
		expect(onRowClick).toHaveBeenLastCalledWith(data[0]);
	});

	it('does not make rows focusable without onRowClick', () => {
		render(<Table headers={headers} data={data} />);
		expect(screen.getAllByRole('row')[1]).not.toHaveAttribute('tabindex');
	});

	it('uses type="button" for the pagination buttons', () => {
		render(
			<Table
				headers={headers}
				data={data}
				pagination
				paginationOptions={{ pageSize: 2 }}
			/>,
		);
		screen
			.getAllByRole('button')
			.forEach((button) => expect(button).toHaveAttribute('type', 'button'));
	});

	it('slices with the same clamped page size it counts pages with', () => {
		render(
			<Table
				headers={headers}
				data={data}
				pagination
				paginationOptions={{ pageSize: 0 }}
			/>,
		);
		expect(screen.getByText('Page 1 of 3')).toBeInTheDocument();
		expect(firstColumn()).toEqual(['Cara']);
	});

	it('shows the requested page on the first render even when out of range', () => {
		render(
			<Table
				headers={headers}
				data={data}
				pagination
				paginationOptions={{ pageSize: 2, initialPage: 9 }}
			/>,
		);
		expect(screen.getByText('Page 2 of 2')).toBeInTheDocument();
		expect(firstColumn()).toEqual(['Bo']);
	});

	it('accepts a custom pagination label', () => {
		render(
			<Table
				headers={headers}
				data={data}
				pagination
				paginationOptions={{ pageSize: 2 }}
				paginationLabel={(page, total) => `Stranica ${page} od ${total}`}
			/>,
		);
		expect(screen.getByText('Stranica 1 od 2')).toBeInTheDocument();
	});

	it('pages with the next and previous buttons and disables them at the ends', async () => {
		render(
			<Table
				headers={headers}
				data={data}
				pagination
				paginationOptions={{ pageSize: 2 }}
			/>,
		);
		const previous = screen.getByRole('button', { name: 'Previous page' });
		const next = screen.getByRole('button', { name: 'Next page' });
		expect(previous).toBeDisabled();
		expect(firstColumn()).toEqual(['Cara', 'Abe']);

		await userEvent.click(next);
		expect(screen.getByText('Page 2 of 2')).toBeInTheDocument();
		expect(firstColumn()).toEqual(['Bo']);
		expect(next).toBeDisabled();

		await userEvent.click(previous);
		expect(firstColumn()).toEqual(['Cara', 'Abe']);
	});

	it('sorts numbers as numbers', async () => {
		render(<Table headers={headers} data={data} sortable />);
		await userEvent.click(screen.getByRole('button', { name: 'Age' }));
		expect(firstColumn()).toEqual(['Bo', 'Cara', 'Abe']);
	});

	it('leaves keys pressed inside a cell control to that control', async () => {
		const onRowClick = vi.fn();
		render(
			<Table
				headers={['Name', 'Action']}
				data={[['Cara', <button key="edit">Edit</button>]]}
				onRowClick={onRowClick}
			/>,
		);
		screen.getByRole('button', { name: 'Edit' }).focus();
		await userEvent.keyboard('{Enter}');
		// Enter clicks the button, and that click bubbles to the row once.
		expect(onRowClick).toHaveBeenCalledTimes(1);
	});

	it('puts the ref, id and class names on the table element', () => {
		const ref = createRef<HTMLTableElement>();
		render(
			<Table
				ref={ref}
				id="people"
				className="mine"
				headers={headers}
				data={data}
			/>,
		);
		expect(ref.current).toBe(screen.getByRole('table'));
		expect(ref.current).toHaveAttribute('id', 'people');
		expect(ref.current).toHaveClass('table-root', 'retro-ui', 'mine');
	});

	describe('scrolling wrapper', () => {
		const sizes = (scrollHeight: number, clientHeight: number) => {
			vi.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockReturnValue(
				scrollHeight,
			);
			vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(
				clientHeight,
			);
		};
		// eslint-disable-next-line testing-library/no-node-access
		const wrapper = () => screen.getByRole('table').parentElement;

		afterEach(() => vi.restoreAllMocks());

		it('is a named region with a tab stop when the rows overflow', async () => {
			sizes(500, 240);
			render(
				<Table
					aria-label="People"
					headers={headers}
					data={data}
					maxHeight="240px"
				/>,
			);
			const region = screen.getByRole('region', { name: 'People' });
			expect(region).toHaveAttribute('tabindex', '0');
			expect(region).toContainElement(screen.getByRole('table'));
			await userEvent.tab();
			expect(region).toHaveFocus();
		});

		it('is a tab stop without a role when the table has no name', () => {
			sizes(500, 240);
			render(<Table headers={headers} data={data} maxHeight="240px" />);
			expect(wrapper()).toHaveAttribute('tabindex', '0');
			expect(screen.queryByRole('region')).not.toBeInTheDocument();
		});

		it('is not a tab stop when the rows fit', () => {
			sizes(240, 240);
			render(
				<Table
					aria-label="People"
					headers={headers}
					data={data}
					maxHeight="240px"
				/>,
			);
			expect(wrapper()).not.toHaveAttribute('tabindex');
			expect(screen.queryByRole('region')).not.toBeInTheDocument();
		});

		it('is not a tab stop without maxHeight', () => {
			sizes(500, 240);
			render(<Table aria-label="People" headers={headers} data={data} />);
			expect(wrapper()).not.toHaveAttribute('tabindex');
		});
	});
});
