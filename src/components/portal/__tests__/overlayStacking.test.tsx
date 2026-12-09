import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContextMenu } from '../../contextmenu';
import { Drawer } from '../../drawer';
import { MenuItem } from '../../menu';
import { Menubar, MenubarMenu } from '../../menubar';
import { Modal } from '../../modal';
import { NavMenu } from '../../navbar';
import { Popover, PopoverButton, PopoverContent } from '../../popover';
import { StartMenu, StartMenuItem } from '../../taskbar';
import { Window } from '../../window';

// One Escape closes one layer: the innermost open popup, not the dialog
// around it.
describe('Escape with a popup open inside a Modal', () => {
	const openModalWith = (children: React.ReactNode) => {
		const onClose = vi.fn();
		render(
			<Modal open onClose={onClose} title="Settings">
				{children}
			</Modal>,
		);
		return onClose;
	};

	it('closes a Popover first, then the Modal', async () => {
		const onClose = openModalWith(
			<Popover>
				<PopoverButton>Open</PopoverButton>
				<PopoverContent>Hello</PopoverContent>
			</Popover>,
		);
		await userEvent.click(await screen.findByRole('button', { name: 'Open' }));
		expect(await screen.findByText('Hello')).toBeInTheDocument();

		await userEvent.keyboard('{Escape}');
		expect(screen.queryByText('Hello')).not.toBeInTheDocument();
		expect(onClose).not.toHaveBeenCalled();

		await userEvent.keyboard('{Escape}');
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it('closes a Menubar dropdown first', async () => {
		const onClose = openModalWith(
			<Menubar>
				<MenubarMenu label="File">
					<MenuItem>New</MenuItem>
				</MenubarMenu>
			</Menubar>,
		);
		await userEvent.click(
			await screen.findByRole('menuitem', { name: 'File' }),
		);
		expect(screen.getByRole('menu')).toBeInTheDocument();

		await userEvent.keyboard('{Escape}');
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
		expect(onClose).not.toHaveBeenCalled();
	});

	it('closes a ContextMenu first', async () => {
		const onClose = openModalWith(
			<ContextMenu menu={<MenuItem>Refresh</MenuItem>}>
				<button>target</button>
			</ContextMenu>,
		);
		fireEvent.contextMenu(await screen.findByText('target'), { button: 2 });
		expect(await screen.findByRole('menu')).toBeInTheDocument();

		await userEvent.keyboard('{Escape}');
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
		expect(onClose).not.toHaveBeenCalled();
	});

	it('closes a Start menu first', async () => {
		const onClose = openModalWith(
			<StartMenu>
				<StartMenuItem>Programs</StartMenuItem>
			</StartMenu>,
		);
		await userEvent.click(await screen.findByRole('button', { name: 'Start' }));
		expect(screen.getByRole('menu')).toBeInTheDocument();

		await userEvent.keyboard('{Escape}');
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
		expect(onClose).not.toHaveBeenCalled();
	});

	it('closes a NavMenu first and puts focus back on its trigger', async () => {
		const onClose = openModalWith(
			<NavMenu label="File">
				<button>New</button>
			</NavMenu>,
		);
		const trigger = await screen.findByRole('button', { name: 'File' });
		await userEvent.click(trigger);
		screen.getByRole('button', { name: 'New' }).focus();

		await userEvent.keyboard('{Escape}');
		expect(screen.queryByRole('button', { name: 'New' })).toBeNull();
		expect(trigger).toHaveFocus();
		expect(onClose).not.toHaveBeenCalled();

		await userEvent.keyboard('{Escape}');
		expect(onClose).toHaveBeenCalledTimes(1);
	});
});

describe('Escape with a Popover open inside a Window', () => {
	it('closes the Popover and leaves the Window open', async () => {
		const onClose = vi.fn();
		render(
			<Window title="Notes" onClose={onClose}>
				<Popover>
					<PopoverButton>Open</PopoverButton>
					<PopoverContent>Hello</PopoverContent>
				</Popover>
			</Window>,
		);
		await userEvent.click(screen.getByRole('button', { name: 'Open' }));
		expect(await screen.findByText('Hello')).toBeInTheDocument();

		await userEvent.keyboard('{Escape}');
		expect(screen.queryByText('Hello')).not.toBeInTheDocument();
		expect(onClose).not.toHaveBeenCalled();
	});
});

describe('Popups portalled out of a Drawer', () => {
	it('does not close the Drawer when a context menu item is pressed', async () => {
		const onOpenChange = vi.fn();
		const onRefresh = vi.fn();
		render(
			<Drawer isOpen onOpenChange={onOpenChange}>
				<ContextMenu menu={<MenuItem onClick={onRefresh}>Refresh</MenuItem>}>
					<button>target</button>
				</ContextMenu>
			</Drawer>,
		);
		fireEvent.contextMenu(await screen.findByText('target'), { button: 2 });
		const item = await screen.findByRole('menuitem', { name: 'Refresh' });
		expect(screen.getByRole('dialog')).not.toContainElement(item);

		await userEvent.click(item);
		expect(onRefresh).toHaveBeenCalledTimes(1);
		expect(onOpenChange).not.toHaveBeenCalled();
	});

	it('does not close the Drawer when popover content is pressed', async () => {
		const onOpenChange = vi.fn();
		render(
			<Drawer isOpen onOpenChange={onOpenChange}>
				<Popover>
					<PopoverButton>Open</PopoverButton>
					<PopoverContent>Hello</PopoverContent>
				</Popover>
			</Drawer>,
		);
		await userEvent.click(await screen.findByRole('button', { name: 'Open' }));
		await userEvent.click(await screen.findByText('Hello'));
		expect(onOpenChange).not.toHaveBeenCalled();
	});

	it('still closes the Drawer for a press outside after one inside', async () => {
		const onOpenChange = vi.fn();
		render(
			<>
				<Drawer isOpen onOpenChange={onOpenChange}>
					<button>inside</button>
				</Drawer>
				<button>outside</button>
			</>,
		);
		await userEvent.click(await screen.findByText('inside'));
		expect(onOpenChange).not.toHaveBeenCalled();
		await userEvent.click(screen.getByText('outside'));
		await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false));
		expect(onOpenChange).toHaveBeenCalledTimes(1);
	});
});

describe('Tab with a popup open inside a Modal', () => {
	it('moves between the fields of a Popover instead of leaving it', async () => {
		render(
			<Modal open title="Settings">
				<Popover>
					<PopoverButton>Open</PopoverButton>
					<PopoverContent>
						<input aria-label="First name" />
						<input aria-label="Last name" />
					</PopoverContent>
				</Popover>
			</Modal>,
		);
		await userEvent.click(await screen.findByRole('button', { name: 'Open' }));
		const first = await screen.findByLabelText('First name');
		first.focus();

		await userEvent.tab();
		expect(screen.getByLabelText('Last name')).toHaveFocus();
		await userEvent.tab({ shift: true });
		expect(first).toHaveFocus();
	});

	it('still pulls focus back from an element that is not part of the Modal', async () => {
		render(
			<>
				<button>outside</button>
				<Modal open title="Settings">
					<button>inside</button>
				</Modal>
			</>,
		);
		const close = await screen.findByLabelText('Close Modal');
		await waitFor(() => expect(close).toHaveFocus());
		screen.getByText('outside').focus();

		await userEvent.tab();
		expect(close).toHaveFocus();
	});
});
