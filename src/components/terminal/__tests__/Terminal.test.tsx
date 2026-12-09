import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Terminal } from '../Terminal';

describe('Terminal', () => {
	it('focuses the input on mount by default', () => {
		render(<Terminal />);
		expect(screen.getByRole('textbox')).toHaveFocus();
	});

	it('does not take focus when autoFocus is false', () => {
		// eslint-disable-next-line jsx-a11y/no-autofocus
		render(<Terminal autoFocus={false} />);
		expect(screen.getByRole('textbox')).not.toHaveFocus();
	});

	it('labels the input', () => {
		render(<Terminal inputLabel="Command" />);
		expect(
			screen.getByRole('textbox', { name: 'Command' }),
		).toBeInTheDocument();
	});

	it('still focuses the input on click when the consumer passes onClick', async () => {
		const onClick = vi.fn();
		render(
			// eslint-disable-next-line jsx-a11y/no-autofocus
			<Terminal autoFocus={false} onClick={onClick} data-testid="terminal" />,
		);
		await userEvent.click(screen.getByTestId('terminal'));
		expect(onClick).toHaveBeenCalledTimes(1);
		expect(screen.getByRole('textbox')).toHaveFocus();
	});

	it('leaves focus alone when the consumer prevents the click', async () => {
		render(
			<Terminal
				// eslint-disable-next-line jsx-a11y/no-autofocus
				autoFocus={false}
				onClick={(event) => event.preventDefault()}
				data-testid="terminal"
			/>,
		);
		await userEvent.click(screen.getByTestId('terminal'));
		expect(screen.getByRole('textbox')).not.toHaveFocus();
	});

	it('echoes the command when there is no onCommandSubmit', async () => {
		render(<Terminal prompt="$" />);
		await userEvent.type(screen.getByRole('textbox'), 'dir{Enter}');
		const log = screen.getByRole('log');
		// eslint-disable-next-line testing-library/no-node-access
		expect(log.childElementCount).toBe(2);
		expect(log).toHaveTextContent(/^\$ dirdir$/);
		expect(screen.getByRole('textbox')).toHaveValue('');
	});

	it('appends a returned string as output', async () => {
		const onCommandSubmit = vi.fn((command: string) => `ran ${command}`);
		render(<Terminal onCommandSubmit={onCommandSubmit} />);
		await userEvent.type(screen.getByRole('textbox'), 'ls{Enter}');
		expect(onCommandSubmit).toHaveBeenCalledWith('ls');
		expect(within(screen.getByRole('log')).getByText('ran ls')).toBeVisible();
	});

	it('appends each line of a returned array', async () => {
		render(<Terminal onCommandSubmit={() => ['one', 'two']} />);
		await userEvent.type(screen.getByRole('textbox'), 'x{Enter}');
		const log = screen.getByRole('log');
		// eslint-disable-next-line testing-library/no-node-access
		expect(log.childElementCount).toBe(3);
		expect(within(log).getByText('one')).toBeInTheDocument();
		expect(within(log).getByText('two')).toBeInTheDocument();
	});

	it('adds no output when onCommandSubmit returns nothing', async () => {
		render(<Terminal onCommandSubmit={() => undefined} />);
		await userEvent.type(screen.getByRole('textbox'), 'x{Enter}');
		// eslint-disable-next-line testing-library/no-node-access
		expect(screen.getByRole('log').childElementCount).toBe(1);
	});

	it('reports the text as it is typed', async () => {
		const getCurrentText = vi.fn();
		render(<Terminal getCurrentText={getCurrentText} />);
		await userEvent.type(screen.getByRole('textbox'), 'ab');
		expect(getCurrentText).toHaveBeenNthCalledWith(1, 'a');
		expect(getCurrentText).toHaveBeenNthCalledWith(2, 'ab');
	});

	it('scrolls to the newest line after a command', async () => {
		render(<Terminal data-testid="terminal" />);
		const terminal = screen.getByTestId('terminal');
		Object.defineProperty(terminal, 'scrollHeight', { value: 500 });
		await userEvent.type(screen.getByRole('textbox'), 'x{Enter}');
		expect(terminal.scrollTop).toBe(500);
	});

	it('forwards object and callback refs to the root', () => {
		const objectRef = createRef<HTMLDivElement>();
		const callbackRef = vi.fn();
		render(<Terminal ref={objectRef} data-testid="a" />);
		render(<Terminal ref={callbackRef} data-testid="b" />);
		expect(objectRef.current).toBe(screen.getByTestId('a'));
		expect(callbackRef).toHaveBeenCalledWith(screen.getByTestId('b'));
	});

	it('keeps the root classes when the consumer passes className', () => {
		render(<Terminal className="mine" data-testid="terminal" />);
		expect(screen.getByTestId('terminal')).toHaveClass(
			'terminal-root',
			'retro-ui',
			'mine',
		);
	});
});
