import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../App';

const windowNamed = (name: RegExp | string) =>
	screen.getByRole('region', { name });

const taskbarButton = (name: RegExp | string) =>
	within(screen.getByTestId('taskbar')).getByRole('button', { name });

beforeEach(() => {
	localStorage.clear();
});

describe('desktop', () => {
	it('starts with Files behind the read-me in Notes', () => {
		render(<App />);

		expect(windowNamed('C:\\ - Files')).toHaveAttribute(
			'data-state',
			'inactive',
		);
		expect(windowNamed('Read me.txt - Notes')).toHaveAttribute(
			'data-state',
			'active',
		);
		expect(
			screen.getByRole('textbox', { name: 'Document text' }),
		).toHaveFocus();
	});

	it('opens an app from its desktop icon with Enter and focuses it', async () => {
		const user = userEvent.setup();
		render(<App />);

		screen.getByRole('button', { name: 'Calculator' }).focus();
		await user.keyboard('{Enter}');

		const calculator = windowNamed('Calculator');
		expect(calculator).toHaveAttribute('data-state', 'active');
		expect(calculator).toHaveFocus();
		expect(windowNamed('Read me.txt - Notes')).toHaveAttribute(
			'data-state',
			'inactive',
		);

		await user.keyboard('6*7{Enter}');
		expect(screen.getByRole('textbox', { name: 'Display' })).toHaveValue('42');

		// Escape clears the calculator. It does not close the window.
		await user.keyboard('{Escape}');
		expect(screen.getByRole('textbox', { name: 'Display' })).toHaveValue('0');
	});

	it('raises a window from the taskbar and minimizes the active one', async () => {
		const user = userEvent.setup();
		render(<App />);
		const files = windowNamed('C:\\ - Files');
		const notes = windowNamed('Read me.txt - Notes');

		await user.click(taskbarButton('C:\\ - Files'));
		expect(files).toHaveAttribute('data-state', 'active');
		expect(Number(files.style.zIndex)).toBeGreaterThan(
			Number(notes.style.zIndex),
		);
		expect(taskbarButton('C:\\ - Files')).toHaveAttribute(
			'aria-pressed',
			'true',
		);

		await user.click(taskbarButton('C:\\ - Files'));
		expect(files).not.toBeVisible();
		expect(notes).toHaveAttribute('data-state', 'active');

		await user.click(taskbarButton('C:\\ - Files'));
		expect(files).toBeVisible();
		expect(files).toHaveAttribute('data-state', 'active');
	});

	it('closes a window and activates the one behind it', async () => {
		const user = userEvent.setup();
		render(<App />);

		await user.click(
			within(windowNamed('Read me.txt - Notes')).getByRole('button', {
				name: 'Close window',
			}),
		);

		expect(
			screen.queryByRole('region', { name: 'Read me.txt - Notes' }),
		).not.toBeInTheDocument();
		expect(windowNamed('C:\\ - Files')).toHaveAttribute('data-state', 'active');
	});

	it('asks before closing Notes with unsaved changes', async () => {
		const user = userEvent.setup();
		render(<App />);
		const notes = windowNamed('Read me.txt - Notes');

		await user.type(
			screen.getByRole('textbox', { name: 'Document text' }),
			'x',
		);
		await user.click(
			within(notes).getByRole('button', { name: 'Close window' }),
		);

		const question = await screen.findByRole('alertdialog', { name: 'Notes' });
		expect(question).toHaveTextContent('Do you want to save the changes?');

		await user.click(within(question).getByRole('button', { name: 'Cancel' }));
		expect(notes).toBeInTheDocument();
	});

	it('deletes a file after a confirmation', async () => {
		const user = userEvent.setup();
		render(<App />);
		const files = windowNamed('C:\\ - Files');

		await user.click(
			within(within(files).getByRole('tree')).getByText('Documents'),
		);
		await user.click(within(files).getByText('Shopping list.txt'));
		await user.keyboard('{Delete}');
		await user.click(
			within(
				await screen.findByRole('alertdialog', { name: 'Confirm Delete' }),
			).getByRole('button', { name: 'Yes' }),
		);

		expect(
			within(files).queryByText('Shopping list.txt'),
		).not.toBeInTheDocument();
		expect(within(files).getByText('Read me.txt')).toBeInTheDocument();
	});

	it('keeps open windows and settings across a reload', async () => {
		const user = userEvent.setup();
		const view = render(<App />);

		await user.dblClick(screen.getByRole('button', { name: 'Settings' }));
		await user.selectOptions(
			screen.getByRole('combobox', { name: 'Colour:' }),
			'Navy',
		);
		await user.click(screen.getByRole('button', { name: 'Apply' }));
		view.unmount();

		render(<App />);
		expect(windowNamed('Settings')).toHaveAttribute('data-state', 'active');
		expect(screen.getByRole('combobox', { name: 'Colour:' })).toHaveValue(
			'#000080',
		);
	});

	it('opens the project links from their desktop shortcuts', async () => {
		const user = userEvent.setup();
		const open = vi.spyOn(window, 'open').mockReturnValue(null);
		render(<App />);

		await user.dblClick(screen.getByRole('button', { name: 'GitHub' }));
		expect(open).toHaveBeenLastCalledWith(
			'https://github.com/retro-react/retro-react',
			'_blank',
			'noopener,noreferrer',
		);

		screen.getByRole('button', { name: 'retro-react on npm' }).focus();
		await user.keyboard('{Enter}');
		expect(open).toHaveBeenLastCalledWith(
			'https://www.npmjs.com/package/retro-react',
			'_blank',
			'noopener,noreferrer',
		);
		open.mockRestore();
	});

	it('maximizes an app window and restores it', async () => {
		const user = userEvent.setup();
		render(<App />);
		const notes = windowNamed('Read me.txt - Notes');

		await user.click(
			within(notes).getByRole('button', { name: 'Maximize window' }),
		);
		expect(notes).toHaveAttribute('data-maximized');
		await user.click(
			within(notes).getByRole('button', { name: 'Restore window' }),
		);
		expect(notes).not.toHaveAttribute('data-maximized');
	});
});
