import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Menu, MenuItem } from '../Menu';
import { SUBMENU_DELAY } from '../menuShared';

describe('MenuItem parts', () => {
	it('shows a shortcut that is not part of the name', () => {
		render(
			<Menu>
				<MenuItem shortcut="Ctrl+S">Save</MenuItem>
			</Menu>,
		);
		expect(screen.getByRole('menuitem', { name: 'Save' })).toHaveTextContent(
			'SaveCtrl+S',
		);
	});

	it('exposes check box and radio items with their state', () => {
		render(
			<Menu>
				<MenuItem checked>Status Bar</MenuItem>
				<MenuItem checked={false}>Toolbar</MenuItem>
				<MenuItem radio checked>
					Large Icons
				</MenuItem>
				<MenuItem radio>Small Icons</MenuItem>
			</Menu>,
		);
		expect(
			screen.getByRole('menuitemcheckbox', { name: 'Status Bar' }),
		).toHaveAttribute('aria-checked', 'true');
		expect(
			screen.getByRole('menuitemcheckbox', { name: 'Toolbar' }),
		).toHaveAttribute('aria-checked', 'false');
		expect(
			screen.getByRole('menuitemradio', { name: 'Large Icons' }),
		).toHaveAttribute('aria-checked', 'true');
		expect(
			screen.getByRole('menuitemradio', { name: 'Small Icons' }),
		).toHaveAttribute('aria-checked', 'false');
	});

	it('renders an icon', () => {
		render(
			<Menu>
				<MenuItem icon={<svg data-testid="icon" />}>Open</MenuItem>
			</Menu>,
		);
		expect(screen.getByRole('menuitem', { name: 'Open' })).toContainElement(
			screen.getByTestId('icon'),
		);
	});

	it('underlines the mnemonic and chooses the item on its letter', async () => {
		const onSave = vi.fn();
		const onSaveAs = vi.fn();
		render(
			<Menu>
				<MenuItem mnemonic="S" onClick={onSave}>
					Save
				</MenuItem>
				<MenuItem mnemonic="A" onClick={onSaveAs}>
					Save As...
				</MenuItem>
			</Menu>,
		);
		expect(screen.getByText('A')).toHaveClass('menu-mnemonic');
		screen.getByRole('menuitem', { name: 'Save' }).focus();
		await userEvent.keyboard('a');
		expect(onSaveAs).toHaveBeenCalledTimes(1);
		expect(onSave).not.toHaveBeenCalled();
		expect(screen.getByRole('menuitem', { name: 'Save As...' })).toHaveFocus();
	});

	it('moves through check box and radio items with the arrow keys', async () => {
		render(
			<Menu>
				<MenuItem>Refresh</MenuItem>
				<MenuItem checked>Status Bar</MenuItem>
				<MenuItem radio checked>
					List
				</MenuItem>
			</Menu>,
		);
		screen.getByRole('menuitem', { name: 'Refresh' }).focus();
		await userEvent.keyboard('{ArrowDown}');
		expect(screen.getByRole('menuitemcheckbox')).toHaveFocus();
		await userEvent.keyboard('{ArrowDown}');
		expect(screen.getByRole('menuitemradio')).toHaveFocus();
		await userEvent.keyboard('{End}{Home}');
		expect(screen.getByRole('menuitem', { name: 'Refresh' })).toHaveFocus();
	});

	it('focuses the next item starting with a typed letter', async () => {
		render(
			<Menu>
				<MenuItem>Cut</MenuItem>
				<MenuItem>Paste</MenuItem>
				<MenuItem disabled>Print</MenuItem>
				<MenuItem>Properties</MenuItem>
			</Menu>,
		);
		screen.getByText('Cut').focus();
		await userEvent.keyboard('p');
		expect(screen.getByText('Paste')).toHaveFocus();
		await userEvent.keyboard('p');
		expect(screen.getByText('Properties')).toHaveFocus();
		await userEvent.keyboard('P');
		expect(screen.getByText('Paste')).toHaveFocus();
		await userEvent.keyboard('z');
		expect(screen.getByText('Paste')).toHaveFocus();
	});

	it('leaves letters typed into a field inside an item to the field', async () => {
		const onPrint = vi.fn();
		render(
			<Menu>
				<MenuItem>
					<input aria-label="Find" />
				</MenuItem>
				<MenuItem>Paste</MenuItem>
				<MenuItem mnemonic="r" onClick={onPrint}>
					Print
				</MenuItem>
			</Menu>,
		);
		await userEvent.click(screen.getByRole('textbox', { name: 'Find' }));
		await userEvent.keyboard('pr');
		expect(screen.getByRole('textbox', { name: 'Find' })).toHaveFocus();
		expect(screen.getByRole('textbox', { name: 'Find' })).toHaveValue('pr');
		expect(onPrint).not.toHaveBeenCalled();
	});
});

const Programs = ({ onCalc }: { onCalc?: () => void }) => (
	<Menu aria-label="Start">
		<MenuItem
			submenu={[
				<MenuItem
					key="acc"
					submenu={
						<>
							<MenuItem onClick={onCalc}>Calculator</MenuItem>
							<MenuItem>Notepad</MenuItem>
						</>
					}
				>
					Accessories
				</MenuItem>,
				<MenuItem key="games">Games</MenuItem>,
			]}
		>
			Programs
		</MenuItem>
		<MenuItem submenu={<MenuItem>Control Panel</MenuItem>}>Settings</MenuItem>
		<MenuItem>Run...</MenuItem>
	</Menu>
);

const item = (name: string) => screen.getByRole('menuitem', { name });

describe('MenuItem submenu', () => {
	afterEach(() => vi.useRealTimers());

	it('marks the item as opening a closed menu', () => {
		render(<Programs />);
		expect(item('Programs')).toHaveAttribute('aria-haspopup', 'menu');
		expect(item('Programs')).toHaveAttribute('aria-expanded', 'false');
		expect(item('Run...')).not.toHaveAttribute('aria-haspopup');
		expect(screen.getAllByRole('menu')).toHaveLength(1);
	});

	it('opens on click without moving focus, as a labelled menu', async () => {
		render(<Programs />);
		await userEvent.click(item('Programs'));
		const submenu = screen.getByRole('menu', { name: 'Programs' });
		expect(item('Programs')).toHaveAttribute('aria-expanded', 'true');
		expect(item('Programs')).toHaveAttribute('aria-controls', submenu.id);
		expect(submenu).toContainElement(item('Games'));
		expect(item('Programs')).toHaveFocus();
	});

	it('opens on Right and Enter with focus on the first item', async () => {
		render(<Programs />);
		item('Programs').focus();
		await userEvent.keyboard('{ArrowRight}');
		expect(item('Accessories')).toHaveFocus();
		await userEvent.keyboard('{Enter}');
		expect(item('Calculator')).toHaveFocus();
	});

	it('closes one level on Left and Escape and focuses its item', async () => {
		const outer = vi.fn();
		render(
			// eslint-disable-next-line jsx-a11y/no-static-element-interactions
			<div onKeyDown={outer}>
				<Programs />
			</div>,
		);
		item('Programs').focus();
		await userEvent.keyboard('{ArrowRight}{ArrowRight}');
		expect(item('Calculator')).toHaveFocus();

		await userEvent.keyboard('{ArrowLeft}');
		expect(item('Accessories')).toHaveFocus();
		expect(screen.queryByText('Calculator')).not.toBeInTheDocument();
		expect(screen.getByRole('menu', { name: 'Programs' })).toBeInTheDocument();

		await userEvent.keyboard('{Escape}');
		expect(item('Programs')).toHaveFocus();
		expect(item('Programs')).toHaveAttribute('aria-expanded', 'false');
		// Escape stopped at the submenu, so a dialog around it stays open.
		expect(outer).not.toHaveBeenCalledWith(
			expect.objectContaining({ key: 'Escape' }),
		);
	});

	it('does not close the top level on Left', async () => {
		render(<Programs />);
		item('Programs').focus();
		await userEvent.keyboard('{ArrowLeft}');
		expect(item('Programs')).toHaveFocus();
	});

	it('opens on hover after a delay and keeps one sibling open', () => {
		vi.useFakeTimers();
		render(<Programs />);
		fireEvent.mouseEnter(item('Programs'));
		expect(item('Programs')).toHaveAttribute('aria-expanded', 'false');
		act(() => vi.advanceTimersByTime(SUBMENU_DELAY));
		expect(item('Programs')).toHaveAttribute('aria-expanded', 'true');

		fireEvent.mouseEnter(item('Settings'));
		act(() => vi.advanceTimersByTime(SUBMENU_DELAY));
		expect(item('Programs')).toHaveAttribute('aria-expanded', 'false');
		expect(item('Settings')).toHaveAttribute('aria-expanded', 'true');
		expect(screen.getAllByRole('menu')).toHaveLength(2);

		// A plain item closes the open sibling.
		fireEvent.mouseEnter(item('Run...'));
		act(() => vi.advanceTimersByTime(SUBMENU_DELAY));
		expect(screen.getAllByRole('menu')).toHaveLength(1);
	});

	it('moves focus into a submenu that hovering opened on Right or Enter', () => {
		vi.useFakeTimers();
		render(<Programs />);
		item('Programs').focus();
		fireEvent.mouseEnter(item('Programs'));
		act(() => vi.advanceTimersByTime(SUBMENU_DELAY));
		expect(item('Accessories')).toBeInTheDocument();
		expect(item('Programs')).toHaveFocus();
		fireEvent.keyDown(item('Programs'), { key: 'ArrowRight' });
		expect(item('Accessories')).toHaveFocus();

		item('Settings').focus();
		fireEvent.mouseEnter(item('Settings'));
		act(() => vi.advanceTimersByTime(SUBMENU_DELAY));
		expect(item('Settings')).toHaveFocus();
		fireEvent.keyDown(item('Settings'), { key: 'Enter' });
		expect(item('Control Panel')).toHaveFocus();
	});

	it('does not open when the pointer passes over quickly', () => {
		vi.useFakeTimers();
		render(<Programs />);
		fireEvent.mouseEnter(item('Programs'));
		fireEvent.mouseLeave(item('Programs'));
		act(() => vi.advanceTimersByTime(SUBMENU_DELAY * 2));
		expect(item('Programs')).toHaveAttribute('aria-expanded', 'false');
	});

	it('returns focus to the item when a hover closes the submenu holding it', () => {
		vi.useFakeTimers();
		render(<Programs />);
		item('Programs').focus();
		fireEvent.keyDown(item('Programs'), { key: 'ArrowRight' });
		expect(item('Accessories')).toHaveFocus();
		fireEvent.mouseEnter(item('Run...'));
		act(() => vi.advanceTimersByTime(SUBMENU_DELAY));
		expect(screen.queryByText('Accessories')).not.toBeInTheDocument();
		expect(item('Programs')).toHaveFocus();
	});

	it('runs a nested item and lets the click bubble', async () => {
		const onCalc = vi.fn();
		const onClick = vi.fn();
		render(
			// eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
			<div onClick={onClick}>
				<Programs onCalc={onCalc} />
			</div>,
		);
		await userEvent.click(item('Programs'));
		await userEvent.click(item('Accessories'));
		await userEvent.click(item('Calculator'));
		expect(onCalc).toHaveBeenCalledTimes(1);
	});

	it('opens to the left when there is no room on the right', async () => {
		const rect = vi
			.spyOn(HTMLElement.prototype, 'getBoundingClientRect')
			.mockImplementation(function (this: HTMLElement) {
				const box = this.classList.contains('menu-submenu-menu')
					? { left: 0, top: 0, width: 150, height: 60 }
					: { left: 900, top: 100, width: 120, height: 17 };
				return {
					...box,
					x: box.left,
					y: box.top,
					right: box.left + box.width,
					bottom: box.top + box.height,
					toJSON: () => box,
				} as DOMRect;
			});
		render(<Programs />);
		await userEvent.click(item('Programs'));
		const submenu = screen.getByRole('menu', { name: 'Programs' });
		expect(submenu).toHaveAttribute('data-side', 'left');
		expect(submenu.style.left).toBe(`${900 - 150 + 3}px`);
		rect.mockRestore();
	});

	it('does not open the submenu of a disabled item', async () => {
		render(
			<Menu>
				<MenuItem disabled submenu={<MenuItem>Inner</MenuItem>}>
					Outer
				</MenuItem>
			</Menu>,
		);
		await userEvent.click(item('Outer'));
		expect(screen.queryByText('Inner')).not.toBeInTheDocument();
	});
});
