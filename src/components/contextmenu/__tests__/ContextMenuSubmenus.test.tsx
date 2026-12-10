import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MenuItem, MenuSeparator } from '../../menu';
import { ContextMenu } from '../ContextMenu';

const item = (name: string) => screen.getByRole('menuitem', { name });

const Area = ({ onSort }: { onSort?: (key: string) => void }) => (
	<ContextMenu
		menu={
			<>
				<MenuItem
					submenu={
						<>
							<MenuItem radio checked onClick={() => onSort?.('name')}>
								by Name
							</MenuItem>
							<MenuItem radio onClick={() => onSort?.('date')}>
								by Date
							</MenuItem>
						</>
					}
				>
					Arrange Icons
				</MenuItem>
				<MenuSeparator />
				<MenuItem shortcut="F5">Refresh</MenuItem>
			</>
		}
	>
		<button>target</button>
	</ContextMenu>
);

const openFromKeyboard = () => {
	screen.getByText('target').focus();
	fireEvent.keyDown(screen.getByText('target'), { key: 'F10', shiftKey: true });
};

describe('ContextMenu with submenus', () => {
	it('closes only the submenu on Escape', async () => {
		render(<Area />);
		openFromKeyboard();
		expect(item('Arrange Icons')).toHaveFocus();
		await userEvent.keyboard('{ArrowRight}');
		expect(
			screen.getByRole('menuitemradio', { name: 'by Name' }),
		).toHaveFocus();
		await userEvent.keyboard('{Escape}');
		expect(item('Arrange Icons')).toHaveFocus();
		expect(screen.getAllByRole('menu')).toHaveLength(1);
		await userEvent.keyboard('{Escape}');
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
		expect(screen.getByText('target')).toHaveFocus();
	});

	it('runs a radio item in a submenu and closes', async () => {
		const onSort = vi.fn();
		render(<Area onSort={onSort} />);
		openFromKeyboard();
		await userEvent.click(item('Arrange Icons'));
		expect(screen.getAllByRole('menu')).toHaveLength(2);
		await userEvent.click(
			screen.getByRole('menuitemradio', { name: 'by Date' }),
		);
		expect(onSort).toHaveBeenCalledWith('date');
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
		expect(screen.getByText('target')).toHaveFocus();
	});

	it('stays open when the item with a submenu is clicked', async () => {
		render(<Area />);
		openFromKeyboard();
		await userEvent.click(item('Arrange Icons'));
		await userEvent.click(item('Arrange Icons'));
		expect(item('Arrange Icons')).toHaveAttribute('aria-expanded', 'true');
	});

	it('keeps the shortcut out of the item name', () => {
		render(<Area />);
		openFromKeyboard();
		expect(item('Refresh')).toHaveTextContent('F5');
	});
});
