import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { Taskbar } from '../../taskbar/Taskbar';
import { ManagedWindow } from '../ManagedWindow';
import { TaskbarWindowList } from '../TaskbarWindowList';
import {
	useWindowManager,
	WindowManager,
	type WindowManagerContextValue,
} from '../WindowManager';
import {
	emptyWindowManagerState,
	type WindowManagerAction,
	windowManagerReducer,
	type WindowManagerState,
} from '../windowManagerState';

const build = (...actions: WindowManagerAction[]): WindowManagerState =>
	actions.reduce<WindowManagerState>(
		(state, action) => windowManagerReducer(state, action),
		emptyWindowManagerState,
	);

const twoWindows = () =>
	build(
		{ type: 'open', id: 'a', title: 'Alpha' },
		{ type: 'open', id: 'b', title: 'Beta' },
	);

let api: WindowManagerContextValue;
const Capture = () => {
	api = useWindowManager();
	return null;
};

const Desktop = () => {
	const { state } = useWindowManager();
	return (
		<>
			{state.windows.map((win) => (
				<ManagedWindow key={win.id} windowId={win.id}>
					<input aria-label={`${win.title} field`} />
					<input aria-label={`${win.title} second`} data-autofocus />
				</ManagedWindow>
			))}
			<Taskbar data-testid="taskbar">
				<TaskbarWindowList />
			</Taskbar>
			<Capture />
		</>
	);
};

const windowNamed = (name: string) => screen.getByRole('region', { name });
const taskbarButton = (name: string) =>
	within(screen.getByTestId('taskbar')).getByRole('button', { name });

describe('WindowManager', () => {
	it('has exactly one active window, stacked in front', () => {
		render(
			<WindowManager defaultState={twoWindows()}>
				<Desktop />
			</WindowManager>,
		);
		const alpha = windowNamed('Alpha');
		const beta = windowNamed('Beta');

		expect(beta).toHaveAttribute('data-state', 'active');
		expect(alpha).toHaveAttribute('data-state', 'inactive');
		expect(Number(beta.style.zIndex)).toBeGreaterThan(
			Number(alpha.style.zIndex),
		);
	});

	it('moves focus to the window that becomes active and back when it closes', async () => {
		const user = userEvent.setup();
		render(
			<WindowManager defaultState={twoWindows()}>
				<Desktop />
			</WindowManager>,
		);
		// The active window focuses its data-autofocus element.
		expect(screen.getByLabelText('Beta second')).toHaveFocus();

		await user.click(screen.getByLabelText('Alpha field'));
		expect(windowNamed('Alpha')).toHaveAttribute('data-state', 'active');
		expect(screen.getByLabelText('Alpha field')).toHaveFocus();

		await user.click(screen.getByLabelText('Beta second'));
		await user.click(
			within(windowNamed('Beta')).getByRole('button', {
				name: 'Close window',
			}),
		);
		expect(screen.queryByRole('region', { name: 'Beta' })).toBeNull();
		expect(windowNamed('Alpha')).toHaveAttribute('data-state', 'active');
		// Focus returns to where it was in Alpha.
		expect(screen.getByLabelText('Alpha field')).toHaveFocus();
	});

	it('minimizes from the title bar and hands focus to the next window', async () => {
		const user = userEvent.setup();
		render(
			<WindowManager defaultState={twoWindows()}>
				<Desktop />
			</WindowManager>,
		);
		const beta = windowNamed('Beta');
		await user.click(
			within(beta).getByRole('button', { name: 'Minimize window' }),
		);

		expect(beta).not.toBeVisible();
		expect(windowNamed('Alpha')).toHaveAttribute('data-state', 'active');
		expect(screen.getByLabelText('Alpha second')).toHaveFocus();
	});

	it('maximizes through the manager when the window is resizable', async () => {
		const user = userEvent.setup();
		const onStateChange = vi.fn();
		render(
			<WindowManager
				defaultState={build({ type: 'open', id: 'a', title: 'Alpha' })}
				onStateChange={onStateChange}
			>
				<ManagedWindow windowId="a" resizable />
			</WindowManager>,
		);
		await user.click(screen.getByRole('button', { name: 'Maximize window' }));

		expect(onStateChange.mock.lastCall?.[0].windows[0].maximized).toBe(true);
		expect(
			screen.getByRole('button', { name: 'Restore window' }),
		).toBeInTheDocument();
	});

	it('activates a window that gets focus from the keyboard', () => {
		render(
			<WindowManager defaultState={twoWindows()}>
				<Desktop />
			</WindowManager>,
		);
		act(() => screen.getByLabelText('Alpha field').focus());

		expect(windowNamed('Alpha')).toHaveAttribute('data-state', 'active');
		expect(screen.getByLabelText('Alpha field')).toHaveFocus();
	});

	it('activates an inactive window when it is maximized', () => {
		render(
			<WindowManager defaultState={twoWindows()}>
				<ManagedWindow windowId="a" resizable />
				<ManagedWindow windowId="b" resizable />
			</WindowManager>,
		);
		// A click with no mousedown first, as from the keyboard or a script.
		fireEvent.click(
			within(windowNamed('Alpha')).getByRole('button', {
				name: 'Maximize window',
			}),
		);

		expect(windowNamed('Alpha')).toHaveAttribute('data-state', 'active');
		expect(windowNamed('Alpha')).toHaveAttribute('data-maximized');
	});

	it('works with controlled state', async () => {
		const user = userEvent.setup();
		const seen: WindowManagerState[] = [];
		const Controlled = () => {
			const [state, setState] = useState(twoWindows);
			return (
				<WindowManager
					state={state}
					onStateChange={(next) => {
						seen.push(next);
						setState(next);
					}}
				>
					<Desktop />
				</WindowManager>
			);
		};
		render(<Controlled />);
		await user.click(taskbarButton('Alpha'));

		expect(windowNamed('Alpha')).toHaveAttribute('data-state', 'active');
		expect(seen[seen.length - 1]?.stack).toEqual(['b', 'a']);
	});

	it('does not change when a controlled parent ignores the change', async () => {
		const user = userEvent.setup();
		const state = twoWindows();
		render(
			<WindowManager state={state} onStateChange={() => undefined}>
				<Desktop />
			</WindowManager>,
		);
		await user.click(taskbarButton('Alpha'));

		expect(windowNamed('Beta')).toHaveAttribute('data-state', 'active');
	});

	it('opens windows in the configured cascade and chains actions in one tick', () => {
		render(
			<WindowManager cascade={{ origin: { x: 10, y: 20 }, step: 30 }}>
				<Desktop />
			</WindowManager>,
		);
		act(() => {
			api.open({ title: 'One' });
			api.open({ title: 'Two' });
			api.close('window-1');
		});

		expect(api.state.windows).toHaveLength(1);
		expect(api.state.windows[0]).toMatchObject({
			title: 'Two',
			position: { x: 40, y: 50 },
		});
		expect(windowNamed('Two')).toHaveStyle({ left: '40px', top: '50px' });
	});

	it('throws a clear error outside a WindowManager', () => {
		const error = vi
			.spyOn(console, 'error')
			.mockImplementation(() => undefined);
		expect(() => render(<Capture />)).toThrow(/inside a WindowManager/);
		error.mockRestore();
	});
});

describe('TaskbarWindowList', () => {
	it('presses the active window button', () => {
		render(
			<WindowManager defaultState={twoWindows()}>
				<Desktop />
			</WindowManager>,
		);
		expect(taskbarButton('Beta')).toHaveAttribute('aria-pressed', 'true');
		expect(taskbarButton('Alpha')).toHaveAttribute('aria-pressed', 'false');
	});

	it('minimizes the active window, then restores it', async () => {
		const user = userEvent.setup();
		render(
			<WindowManager defaultState={twoWindows()}>
				<Desktop />
			</WindowManager>,
		);

		const beta = windowNamed('Beta');
		await user.click(taskbarButton('Beta'));
		expect(beta).not.toBeVisible();
		expect(windowNamed('Alpha')).toHaveAttribute('data-state', 'active');
		expect(taskbarButton('Beta')).toHaveAttribute('aria-pressed', 'false');

		await user.click(taskbarButton('Beta'));
		expect(beta).toBeVisible();
		expect(beta).toHaveAttribute('data-state', 'active');
	});

	it('activates an inactive window without minimizing anything', async () => {
		const user = userEvent.setup();
		render(
			<WindowManager defaultState={twoWindows()}>
				<Desktop />
			</WindowManager>,
		);

		await user.click(taskbarButton('Alpha'));
		expect(windowNamed('Alpha')).toHaveAttribute('data-state', 'active');
		expect(windowNamed('Beta')).toBeVisible();
	});

	it('takes custom labels and icons', () => {
		render(
			<WindowManager defaultState={twoWindows()}>
				<Taskbar>
					<TaskbarWindowList
						getLabel={(win) => `Window ${win.id}`}
						getIcon={() => <span data-testid="icon" />}
					/>
				</Taskbar>
			</WindowManager>,
		);
		expect(
			screen.getByRole('button', { name: 'Window a' }),
		).toBeInTheDocument();
		expect(screen.getAllByTestId('icon')).toHaveLength(2);
	});
});
