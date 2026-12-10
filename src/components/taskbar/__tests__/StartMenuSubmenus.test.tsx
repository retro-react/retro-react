import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { MenuItem } from '../../menu';
import { StartMenu, StartMenuItem, StartMenuProps } from '../Taskbar';

const item = (name: string) => screen.getByRole('menuitem', { name });
const startButton = () => screen.getByRole('button', { name: 'Start' });

const Shell = ({
	onNotepad,
	...props
}: Partial<StartMenuProps> & { onNotepad?: () => void }) => (
	<StartMenu {...props}>
		<StartMenuItem
			submenu={
				<>
					<MenuItem submenu={<MenuItem onClick={onNotepad}>Notepad</MenuItem>}>
						Accessories
					</MenuItem>
					<MenuItem>Paint</MenuItem>
				</>
			}
		>
			Programs
		</StartMenuItem>
		<StartMenuItem>Run...</StartMenuItem>
	</StartMenu>
);

describe('StartMenu submenus', () => {
	it('opens Programs from the keyboard and runs a nested item', async () => {
		const onNotepad = vi.fn();
		render(<Shell onNotepad={onNotepad} />);
		startButton().focus();
		await userEvent.keyboard('{ArrowDown}');
		expect(item('Programs')).toHaveAttribute('aria-haspopup', 'menu');
		await userEvent.keyboard('{ArrowRight}');
		expect(item('Accessories')).toHaveFocus();
		expect(screen.getByRole('menu', { name: 'Programs' })).toBeInTheDocument();
		await userEvent.keyboard('{ArrowRight}{Enter}');
		expect(onNotepad).toHaveBeenCalledTimes(1);
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
		expect(startButton()).toHaveFocus();
	});

	it('closes the whole menu when a nested item is clicked', async () => {
		const onOpenChange = vi.fn();
		render(<Shell onOpenChange={onOpenChange} />);
		await userEvent.click(startButton());
		await userEvent.click(item('Programs'));
		expect(screen.getByRole('menu', { name: 'Programs' })).toBeInTheDocument();
		await userEvent.click(item('Paint'));
		expect(onOpenChange).toHaveBeenLastCalledWith(false);
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
		expect(startButton()).toHaveFocus();
	});

	it('closes only the submenu on Left and Escape', async () => {
		render(<Shell />);
		startButton().focus();
		await userEvent.keyboard('{ArrowDown}{ArrowRight}');
		await userEvent.keyboard('{ArrowLeft}');
		expect(item('Programs')).toHaveFocus();
		expect(item('Programs')).toHaveAttribute('aria-expanded', 'false');
		await userEvent.keyboard('{Enter}{Escape}');
		expect(item('Programs')).toHaveFocus();
		await userEvent.keyboard('{Escape}');
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
		expect(startButton()).toHaveFocus();
	});

	it('closes everything on Tab from a submenu', async () => {
		render(<Shell />);
		startButton().focus();
		await userEvent.keyboard('{ArrowDown}{ArrowRight}{Tab}');
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it('finds items by first letter', async () => {
		render(<Shell />);
		startButton().focus();
		await userEvent.keyboard('{ArrowDown}r');
		expect(item('Run...')).toHaveFocus();
	});
});

const Controlled = () => {
	const [open, setOpen] = useState(false);
	return (
		<>
			<button onClick={() => setOpen(true)}>Open from outside</button>
			<button onClick={() => setOpen(false)}>Close from outside</button>
			<Shell open={open} onOpenChange={setOpen} />
		</>
	);
};

describe('StartMenu controlled focus', () => {
	it('moves focus into the menu when open turns true', async () => {
		render(<Controlled />);
		await userEvent.click(screen.getByText('Open from outside'));
		expect(item('Programs')).toHaveFocus();
	});

	it('returns focus to Start when open turns false with focus inside', () => {
		const { rerender } = render(<Shell open={false} />);
		rerender(<Shell open />);
		expect(item('Programs')).toHaveFocus();
		rerender(<Shell open={false} />);
		expect(startButton()).toHaveFocus();
	});

	it('does not take focus when rendered open', () => {
		render(<Shell open />);
		expect(document.body).toHaveFocus();
	});

	it('opens from a click with the Start button', async () => {
		render(<Controlled />);
		await userEvent.click(startButton());
		expect(screen.getByRole('menu')).toHaveFocus();
	});
});
