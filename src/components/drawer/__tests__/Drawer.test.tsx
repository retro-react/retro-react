import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Modal } from '../../modal/Modal';
import { Drawer } from '../Drawer';

describe('Drawer', () => {
	it('is inert and hidden from assistive tech while closed', async () => {
		render(
			<Drawer isOpen={false} data-testid="drawer">
				<button>inside</button>
			</Drawer>,
		);
		const drawer = await screen.findByTestId('drawer');
		expect(drawer).toHaveClass('drawer-root');
		expect(drawer).toHaveAttribute('inert');
		expect(drawer).toHaveAttribute('aria-hidden', 'true');
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
	});

	it('is exposed as a dialog while open', async () => {
		render(<Drawer isOpen>content</Drawer>);
		const drawer = await screen.findByRole('dialog');
		expect(drawer).not.toHaveAttribute('inert');
		expect(drawer).not.toHaveAttribute('aria-hidden');
	});

	it('requests close once for a click outside', async () => {
		const onOpenChange = vi.fn();
		render(
			<>
				<button>outside</button>
				<Drawer isOpen onOpenChange={onOpenChange}>
					content
				</Drawer>
			</>,
		);
		await screen.findByRole('dialog');
		await userEvent.click(screen.getByText('outside'));
		expect(onOpenChange).toHaveBeenCalledTimes(1);
		expect(onOpenChange).toHaveBeenCalledWith(false);
	});

	it('ignores Escape while closed', () => {
		const onOpenChange = vi.fn();
		render(
			<Drawer isOpen={false} onOpenChange={onOpenChange}>
				content
			</Drawer>,
		);
		fireEvent.keyDown(window, { key: 'Escape' });
		expect(onOpenChange).not.toHaveBeenCalled();
	});
});

describe('Modal over Drawer', () => {
	const setup = async () => {
		const onDrawerChange = vi.fn();
		const onModalClose = vi.fn();
		const view = render(
			<>
				<Drawer isOpen onOpenChange={onDrawerChange}>
					<button>drawer button</button>
				</Drawer>
				<Modal open onClose={onModalClose} title="Confirm">
					<button>modal button</button>
				</Modal>
			</>,
		);
		await screen.findByText('modal button');
		return { onDrawerChange, onModalClose, ...view };
	};

	it('sends Escape to the modal only', async () => {
		const { onDrawerChange, onModalClose } = await setup();
		fireEvent.keyDown(window, { key: 'Escape' });
		expect(onModalClose).toHaveBeenCalledTimes(1);
		expect(onDrawerChange).not.toHaveBeenCalled();
	});

	it('hands Escape back to the drawer once the modal closes', async () => {
		const { onDrawerChange, onModalClose, rerender } = await setup();
		rerender(
			<>
				<Drawer isOpen onOpenChange={onDrawerChange}>
					<button>drawer button</button>
				</Drawer>
				<Modal open={false} onClose={onModalClose} title="Confirm">
					<button>modal button</button>
				</Modal>
			</>,
		);
		fireEvent.keyDown(window, { key: 'Escape' });
		expect(onModalClose).not.toHaveBeenCalled();
		expect(onDrawerChange).toHaveBeenCalledTimes(1);
	});

	it('keeps Tab inside the modal', async () => {
		await setup();
		const modalButton = screen.getByText('modal button');
		modalButton.focus();
		await userEvent.tab();
		expect(screen.getByLabelText('Close Modal')).toHaveFocus();
		await userEvent.tab({ shift: true });
		expect(modalButton).toHaveFocus();
	});

	it('does not close the drawer when the modal is clicked', async () => {
		const { onDrawerChange } = await setup();
		await userEvent.click(screen.getByText('modal button'));
		expect(onDrawerChange).not.toHaveBeenCalled();
	});
});

describe('Drawer focus', () => {
	it('moves focus into a drawer that mounts already open', async () => {
		render(
			<Drawer isOpen data-testid="drawer">
				<button>inside</button>
			</Drawer>,
		);
		const drawer = await screen.findByTestId('drawer');
		await waitFor(() => expect(drawer).toHaveFocus());
	});
});

describe('Modal rendered before Drawer', () => {
	it('still sends Escape to the modal, which is drawn on top', async () => {
		const onDrawerChange = vi.fn();
		const onModalClose = vi.fn();
		render(
			<>
				<Modal open onClose={onModalClose} title="Confirm">
					<button>modal button</button>
				</Modal>
				<Drawer isOpen onOpenChange={onDrawerChange}>
					<button>drawer button</button>
				</Drawer>
			</>,
		);
		await screen.findByText('drawer button');
		fireEvent.keyDown(window, { key: 'Escape' });
		expect(onModalClose).toHaveBeenCalledTimes(1);
		expect(onDrawerChange).not.toHaveBeenCalled();
	});
});
