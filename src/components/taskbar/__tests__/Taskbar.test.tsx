import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import {
	StartButton,
	StartMenu,
	StartMenuItem,
	StartMenuSeparator,
	Taskbar,
	TaskbarButton,
	TaskbarClock,
	TaskbarTray,
} from '../Taskbar';

const renderMenu = (props: React.ComponentProps<typeof StartMenu> = {}) =>
	render(
		<div>
			<StartMenu {...props}>
				<StartMenuItem>Programs</StartMenuItem>
				<StartMenuItem disabled>Documents</StartMenuItem>
				<StartMenuSeparator />
				<StartMenuItem>Shut Down</StartMenuItem>
			</StartMenu>
			<button type="button">Outside</button>
		</div>,
	);

const startButton = () => screen.getByRole('button', { name: 'Start' });

describe('Taskbar', () => {
	it('forwards its ref, class names and other props to the root', () => {
		const ref = createRef<HTMLDivElement>();
		render(
			<Taskbar ref={ref} className="custom" data-testid="bar">
				<TaskbarTray data-testid="tray">tray</TaskbarTray>
			</Taskbar>,
		);
		expect(ref.current).toBe(screen.getByTestId('bar'));
		expect(ref.current).toHaveClass('taskbar-root', 'custom', 'retro-ui');
		expect(screen.getByTestId('tray')).toHaveClass('taskbartray-root');
	});
});

describe('StartButton', () => {
	it('is a non-submit button labelled Start with no icon by default', () => {
		render(<StartButton />);
		expect(startButton()).toHaveAttribute('type', 'button');
		// eslint-disable-next-line testing-library/no-node-access
		expect(startButton().querySelector('.startbutton-icon')).toBeNull();
	});
});

describe('StartMenu', () => {
	it('opens on click and closes on a second click', async () => {
		renderMenu();
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
		expect(startButton()).toHaveAttribute('aria-expanded', 'false');

		await userEvent.click(startButton());
		expect(screen.getByRole('menu')).toBeInTheDocument();
		expect(startButton()).toHaveAttribute('aria-expanded', 'true');
		expect(startButton()).toHaveAttribute(
			'aria-controls',
			screen.getByRole('menu').id,
		);

		await userEvent.click(startButton());
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it('opens from the keyboard with focus on the first item', async () => {
		renderMenu();
		startButton().focus();
		await userEvent.keyboard('{Enter}');
		expect(screen.getByRole('menuitem', { name: 'Programs' })).toHaveFocus();
	});

	it('opens on ArrowUp with focus on the last item', async () => {
		renderMenu();
		startButton().focus();
		await userEvent.keyboard('{ArrowUp}');
		expect(screen.getByRole('menuitem', { name: 'Shut Down' })).toHaveFocus();
	});

	it('moves through enabled items with the arrow keys, Home and End', async () => {
		renderMenu();
		startButton().focus();
		await userEvent.keyboard('{ArrowDown}');
		expect(screen.getByRole('menuitem', { name: 'Programs' })).toHaveFocus();
		await userEvent.keyboard('{ArrowDown}');
		expect(screen.getByRole('menuitem', { name: 'Shut Down' })).toHaveFocus();
		await userEvent.keyboard('{ArrowDown}');
		expect(screen.getByRole('menuitem', { name: 'Programs' })).toHaveFocus();
		await userEvent.keyboard('{End}');
		expect(screen.getByRole('menuitem', { name: 'Shut Down' })).toHaveFocus();
		await userEvent.keyboard('{Home}');
		expect(screen.getByRole('menuitem', { name: 'Programs' })).toHaveFocus();
	});

	it('closes on Escape and returns focus to the Start button', async () => {
		renderMenu();
		startButton().focus();
		await userEvent.keyboard('{ArrowDown}{Escape}');
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
		expect(startButton()).toHaveFocus();
	});

	it('closes on an outside click but not on a click inside', async () => {
		renderMenu({ banner: 'Retro 98' });
		await userEvent.click(startButton());
		await userEvent.click(screen.getByText('Retro 98'));
		expect(screen.getByRole('menu')).toBeInTheDocument();
		await userEvent.click(screen.getByRole('button', { name: 'Outside' }));
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it('activates an item with Enter and closes', async () => {
		const onClick = vi.fn();
		render(
			<StartMenu>
				<StartMenuItem onClick={onClick}>Run</StartMenuItem>
			</StartMenu>,
		);
		startButton().focus();
		await userEvent.keyboard('{ArrowDown}{Enter}');
		expect(onClick).toHaveBeenCalledTimes(1);
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it('stays open when the item click is default prevented', async () => {
		render(
			<StartMenu>
				<StartMenuItem onClick={(event) => event.preventDefault()}>
					Run
				</StartMenuItem>
			</StartMenu>,
		);
		await userEvent.click(startButton());
		await userEvent.click(screen.getByRole('menuitem', { name: 'Run' }));
		expect(screen.getByRole('menu')).toBeInTheDocument();
	});

	it('ignores clicks on a disabled item', async () => {
		const onClick = vi.fn();
		render(
			<StartMenu>
				<StartMenuItem disabled onClick={onClick}>
					Documents
				</StartMenuItem>
			</StartMenu>,
		);
		await userEvent.click(startButton());
		const item = screen.getByRole('menuitem', { name: 'Documents' });
		expect(item).toHaveAttribute('aria-disabled', 'true');
		await userEvent.click(item);
		expect(onClick).not.toHaveBeenCalled();
		expect(screen.getByRole('menu')).toBeInTheDocument();
	});

	it('leaves the open state to the consumer when controlled', async () => {
		const onOpenChange = vi.fn();
		renderMenu({ open: true, onOpenChange });
		await userEvent.click(screen.getByRole('menuitem', { name: 'Programs' }));
		expect(onOpenChange).toHaveBeenCalledWith(false);
		expect(screen.getByRole('menu')).toBeInTheDocument();
	});

	it('runs the consumer onKeyDown first and respects preventDefault', async () => {
		const onKeyDown = vi.fn((event: React.KeyboardEvent) =>
			event.preventDefault(),
		);
		renderMenu({ onKeyDown });
		startButton().focus();
		await userEvent.keyboard('{ArrowDown}');
		expect(onKeyDown).toHaveBeenCalled();
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it('keeps the banner out of the accessibility tree', () => {
		renderMenu({ defaultOpen: true, banner: 'Retro 98' });
		expect(screen.getByText('Retro 98')).toHaveAttribute('aria-hidden', 'true');
		expect(screen.getByRole('separator')).toBeInTheDocument();
	});
});

describe('TaskbarButton', () => {
	it('reports the active window through aria-pressed', () => {
		render(
			<>
				<TaskbarButton active>Notepad</TaskbarButton>
				<TaskbarButton>Paint</TaskbarButton>
			</>,
		);
		expect(screen.getByRole('button', { name: 'Notepad' })).toHaveAttribute(
			'aria-pressed',
			'true',
		);
		expect(screen.getByRole('button', { name: 'Paint' })).toHaveAttribute(
			'aria-pressed',
			'false',
		);
	});

	it('calls onClick', async () => {
		const onClick = vi.fn();
		render(<TaskbarButton onClick={onClick}>Notepad</TaskbarButton>);
		await userEvent.click(screen.getByRole('button', { name: 'Notepad' }));
		expect(onClick).toHaveBeenCalledTimes(1);
	});
});

describe('TaskbarClock', () => {
	const format = (date: Date) => `${date.getHours()}:${date.getMinutes()}`;

	afterEach(() => {
		vi.useRealTimers();
	});

	it('shows a fixed date with the given format', () => {
		render(
			<TaskbarClock date={new Date(1998, 5, 25, 16, 20)} format={format} />,
		);
		expect(screen.getByText('16:20')).toHaveAttribute('datetime');
	});

	it('updates when the minute changes and stops after unmount', () => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date(1998, 5, 25, 16, 20, 30));
		const { unmount } = render(<TaskbarClock format={format} />);
		expect(screen.getByText('16:20')).toBeInTheDocument();

		act(() => {
			vi.advanceTimersByTime(30000);
		});
		expect(screen.getByText('16:21')).toBeInTheDocument();

		unmount();
		expect(vi.getTimerCount()).toBe(0);
	});
});
