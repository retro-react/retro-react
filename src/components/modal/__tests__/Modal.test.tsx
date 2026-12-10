import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React, { createRef } from 'react';
import { Modal } from '../Modal';

describe('Modal', () => {
	it('renders title and children when open', () => {
		render(
			<Modal open title="Settings">
				<p>Body</p>
			</Modal>,
		);
		expect(screen.getByRole('dialog')).toBeInTheDocument();
		expect(screen.getByText('Settings')).toBeInTheDocument();
		expect(screen.getByText('Body')).toBeInTheDocument();
	});

	it('calls onClose on Escape', () => {
		const onClose = vi.fn();
		render(
			<Modal open onClose={onClose} title="x">
				<p>y</p>
			</Modal>,
		);
		fireEvent.keyDown(window, { key: 'Escape' });
		expect(onClose).toHaveBeenCalled();
	});

	it('does not render content when closed', () => {
		render(
			<Modal open={false} title="x">
				<p>SECRET</p>
			</Modal>,
		);
		expect(screen.queryByText('SECRET')).not.toBeInTheDocument();
	});
});

describe('Modal focus', () => {
	it('moves focus into the dialog and restores it on close', async () => {
		const Harness = () => {
			const [open, setOpen] = React.useState(false);
			return (
				<>
					<button onClick={() => setOpen(true)}>open</button>
					<Modal open={open} onClose={() => setOpen(false)} title="x">
						<button>inside</button>
					</Modal>
				</>
			);
		};
		render(<Harness />);
		const opener = screen.getByText('open');
		opener.focus();
		fireEvent.click(opener);
		await screen.findByRole('dialog');
		// The title-bar close button is the first focusable element.
		await waitFor(() =>
			expect(screen.getByLabelText('Close Modal')).toHaveFocus(),
		);
		fireEvent.keyDown(window, { key: 'Escape' });
		await waitFor(() => expect(opener).toHaveFocus());
	});
});

describe('Modal closing and structure', () => {
	it('asks to close from the close button and from the backdrop', async () => {
		const onClose = vi.fn();
		render(
			<Modal open onClose={onClose} title="Settings">
				Body
			</Modal>,
		);
		await userEvent.click(await screen.findByLabelText('Close Modal'));
		expect(onClose).toHaveBeenCalledTimes(1);

		const dialog = screen.getByRole('dialog');
		// eslint-disable-next-line testing-library/no-node-access
		const backdrop = dialog.previousElementSibling as HTMLElement;
		await userEvent.click(backdrop);
		expect(onClose).toHaveBeenCalledTimes(2);

		await userEvent.click(screen.getByText('Body'));
		expect(onClose).toHaveBeenCalledTimes(2);
	});

	it('renders no backdrop when backdrop is off', async () => {
		render(
			<Modal open backdrop={false} title="Settings">
				Body
			</Modal>,
		);
		const dialog = await screen.findByRole('dialog');
		// eslint-disable-next-line testing-library/no-node-access
		expect(dialog.previousElementSibling).toBeNull();
	});

	it('is a modal dialog named by its title and forwards ref, id and class', async () => {
		const ref = createRef<HTMLDivElement>();
		render(
			<Modal open ref={ref} id="settings" className="custom" title="Settings">
				Body
			</Modal>,
		);
		const dialog = await screen.findByRole('dialog', { name: 'Settings' });
		expect(dialog).toHaveAttribute('aria-modal', 'true');
		expect(dialog).toHaveAttribute('id', 'settings');
		expect(dialog).toHaveClass('modal-root', 'custom', 'retro-ui');
		expect(ref.current).toBe(dialog);
	});

	it('keeps Tab and Shift+Tab inside the dialog', async () => {
		render(
			<>
				<button>outside</button>
				<Modal open title="Settings">
					<button>first</button>
					<button>last</button>
				</Modal>
			</>,
		);
		const close = await screen.findByLabelText('Close Modal');
		await waitFor(() => expect(close).toHaveFocus());
		await userEvent.tab({ shift: true });
		expect(screen.getByText('last')).toHaveFocus();
		await userEvent.tab();
		expect(close).toHaveFocus();
	});
});

describe('Modal initialFocus', () => {
	it('focuses the element of a ref', async () => {
		const Harness = () => {
			const field = React.useRef<HTMLInputElement>(null);
			return (
				<Modal open title="x" initialFocus={field}>
					<button>first</button>
					<input aria-label="Name" ref={field} />
				</Modal>
			);
		};
		render(<Harness />);
		await waitFor(() => expect(screen.getByLabelText('Name')).toHaveFocus());
	});

	it('focuses the element a selector matches', async () => {
		render(
			<Modal open title="x" initialFocus="[name='ok']">
				<button>first</button>
				<button name="ok">OK</button>
			</Modal>,
		);
		await waitFor(() =>
			expect(screen.getByRole('button', { name: 'OK' })).toHaveFocus(),
		);
	});

	it('falls back to the close button when the selector matches nothing', async () => {
		render(
			<Modal open title="x" initialFocus="#missing">
				<button>first</button>
			</Modal>,
		);
		await waitFor(() =>
			expect(screen.getByLabelText('Close Modal')).toHaveFocus(),
		);
	});
});
