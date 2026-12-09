import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Menu, MenuItem, MenuSeparator } from '../Menu';

describe('Menu', () => {
	it('gives the first enabled item the tab stop', () => {
		render(
			<Menu>
				<MenuItem disabled>Undo</MenuItem>
				<MenuItem>Cut</MenuItem>
				<MenuItem>Copy</MenuItem>
			</Menu>,
		);
		expect(screen.getByText('Undo')).toHaveAttribute('tabindex', '-1');
		expect(screen.getByText('Cut')).toHaveAttribute('tabindex', '0');
		expect(screen.getByText('Copy')).toHaveAttribute('tabindex', '-1');
	});

	it('exposes only menu items and separators inside the menu', () => {
		render(
			<Menu>
				<MenuItem>Cut</MenuItem>
				<MenuItem>Copy</MenuItem>
			</Menu>,
		);
		expect(screen.getByRole('menu')).toHaveClass('menu-root', 'menu-container');
		expect(screen.queryByRole('list')).not.toBeInTheDocument();
		expect(screen.getAllByRole('menuitem')).toHaveLength(2);
	});

	it('keeps arrow navigation when the consumer passes onKeyDown', async () => {
		const onKeyDown = vi.fn();
		render(
			<Menu onKeyDown={onKeyDown}>
				<MenuItem>Cut</MenuItem>
				<MenuItem>Copy</MenuItem>
			</Menu>,
		);
		screen.getByText('Cut').focus();
		await userEvent.keyboard('{ArrowDown}');
		expect(screen.getByText('Copy')).toHaveFocus();
		expect(onKeyDown).toHaveBeenCalled();
	});

	it('merges MenuItem className and forwards its ref', () => {
		const ref = createRef<HTMLLIElement>();
		render(
			<Menu>
				<MenuItem ref={ref} className="custom">
					Cut
				</MenuItem>
			</Menu>,
		);
		expect(screen.getByText('Cut')).toHaveClass('menu-item', 'custom');
		expect(ref.current).toBe(screen.getByText('Cut'));
	});
});

describe('Menu arrow keys', () => {
	it('skips disabled items', async () => {
		render(
			<Menu>
				<MenuItem>Cut</MenuItem>
				<MenuItem disabled>Copy</MenuItem>
				<MenuItem>Paste</MenuItem>
			</Menu>,
		);
		screen.getByText('Cut').focus();
		await userEvent.keyboard('{ArrowDown}');
		expect(screen.getByText('Paste')).toHaveFocus();
	});
});

describe('Menu separators', () => {
	it('draws only explicit separators when separators is off', () => {
		render(
			<Menu separators={false}>
				<MenuItem>Cut</MenuItem>
				<MenuItem>Copy</MenuItem>
				<MenuSeparator />
				<MenuItem>Paste</MenuItem>
			</Menu>,
		);
		expect(screen.getAllByRole('separator')).toHaveLength(1);
		expect(screen.getByText('Cut')).toHaveAttribute('tabindex', '0');
	});
});

describe('Menu Home and End', () => {
	it('jumps to the first and last enabled item', async () => {
		render(
			<Menu>
				<MenuItem disabled>Undo</MenuItem>
				<MenuItem>Cut</MenuItem>
				<MenuItem>Copy</MenuItem>
				<MenuItem>Paste</MenuItem>
				<MenuItem disabled>Delete</MenuItem>
			</Menu>,
		);
		screen.getByText('Copy').focus();
		await userEvent.keyboard('{End}');
		expect(screen.getByText('Paste')).toHaveFocus();
		await userEvent.keyboard('{Home}');
		expect(screen.getByText('Cut')).toHaveFocus();
	});

	it('wraps from the last item to the first and back', async () => {
		render(
			<Menu>
				<MenuItem>Cut</MenuItem>
				<MenuItem>Copy</MenuItem>
			</Menu>,
		);
		screen.getByText('Copy').focus();
		await userEvent.keyboard('{ArrowDown}');
		expect(screen.getByText('Cut')).toHaveFocus();
		await userEvent.keyboard('{ArrowUp}');
		expect(screen.getByText('Copy')).toHaveFocus();
	});

	it('activates the focused item with Enter and Space but not a disabled one', async () => {
		const onCut = vi.fn();
		const onCopy = vi.fn();
		render(
			<Menu>
				<MenuItem onClick={onCut}>Cut</MenuItem>
				<MenuItem disabled onClick={onCopy}>
					Copy
				</MenuItem>
			</Menu>,
		);
		screen.getByText('Cut').focus();
		await userEvent.keyboard('{Enter}');
		await userEvent.keyboard(' ');
		expect(onCut).toHaveBeenCalledTimes(2);
		await userEvent.click(screen.getByText('Copy'));
		expect(onCopy).not.toHaveBeenCalled();
	});
});
