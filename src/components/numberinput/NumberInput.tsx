/** @jsxImportSource theme-ui */
import { forwardRef, useEffect, useId, useRef, useState } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './NumberInput.styled';

export type NumberInputSize = 'small' | 'medium' | 'large';

export interface NumberInputProps extends Omit<
	React.InputHTMLAttributes<HTMLInputElement>,
	| 'value'
	| 'defaultValue'
	| 'onChange'
	| 'min'
	| 'max'
	| 'step'
	| 'size'
	| 'type'
> {
	/**
	 * The number in the field, or `null` when it is empty. Pass it to control
	 * the component.
	 *
	 * @default undefined
	 */
	value?: number | null;
	/**
	 * Starting number when the component is uncontrolled.
	 *
	 * @default null
	 */
	defaultValue?: number | null;
	/**
	 * Called with the new number, or `null` when the field is emptied.
	 * Typed numbers are reported as typed and clamped when the field loses
	 * focus.
	 *
	 * @default undefined
	 */
	onChange?: (value: number | null) => void;
	/**
	 * Smallest allowed number.
	 *
	 * @default undefined
	 */
	min?: number;
	/**
	 * Largest allowed number.
	 *
	 * @default undefined
	 */
	max?: number;
	/**
	 * Amount added or removed by the arrow keys and the spin buttons.
	 * Page Up and Page Down move by ten steps.
	 *
	 * @default 1
	 */
	step?: number;
	/**
	 * Label rendered above the field.
	 *
	 * @default undefined
	 */
	label?: string;
	/**
	 * Height and text size of the field.
	 *
	 * @default 'medium'
	 */
	size?: NumberInputSize;
	/**
	 * Disables the field and both spin buttons.
	 *
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Shows the number but blocks typing and stepping.
	 *
	 * @default false
	 */
	readOnly?: boolean;
	/**
	 * Helper text rendered below the field. Shown in the error colour when
	 * `error` is set.
	 *
	 * @default undefined
	 */
	helperText?: string;
	/**
	 * Renders the field in an error state and marks it invalid.
	 *
	 * @default false
	 */
	error?: boolean;
	/**
	 * Accessible name of the button that steps up.
	 *
	 * @default 'Increase'
	 */
	incrementLabel?: string;
	/**
	 * Accessible name of the button that steps down.
	 *
	 * @default 'Decrease'
	 */
	decrementLabel?: string;
	/**
	 * Theme-ui styling properties, applied to the root wrapper.
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

const REPEAT_DELAY = 400;
const REPEAT_INTERVAL = 60;
const NUMERIC = /^-?\d*\.?\d*$/;

// Works from the exponent form so that 1e-7 counts as seven decimals.
const decimals = (n: number) => {
	const [mantissa, exponent] = n.toExponential().split('e');
	const dot = mantissa.indexOf('.');
	const mantissaDecimals = dot < 0 ? 0 : mantissa.length - dot - 1;
	return Math.min(100, Math.max(0, mantissaDecimals - Number(exponent)));
};

// Only the large field has room for the seven pixel arrow.
const Arrow = ({ down, small }: { down: boolean; small: boolean }) => {
	const width = small ? 5 : 7;
	const height = small ? 3 : 4;
	return (
		<svg
			width={width}
			height={height}
			viewBox={`0 0 ${width} ${height}`}
			shapeRendering="crispEdges"
			aria-hidden="true"
			focusable="false"
		>
			<path
				d={
					small
						? 'M2 0h1v1h1v1h1v1H0V2h1V1h1z'
						: 'M3 0h1v1h1v1h1v1h1v1H0V3h1V2h1V1h1z'
				}
				transform={down ? `rotate(180 ${width / 2} ${height / 2})` : undefined}
			/>
		</svg>
	);
};

/**
 * A numeric field with a pair of spin buttons. Arrow Up and Arrow Down
 * change the number by one step, Page Up and Page Down by ten, Home and End
 * jump to `min` and `max`. Holding a spin button repeats the step. The ref
 * and any extra props go to the native `input`.
 *
 * @example
 * <NumberInput label="Copies" defaultValue={1} min={1} max={99} />
 */
export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(
	(
		{
			id,
			className,
			sx,
			value,
			defaultValue = null,
			onChange,
			min,
			max,
			step = 1,
			label,
			size = 'medium',
			disabled = false,
			readOnly = false,
			helperText,
			error = false,
			'aria-describedby': describedBy,
			incrementLabel = 'Increase',
			decrementLabel = 'Decrease',
			onKeyDown,
			onBlur,
			...rest
		},
		ref,
	) => {
		const generatedId = useId();
		const inputId = id ?? generatedId;
		const helperId = helperText !== undefined ? `${inputId}-helper` : undefined;
		const inputRef = useRef<HTMLInputElement | null>(null);

		const isControlled = value !== undefined;
		const [internalValue, setInternalValue] = useState(defaultValue);
		const current = isControlled ? value : internalValue;

		// Text being typed. It stays on screen while the value is what it was
		// before the keystroke (a parent may decline a partial number) or what
		// the keystroke produced. Any other value came from outside and wins.
		const [typed, setTyped] = useState<{
			text: string;
			before: number | null;
			value: number | null;
		} | null>(null);
		const draft =
			typed && (typed.value === current || typed.before === current)
				? typed.text
				: null;
		const clearDraft = () => setTyped(null);
		// Text such as "1,5" that is on screen but is not the value.
		const isUnparsed =
			draft !== null &&
			draft.trim() !== '' &&
			!(NUMERIC.test(draft.trim()) && Number.isFinite(Number(draft.trim())));

		// Read by the repeat timer, which outlives the render that started it.
		const currentRef = useRef(current);
		currentRef.current = current;

		const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
		const stopRepeat = () => clearTimeout(timer.current);
		useEffect(() => stopRepeat, []);

		const clamp = (n: number) =>
			Math.min(max ?? Infinity, Math.max(min ?? -Infinity, n));

		const commit = (next: number | null) => {
			if (next === currentRef.current) return;
			if (!isControlled) {
				setInternalValue(next);
				currentRef.current = next;
			}
			onChange?.(next);
		};

		const canStep = !disabled && !readOnly;
		const canStepRef = useRef(canStep);
		canStepRef.current = canStep;
		useEffect(() => {
			if (!canStep) stopRepeat();
		}, [canStep]);

		const stepBy = (amount: number) => {
			const from = currentRef.current ?? 0;
			const precision = Math.max(decimals(step), decimals(from));
			clearDraft();
			commit(clamp(Number((from + amount).toFixed(precision))));
		};
		const stepByRef = useRef(stepBy);
		stepByRef.current = stepBy;

		const startRepeat = (amount: number) => {
			stopRepeat();
			stepBy(amount);
			const tick = () => {
				if (!canStepRef.current) return;
				stepByRef.current(amount);
				timer.current = setTimeout(tick, REPEAT_INTERVAL);
			};
			timer.current = setTimeout(tick, REPEAT_DELAY);
		};

		const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
			const text = event.target.value;
			const trimmed = text.trim();
			let next = currentRef.current;
			if (trimmed === '') {
				next = null;
			} else if (NUMERIC.test(trimmed) && Number.isFinite(Number(trimmed))) {
				next = Number(trimmed);
			}
			setTyped({ text, before: currentRef.current, value: next });
			commit(next);
		};

		const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
			onKeyDown?.(event);
			if (event.defaultPrevented || !canStep) return;

			const amounts: Record<string, number> = {
				ArrowUp: step,
				ArrowDown: -step,
				PageUp: step * 10,
				PageDown: -step * 10,
			};

			if (event.key in amounts) {
				event.preventDefault();
				stepBy(amounts[event.key]);
			} else if (event.key === 'Enter') {
				// Clamp before a surrounding form reads the field.
				if (currentRef.current !== null) commit(clamp(currentRef.current));
				clearDraft();
			} else if (event.key === 'Home' && min !== undefined) {
				event.preventDefault();
				clearDraft();
				commit(min);
			} else if (event.key === 'End' && max !== undefined) {
				event.preventDefault();
				clearDraft();
				commit(max);
			}
		};

		const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
			onBlur?.(event);
			if (event.defaultPrevented) return;
			if (currentRef.current !== null) commit(clamp(currentRef.current));
			clearDraft();
		};

		const spinButton = (amount: number, name: string) => (
			<Sc.SpinButton
				type="button"
				tabIndex={-1}
				aria-label={name}
				disabled={disabled}
				className="numberinput-spin-button"
				// Keeps keyboard focus in the field while the button is held.
				onMouseDown={(event) => event.preventDefault()}
				onPointerDown={(event) => {
					if (event.button !== 0 || !canStep) return;
					inputRef.current?.focus();
					startRepeat(amount);
				}}
				onPointerUp={stopRepeat}
				onPointerLeave={stopRepeat}
				onPointerCancel={stopRepeat}
				// Assistive tech activates the button without pointer events.
				onClick={(event) => {
					if (event.detail === 0 && canStep) stepBy(amount);
				}}
			>
				<Arrow down={amount < 0} small={size !== 'large'} />
			</Sc.SpinButton>
		);

		return (
			<Sc.Root
				sx={sx}
				className={classNames('numberinput-root', className, commonClassNames)}
			>
				{label !== undefined && (
					<Sc.Label
						htmlFor={inputId}
						$disabled={disabled}
						className="numberinput-label"
					>
						{label}
					</Sc.Label>
				)}
				<Sc.Field $size={size} $disabled={disabled} $readOnly={readOnly}>
					<Sc.Input
						ref={(node: HTMLInputElement | null) => {
							inputRef.current = node;
							if (typeof ref === 'function') {
								ref(node);
							} else if (ref) {
								ref.current = node;
							}
						}}
						id={inputId}
						type="text"
						inputMode="decimal"
						autoComplete="off"
						role="spinbutton"
						aria-valuenow={current ?? undefined}
						aria-invalid={error || isUnparsed || undefined}
						aria-describedby={classNames(describedBy, helperId) || undefined}
						aria-valuemin={min}
						aria-valuemax={max}
						disabled={disabled}
						readOnly={readOnly}
						className="numberinput-input"
						{...rest}
						value={draft ?? (current === null ? '' : String(current))}
						onChange={handleChange}
						onKeyDown={handleKeyDown}
						onBlur={handleBlur}
					/>
					<Sc.Spin $size={size}>
						{spinButton(step, incrementLabel)}
						{spinButton(-step, decrementLabel)}
					</Sc.Spin>
				</Sc.Field>
				{(helperText !== undefined || error) && (
					<Sc.HelperText
						id={helperId}
						aria-hidden={helperText === undefined || undefined}
						$error={error}
						className="numberinput-helper"
					>
						{helperText ?? '\u00a0'}
					</Sc.HelperText>
				)}
			</Sc.Root>
		);
	},
);

NumberInput.displayName = 'NumberInput';
