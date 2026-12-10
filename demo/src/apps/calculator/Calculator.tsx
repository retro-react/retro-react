import { type KeyboardEvent, useState } from 'react';
import { Button, Input, styled } from 'retro-react';
import { type AppProps, AppWindow } from '../../wm/AppWindow';
import {
	type CalculatorKey,
	initialCalculator,
	keyFromKeyboard,
	press,
} from './arithmetic';

interface KeyDefinition {
	key: CalculatorKey;
	label: string;
	/** Spoken name, for keys whose label is a symbol. */
	name?: string;
	kind?: 'operator';
}

const EDIT_KEYS: KeyDefinition[] = [
	{ key: 'backspace', label: 'Back', name: 'Backspace' },
	{ key: 'clearEntry', label: 'CE', name: 'Clear entry' },
	{ key: 'clear', label: 'C', name: 'Clear' },
];

const KEYPAD: KeyDefinition[] = [
	{ key: '7', label: '7' },
	{ key: '8', label: '8' },
	{ key: '9', label: '9' },
	{ key: '/', label: '/', name: 'Divide', kind: 'operator' },
	{ key: 'sqrt', label: 'sqrt', name: 'Square root' },
	{ key: '4', label: '4' },
	{ key: '5', label: '5' },
	{ key: '6', label: '6' },
	{ key: '*', label: '*', name: 'Multiply', kind: 'operator' },
	{ key: 'percent', label: '%', name: 'Percent' },
	{ key: '1', label: '1' },
	{ key: '2', label: '2' },
	{ key: '3', label: '3' },
	{ key: '-', label: '-', name: 'Subtract', kind: 'operator' },
	{ key: 'reciprocal', label: '1/x', name: 'Reciprocal' },
	{ key: '0', label: '0' },
	{ key: 'negate', label: '+/-', name: 'Change sign' },
	{ key: '.', label: '.', name: 'Decimal point' },
	{ key: '+', label: '+', name: 'Add', kind: 'operator' },
	{ key: '=', label: '=', name: 'Equals', kind: 'operator' },
];

const Layout = styled.div`
	display: grid;
	gap: 8px;
`;

const Keys = styled.div<{ $columns: number }>`
	display: grid;
	grid-template-columns: repeat(${({ $columns }) => $columns}, 1fr);
	gap: 4px;
`;

const keyStyle = { minWidth: 0, width: '100%', height: 28, padding: 0 };

export const Calculator = ({ win }: AppProps) => {
	const [state, setState] = useState(initialCalculator);

	const handleKeyDown = (event: KeyboardEvent) => {
		const onButton = (event.target as HTMLElement).tagName === 'BUTTON';
		// Enter and Space on a focused button already press that button.
		if (onButton && (event.key === 'Enter' || event.key === ' ')) return;
		if (event.ctrlKey || event.metaKey || event.altKey) return;

		const key = keyFromKeyboard(event.key);
		if (!key) return;
		// Also keeps Escape from closing the window.
		event.preventDefault();
		setState((current) => press(current, key));
	};

	const renderKey = ({ key, label, name, kind }: KeyDefinition) => (
		<Button
			key={key}
			aria-label={name}
			sx={{ ...keyStyle, color: kind === 'operator' ? '#aa0000' : '#000080' }}
			onClick={() => setState((current) => press(current, key))}
		>
			{label}
		</Button>
	);

	return (
		<AppWindow win={win} onKeyDown={handleKeyDown}>
			<Layout>
				<Input
					readOnly
					aria-label="Display"
					aria-live="polite"
					value={state.display}
					// A read-only Input is grey. A calculator display is white.
					style={{ textAlign: 'right', background: '#fff' }}
				/>
				<Keys $columns={3}>{EDIT_KEYS.map(renderKey)}</Keys>
				<Keys $columns={5}>{KEYPAD.map(renderKey)}</Keys>
			</Layout>
		</AppWindow>
	);
};
