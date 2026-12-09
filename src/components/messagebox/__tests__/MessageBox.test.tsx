import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, useState } from 'react';
import { MessageBox, MessageBoxProps } from '../MessageBox';

const names = () =>
	screen
		.getAllByRole('button')
		.map((button) => button.textContent)
		.filter(Boolean);

describe('MessageBox', () => {
	it('is an alert dialog named by its title and described by its message', async () => {
		render(
			<MessageBox open title="Notepad">
				File not found.
			</MessageBox>,
		);
		const dialog = await screen.findByRole('alertdialog', { name: 'Notepad' });
		expect(dialog).toHaveAccessibleDescription('File not found.');
		expect(dialog).toHaveAttribute('aria-modal', 'true');
		expect(dialog).toHaveClass('messagebox-root');
	});

	it('renders nothing when closed', () => {
		render(<MessageBox title="Notepad">File not found.</MessageBox>);
		expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
	});

	it.each<[NonNullable<MessageBoxProps['buttons']>, string[]]>([
		['ok', ['OK']],
		['okCancel', ['OK', 'Cancel']],
		['yesNo', ['Yes', 'No']],
		['yesNoCancel', ['Yes', 'No', 'Cancel']],
		['retryCancel', ['Retry', 'Cancel']],
	])('shows the %s buttons', async (buttons, expected) => {
		render(
			<MessageBox open buttons={buttons}>
				Message
			</MessageBox>,
		);
		await screen.findByRole('alertdialog');
		expect(names()).toEqual(expected);
	});

	it('reports the clicked action, then closes', async () => {
		const calls: string[] = [];
		render(
			<MessageBox
				open
				buttons="yesNoCancel"
				onAction={(action) => calls.push(action)}
				onClose={() => calls.push('close')}
			>
				Save changes?
			</MessageBox>,
		);
		await userEvent.click(await screen.findByRole('button', { name: 'No' }));
		expect(calls).toEqual(['no', 'close']);
	});

	it('focuses the first button by default', async () => {
		render(
			<MessageBox open buttons="yesNo">
				Delete?
			</MessageBox>,
		);
		const yes = await screen.findByRole('button', { name: 'Yes' });
		await waitFor(() => expect(yes).toHaveFocus());
	});

	it('focuses the chosen default button and activates it on Enter', async () => {
		const onAction = vi.fn();
		render(
			<MessageBox open buttons="yesNo" defaultButton="no" onAction={onAction}>
				Delete?
			</MessageBox>,
		);
		const no = await screen.findByRole('button', { name: 'No' });
		await waitFor(() => expect(no).toHaveFocus());
		await userEvent.keyboard('{Enter}');
		expect(onAction).toHaveBeenCalledTimes(1);
		expect(onAction).toHaveBeenCalledWith('no');
	});

	it('answers Enter with the default button when focus is on the dialog', async () => {
		const onAction = vi.fn();
		const onClose = vi.fn();
		render(
			<MessageBox open buttons="okCancel" onAction={onAction} onClose={onClose}>
				Format disk?
			</MessageBox>,
		);
		const dialog = await screen.findByRole('alertdialog');
		dialog.focus();
		fireEvent.keyDown(dialog, { key: 'Enter' });
		expect(onAction).toHaveBeenCalledWith('ok');
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it.each<[NonNullable<MessageBoxProps['buttons']>, string]>([
		['okCancel', 'cancel'],
		['yesNoCancel', 'cancel'],
		['retryCancel', 'cancel'],
	])('maps Escape in a %s box to %s', async (buttons, expected) => {
		const onAction = vi.fn();
		const onClose = vi.fn();
		render(
			<MessageBox open buttons={buttons} onAction={onAction} onClose={onClose}>
				Message
			</MessageBox>,
		);
		await screen.findByRole('alertdialog');
		fireEvent.keyDown(window, { key: 'Escape' });
		expect(onAction).toHaveBeenCalledWith(expected);
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it('closes an OK-only box on Escape without reporting an action', async () => {
		const onAction = vi.fn();
		const onClose = vi.fn();
		render(
			<MessageBox open onAction={onAction} onClose={onClose}>
				Done.
			</MessageBox>,
		);
		await screen.findByRole('alertdialog');
		fireEvent.keyDown(window, { key: 'Escape' });
		expect(onAction).not.toHaveBeenCalled();
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it('treats the title bar close button as cancel', async () => {
		const onAction = vi.fn();
		render(
			<MessageBox open buttons="okCancel" onAction={onAction}>
				Message
			</MessageBox>,
		);
		await userEvent.click(await screen.findByLabelText('Close Modal'));
		expect(onAction).toHaveBeenCalledWith('cancel');
	});

	it('hides the built-in icon from assistive tech and accepts a custom one', async () => {
		const { rerender } = render(
			<MessageBox open icon="warning">
				Careful.
			</MessageBox>,
		);
		const dialog = await screen.findByRole('alertdialog');
		// eslint-disable-next-line testing-library/no-node-access
		expect(dialog.querySelector('[aria-hidden="true"] svg')).not.toBeNull();

		rerender(
			<MessageBox open icon={<span data-testid="custom-icon" />}>
				Careful.
			</MessageBox>,
		);
		expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
	});

	it('uses translated button captions', async () => {
		render(
			<MessageBox open buttons="yesNo" labels={{ yes: 'Da', no: 'Ne' }}>
				Obrisati?
			</MessageBox>,
		);
		await screen.findByRole('alertdialog');
		expect(names()).toEqual(['Da', 'Ne']);
	});

	it('returns focus to the opener when it closes', async () => {
		const Harness = () => {
			const [open, setOpen] = useState(false);
			return (
				<>
					<button onClick={() => setOpen(true)}>open</button>
					<MessageBox open={open} onClose={() => setOpen(false)}>
						Done.
					</MessageBox>
				</>
			);
		};
		render(<Harness />);
		const opener = screen.getByText('open');
		await userEvent.click(opener);
		const ok = await screen.findByRole('button', { name: 'OK' });
		await waitFor(() => expect(ok).toHaveFocus());
		await userEvent.keyboard('{Enter}');
		await waitFor(() =>
			expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument(),
		);
		expect(opener).toHaveFocus();
	});

	it('forwards the ref to the dialog element', async () => {
		const ref = createRef<HTMLDivElement>();
		render(
			<MessageBox open ref={ref}>
				Done.
			</MessageBox>,
		);
		expect(await screen.findByRole('alertdialog')).toBe(ref.current);
	});
});

describe('MessageBox review fixes', () => {
	it('closes a yes/no box on Escape without reporting an answer', async () => {
		const onAction = vi.fn();
		const onClose = vi.fn();
		render(
			<MessageBox open buttons="yesNo" onAction={onAction} onClose={onClose}>
				Message
			</MessageBox>,
		);
		await screen.findByRole('alertdialog');
		fireEvent.keyDown(window, { key: 'Escape' });
		expect(onAction).not.toHaveBeenCalled();
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it('ignores the Enter that confirms an IME composition', async () => {
		const onAction = vi.fn();
		render(
			<MessageBox open title="Rename" onAction={onAction}>
				<input aria-label="Name" />
			</MessageBox>,
		);
		const input = await screen.findByLabelText('Name');
		fireEvent.keyDown(input, { key: 'Enter', isComposing: true });
		expect(onAction).not.toHaveBeenCalled();
		fireEvent.keyDown(input, { key: 'Enter' });
		expect(onAction).toHaveBeenCalledWith('ok');
	});
});

describe('MessageBox icon names', () => {
	it('shows a string that is not a built-in icon name as it is', async () => {
		render(
			<MessageBox open icon="toString">
				Saved
			</MessageBox>,
		);
		await screen.findByRole('alertdialog');
		// eslint-disable-next-line testing-library/no-node-access
		const icon = document.querySelector('.messagebox-icon');
		expect(icon).toHaveTextContent('toString');
		expect(icon?.innerHTML).toBe('toString');
	});
});
