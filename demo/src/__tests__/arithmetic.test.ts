import {
	type CalculatorKey,
	initialCalculator,
	keyFromKeyboard,
	press,
} from '../apps/calculator/arithmetic';

/** The display after pressing the keys in order. */
const display = (...keys: CalculatorKey[]): string =>
	keys.reduce(press, initialCalculator).display;

describe('calculator', () => {
	it('adds, subtracts, multiplies and divides', () => {
		expect(display('1', '2', '+', '3', '=')).toBe('15');
		expect(display('9', '-', '1', '0', '=')).toBe('-1');
		expect(display('6', '*', '7', '=')).toBe('42');
		expect(display('1', '/', '8', '=')).toBe('0.125');
	});

	it('works out a pending operation when the next operator is pressed', () => {
		expect(display('2', '+', '3', '*')).toBe('5');
		expect(display('2', '+', '3', '*', '4', '=')).toBe('20');
	});

	it('lets a second operator replace the first', () => {
		expect(display('8', '+', '-', '3', '=')).toBe('5');
	});

	it('starts a new number after a result', () => {
		expect(display('1', '+', '1', '=', '7')).toBe('7');
		expect(display('1', '+', '1', '=', '+', '5', '=')).toBe('7');
	});

	it('hides binary rounding', () => {
		expect(display('.', '1', '+', '.', '2', '=')).toBe('0.3');
	});

	it('accepts one decimal point per number', () => {
		expect(display('1', '.', '5', '.', '2')).toBe('1.52');
		expect(display('.')).toBe('0.');
	});

	it('edits the number being typed', () => {
		expect(display('1', '2', '3', 'backspace')).toBe('12');
		expect(display('5', 'backspace')).toBe('0');
		expect(display('5', 'negate')).toBe('-5');
		expect(display('8', '+', '5', 'clearEntry', '2', '=')).toBe('10');
	});

	it('does not edit a result with backspace', () => {
		expect(display('1', '2', '+', '1', '=', 'backspace')).toBe('13');
	});

	it('has square root, reciprocal and percent', () => {
		expect(display('8', '1', 'sqrt')).toBe('9');
		expect(display('4', 'reciprocal')).toBe('0.25');
		expect(display('2', '0', '0', '+', '1', '0', 'percent', '=')).toBe('220');
	});

	it('reports errors and recovers with C', () => {
		const error = ['1', '/', '0', '='].reduce<typeof initialCalculator>(
			(state, key) => press(state, key as CalculatorKey),
			initialCalculator,
		);

		expect(error.display).toBe('Cannot divide by zero');
		expect(press(error, '5')).toBe(error);
		expect(press(error, 'clear')).toBe(initialCalculator);
		expect(display('9', 'negate', 'sqrt')).toBe('Invalid input');
		expect(display('0', 'reciprocal')).toBe('Cannot divide by zero');
	});

	it('stops at fourteen digits', () => {
		const keys = Array.from<CalculatorKey>({ length: 20 }).fill('9');

		expect(display(...keys)).toHaveLength(14);
	});

	it('maps the keyboard to keys', () => {
		expect(keyFromKeyboard('7')).toBe('7');
		expect(keyFromKeyboard('*')).toBe('*');
		expect(keyFromKeyboard('Enter')).toBe('=');
		expect(keyFromKeyboard('Escape')).toBe('clear');
		expect(keyFromKeyboard(',')).toBe('.');
		expect(keyFromKeyboard('a')).toBeNull();
	});
});
