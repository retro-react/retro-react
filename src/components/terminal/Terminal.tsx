/** @jsxImportSource theme-ui */
import { forwardRef, useEffect, useRef, useState } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './Terminal.styled';

export interface TerminalProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The prompt symbol displayed at the beginning of the terminal line.
	 *
	 * @default "C:\\>"
	 */
	prompt?: string;

	/**
	 * A callback function that is invoked when a command is submitted by the user.
	 * The entered command is passed as an argument.
	 *
	 * If a string or string array is returned, it is appended to the terminal
	 * history as output, so you can display command results. Returning nothing
	 * adds no output. Without this prop the terminal echoes the command.
	 *
	 * @example (cmd) => `Result for: ${cmd}`
	 */
	onCommandSubmit?: (command: string) => string | string[] | void;

	/**
	 * Theme UI style object applied to the root element.
	 */
	sx?: ThemeUICSSObject;

	/**
	 * A callback function that is invoked whenever the input text changes.
	 * The current text in the input is passed as an argument.
	 *
	 * @example (text) => console.log(`Current text: ${text}`)
	 */
	getCurrentText?: (text: string) => void;

	/**
	 * Whether the input takes focus when the terminal mounts.
	 *
	 * @default true
	 */
	autoFocus?: boolean;

	/**
	 * The accessible name of the command input.
	 *
	 * @default 'Terminal input'
	 */
	inputLabel?: string;
}

/**
 * Terminal component that mimics the old command-line terminals.
 *
 * @example
 * <Terminal prompt="$" />
 */
export const Terminal = forwardRef<HTMLDivElement, TerminalProps>(
	(
		{
			id,
			className,
			prompt = 'C:\\>',
			onCommandSubmit,
			sx,
			getCurrentText,
			autoFocus = true,
			inputLabel = 'Terminal input',
			onClick,
			...rest
		},
		ref,
	) => {
		const [inputValue, setInputValue] = useState('');
		const [history, setHistory] = useState<
			{ type: 'input' | 'output'; value: string }[]
		>([]);
		const terminalRef = useRef<HTMLDivElement | null>(null);
		const inputRef = useRef<HTMLInputElement>(null);

		const setRefs = (element: HTMLDivElement | null) => {
			terminalRef.current = element;
			if (typeof ref === 'function') {
				ref(element);
			} else if (ref) {
				(ref as React.MutableRefObject<HTMLDivElement | null>).current =
					element;
			}
		};

		const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
			setInputValue(e.target.value);
			if (getCurrentText) {
				getCurrentText(e.target.value);
			}
		};

		const handleInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
			// Enter also confirms an IME composition, which is not a submit.
			if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
				setHistory((prev) => [...prev, { type: 'input', value: inputValue }]);

				if (onCommandSubmit) {
					const result = onCommandSubmit(inputValue);
					if (result !== undefined) {
						const lines = Array.isArray(result) ? result : [result];
						setHistory((prev) => [
							...prev,
							...lines.map((line) => ({
								type: 'output' as const,
								value: line,
							})),
						]);
					}
				} else {
					setHistory((prev) => [
						...prev,
						{ type: 'output', value: inputValue },
					]);
				}

				setInputValue('');
			}
		};

		// Keep the latest input and output in view.
		useEffect(() => {
			const terminal = terminalRef.current;
			if (terminal && history.length > 0) {
				terminal.scrollTop = terminal.scrollHeight;
			}
		}, [history]);

		useEffect(() => {
			if (autoFocus) inputRef.current?.focus({ preventScroll: true });
			// Only on mount, like the native autofocus attribute.
			// eslint-disable-next-line react-hooks/exhaustive-deps
		}, []);

		return (
			<Sc.Terminal
				ref={setRefs}
				id={id}
				sx={sx}
				className={classNames('terminal-root', className, commonClassNames)}
				{...rest}
				onClick={(event) => {
					onClick?.(event);
					if (!event.defaultPrevented) inputRef.current?.focus();
				}}
			>
				<div className="terminal-history" role="log">
					{history.map((item, idx) => (
						<div key={idx}>
							{item.type === 'input' ? <span>{prompt} </span> : null}
							{item.value}
						</div>
					))}
				</div>
				<span>{prompt} </span>
				<Sc.TerminalInput
					value={inputValue}
					onChange={handleInputChange}
					onKeyDown={handleInputKey}
					ref={inputRef}
					aria-label={inputLabel}
				/>
			</Sc.Terminal>
		);
	},
);

Terminal.displayName = 'Terminal';
