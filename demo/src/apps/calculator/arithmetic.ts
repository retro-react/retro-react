// The arithmetic of a four-function desk calculator, as a pure state machine.

export type Operator = '+' | '-' | '*' | '/';

export type CalculatorKey =
	| '0'
	| '1'
	| '2'
	| '3'
	| '4'
	| '5'
	| '6'
	| '7'
	| '8'
	| '9'
	| '.'
	| Operator
	| '='
	| 'clear'
	| 'clearEntry'
	| 'backspace'
	| 'negate'
	| 'sqrt'
	| 'percent'
	| 'reciprocal';

export interface CalculatorState {
	/** The text in the display: a number or an error message. */
	display: string;
	/** The left operand, once an operator has been pressed. */
	stored: number | null;
	operator: Operator | null;
	/** The next digit starts a new number instead of extending the display. */
	fresh: boolean;
	error: boolean;
}

export const initialCalculator: CalculatorState = {
	display: '0',
	stored: null,
	operator: null,
	fresh: true,
	error: false,
};

const MAX_DIGITS = 14;
const DIVIDE_BY_ZERO = 'Cannot divide by zero';
const INVALID_INPUT = 'Invalid input';

// Twelve significant digits hide binary rounding such as 0.1 + 0.2.
const format = (value: number): string => String(Number(value.toPrecision(12)));

const fail = (message: string): CalculatorState => ({
	...initialCalculator,
	display: message,
	error: true,
});

const calculate = (
	left: number,
	operator: Operator,
	right: number,
): number | null => {
	switch (operator) {
		case '+':
			return left + right;
		case '-':
			return left - right;
		case '*':
			return left * right;
		case '/':
			return right === 0 ? null : left / right;
	}
};

/** Shows the result of a one-number function such as square root. */
const replace = (state: CalculatorState, value: number): CalculatorState => ({
	...state,
	display: format(value),
	fresh: true,
});

const isDigit = (key: CalculatorKey): boolean => /^[0-9]$/.test(key);

export const press = (
	state: CalculatorState,
	key: CalculatorKey,
): CalculatorState => {
	if (key === 'clear') return initialCalculator;
	if (state.error) return key === 'clearEntry' ? initialCalculator : state;

	const value = Number(state.display);

	if (isDigit(key)) {
		if (state.fresh || state.display === '0') {
			return { ...state, display: key, fresh: false };
		}
		const digits = state.display.replace(/[^0-9]/g, '').length;
		return digits >= MAX_DIGITS
			? state
			: { ...state, display: state.display + key };
	}

	switch (key) {
		case '.':
			if (state.fresh) return { ...state, display: '0.', fresh: false };
			return state.display.includes('.')
				? state
				: { ...state, display: `${state.display}.` };

		case 'backspace': {
			if (state.fresh) return state;
			const shorter = state.display.slice(0, -1);
			return {
				...state,
				display: shorter === '' || shorter === '-' ? '0' : shorter,
			};
		}

		case 'clearEntry':
			return { ...state, display: '0', fresh: true };

		case 'negate':
			return value === 0 ? state : { ...state, display: format(-value) };

		case 'sqrt':
			return value < 0 ? fail(INVALID_INPUT) : replace(state, Math.sqrt(value));

		case 'reciprocal':
			return value === 0 ? fail(DIVIDE_BY_ZERO) : replace(state, 1 / value);

		case 'percent':
			return replace(state, ((state.stored ?? 0) * value) / 100);

		case '=': {
			if (state.operator === null || state.stored === null) {
				return { ...state, fresh: true };
			}
			const result = calculate(state.stored, state.operator, value);
			return result === null
				? fail(DIVIDE_BY_ZERO)
				: { ...initialCalculator, display: format(result) };
		}

		default: {
			// An operator. A pending one is worked out first, so 2 + 3 * shows 5.
			const operator = key as Operator;
			if (state.operator === null || state.stored === null || state.fresh) {
				return { ...state, stored: value, operator, fresh: true };
			}
			const result = calculate(state.stored, state.operator, value);
			return result === null
				? fail(DIVIDE_BY_ZERO)
				: {
						...state,
						display: format(result),
						stored: result,
						operator,
						fresh: true,
					};
		}
	}
};

const KEYBOARD: Record<string, CalculatorKey> = {
	Enter: '=',
	Escape: 'clear',
	Delete: 'clearEntry',
	Backspace: 'backspace',
	',': '.',
	'%': 'percent',
};

/** The calculator key for a `KeyboardEvent.key`, if it has one. */
export const keyFromKeyboard = (key: string): CalculatorKey | null => {
	if (/^[0-9.+\-*/=]$/.test(key)) return key as CalculatorKey;
	return KEYBOARD[key] ?? null;
};
