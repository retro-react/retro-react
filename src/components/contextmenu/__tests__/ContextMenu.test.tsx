import {
	act,
	fireEvent,
	render,
	screen,
	waitFor,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { MenuItem } from '../../menu';
import { ContextMenu, ContextMenuProps } from '../ContextMenu';

const Area = ({
	rootRef,
	...props
}: Partial<ContextMenuProps> & { rootRef?: React.Ref<HTMLDivElement> }) => (
	<>
		<ContextMenu
			ref={rootRef}
			menu={
				<>
					<MenuItem disabled>Paste</MenuItem>
					<MenuItem>Refresh</MenuItem>
					<MenuItem>Properties</MenuItem>
				</>
			}
			{...props}
		>
			<button>target</button>
		</ContextMenu>
		<button>outside</button>
	</>
);

const openWithMouse = async (x = 40, y = 60) => {
	fireEvent.contextMenu(screen.getByText('target'), {
		clientX: x,
		clientY: y,
		button: 2,
	});
	return screen.findByRole('menu');
};

describe('ContextMenu', () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it('shows no menu until asked', () => {
		render(<Area />);
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it('opens at the pointer on right click and blocks the browser menu', async () => {
		render(<Area />);
		const event = new MouseEvent('contextmenu', {
			bubbles: true,
			cancelable: true,
			clientX: 120,
			clientY: 80,
			button: 2,
		});
		act(() => {
			screen.getByText('target').dispatchEvent(event);
		});
		const menu = await screen.findByRole('menu', { name: 'Context menu' });
		expect(event.defaultPrevented).toBe(true);
		expect(menu).toHaveStyle({ left: '120px', top: '80px' });
		expect(screen.getAllByRole('menuitem')).toHaveLength(3);
	});

	it('renders the menu in a portal outside the trigger area', async () => {
		const ref = createRef<HTMLDivElement>();
		render(<Area rootRef={ref} className="custom" />);
		const menu = await openWithMouse();
		expect(ref.current).toHaveClass('contextmenu-root', 'custom');
		expect(ref.current).not.toContainElement(menu);
	});

	it('opens towards the other side when it would leave the viewport', async () => {
		vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
			width: 150,
			height: 100,
			left: 0,
			top: 0,
			right: 150,
			bottom: 100,
			x: 0,
			y: 0,
			toJSON: () => ({}),
		});
		render(<Area />);
		const menu = await openWithMouse(
			window.innerWidth - 10,
			window.innerHeight - 10,
		);
		expect(menu).toHaveStyle({
			left: `${window.innerWidth - 160}px`,
			top: `${window.innerHeight - 110}px`,
		});
	});

	it('moves to the new pointer position on a second right click', async () => {
		render(<Area />);
		await openWithMouse(10, 10);
		const menu = await openWithMouse(200, 150);
		expect(menu).toHaveStyle({ left: '200px', top: '150px' });
	});

	it.each([
		['Shift+F10', '{Shift>}{F10}{/Shift}'],
		['the ContextMenu key', '{ContextMenu}'],
	])('opens on %s with the first enabled item focused', async (_name, keys) => {
		render(<Area />);
		screen.getByText('target').focus();
		await userEvent.keyboard(keys);
		await screen.findByRole('menu');
		await waitFor(() =>
			expect(screen.getByRole('menuitem', { name: 'Refresh' })).toHaveFocus(),
		);
	});

	it('focuses the menu itself when opened with the mouse', async () => {
		render(<Area />);
		const menu = await openWithMouse();
		await waitFor(() => expect(menu).toHaveFocus());
		await userEvent.keyboard('{ArrowDown}');
		expect(screen.getByRole('menuitem', { name: 'Refresh' })).toHaveFocus();
	});

	it('closes on Escape and returns focus to the trigger', async () => {
		render(<Area />);
		const target = screen.getByText('target');
		target.focus();
		await userEvent.keyboard('{ContextMenu}');
		await waitFor(() =>
			expect(screen.getByRole('menuitem', { name: 'Refresh' })).toHaveFocus(),
		);
		await userEvent.keyboard('{Escape}');
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
		expect(target).toHaveFocus();
	});

	it('closes on an outside click', async () => {
		render(<Area />);
		await openWithMouse();
		await userEvent.click(screen.getByText('outside'));
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it('closes when the page scrolls', async () => {
		render(<Area />);
		await openWithMouse();
		fireEvent.scroll(window);
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it('runs the item handler and closes on activation', async () => {
		const onRefresh = vi.fn();
		render(
			<ContextMenu
				menu={[
					<MenuItem key="refresh" onClick={onRefresh}>
						Refresh
					</MenuItem>,
				]}
			>
				<button>target</button>
			</ContextMenu>,
		);
		const target = screen.getByText('target');
		target.focus();
		await userEvent.keyboard('{ContextMenu}');
		await waitFor(() =>
			expect(screen.getByRole('menuitem', { name: 'Refresh' })).toHaveFocus(),
		);
		await userEvent.keyboard('{Enter}');
		expect(onRefresh).toHaveBeenCalledTimes(1);
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
		expect(target).toHaveFocus();
	});

	it('stays open when a disabled item is clicked', async () => {
		render(<Area />);
		await openWithMouse();
		await userEvent.click(screen.getByRole('menuitem', { name: 'Paste' }));
		expect(screen.getByRole('menu')).toBeInTheDocument();
	});

	it('reports open changes and follows a controlled open prop', async () => {
		const onOpenChange = vi.fn();
		const { rerender } = render(
			<Area open={false} onOpenChange={onOpenChange} />,
		);
		fireEvent.contextMenu(screen.getByText('target'));
		expect(onOpenChange).toHaveBeenCalledWith(true);
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();

		rerender(<Area open onOpenChange={onOpenChange} />);
		await screen.findByRole('menu');
		fireEvent.keyDown(document.body, { key: 'Escape' });
		expect(onOpenChange).toHaveBeenLastCalledWith(false);
		expect(screen.getByRole('menu')).toBeInTheDocument();
	});

	it('supports defaultOpen', async () => {
		render(<Area defaultOpen />);
		expect(await screen.findByRole('menu')).toBeInTheDocument();
	});

	it('leaves the browser menu alone when disabled', () => {
		render(<Area disabled />);
		const event = new MouseEvent('contextmenu', {
			bubbles: true,
			cancelable: true,
		});
		act(() => {
			screen.getByText('target').dispatchEvent(event);
		});
		expect(event.defaultPrevented).toBe(false);
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it('runs the consumer onContextMenu first and respects preventDefault', () => {
		const onContextMenu = vi.fn((event: React.MouseEvent) =>
			event.preventDefault(),
		);
		render(<Area onContextMenu={onContextMenu} />);
		fireEvent.contextMenu(screen.getByText('target'));
		expect(onContextMenu).toHaveBeenCalledTimes(1);
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it('removes its listeners when it closes', async () => {
		const remove = vi.spyOn(document, 'removeEventListener');
		render(<Area />);
		await openWithMouse();
		fireEvent.keyDown(document.body, { key: 'Escape' });
		const removed = remove.mock.calls.map(([type]) => type);
		expect(removed).toEqual(expect.arrayContaining(['keydown', 'mousedown']));
	});
});

describe('ContextMenu item that prevents default', () => {
	it('keeps the menu open', async () => {
		render(
			<Area
				menu={
					<>
						<MenuItem onClick={(event) => event.preventDefault()}>
							Word Wrap
						</MenuItem>
						<MenuItem>Refresh</MenuItem>
					</>
				}
			/>,
		);
		await openWithMouse();
		await userEvent.click(
			await screen.findByRole('menuitem', { name: 'Word Wrap' }),
		);
		expect(screen.getByRole('menu')).toBeInTheDocument();

		await userEvent.click(screen.getByRole('menuitem', { name: 'Refresh' }));
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});
});
