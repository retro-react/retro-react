/** @jsxImportSource theme-ui */
import { forwardRef, useEffect, useRef, useState } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './Slider.styled';

export interface SliderProps extends Omit<
	React.InputHTMLAttributes<HTMLInputElement>,
	'onChange' | 'value' | 'defaultValue' | 'min' | 'max' | 'step' | 'type'
> {
	/**
	 * The value of the Slider. When provided, the Slider is controlled.
	 *
	 * @default undefined
	 */
	value?: number;
	/**
	 * The default value of the Slider when uncontrolled.
	 *
	 * @default 0
	 */
	defaultValue?: number;
	/**
	 * The minimum allowed value of the Slider.
	 *
	 * @default 0
	 */
	min?: number;
	/**
	 * The maximum allowed value of the Slider.
	 *
	 * @default 100
	 */
	max?: number;
	/**
	 * The granularity the Slider can step through values.
	 *
	 * @default 1
	 */
	step?: number;
	/**
	 * Callback fired when the value changes.
	 *
	 * @default undefined
	 *
	 * @param {number} value The new value of the Slider.
	 */
	onChange?: (value: number) => void;
	/**
	 * If `true`, the Slider will be disabled.
	 *
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * If `true`, the Slider will show a tooltip with the current value when dragging.
	 *
	 * @default true
	 */
	showTooltip?: boolean;
	/**
	 * If `true`, the Slider will show tick marks along the track.
	 *
	 * @default false
	 */
	showTicks?: boolean;
	/**
	 * Custom labels for specific values. Object with value as key and label as value.
	 *
	 * @default undefined
	 */
	marks?: Record<number, string>;
	/**
	 * Theme-ui styling properties, applied to the native input.
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

// Older engines and jsdom may not know :focus-visible; treat focus as visible there.
const isFocusVisible = (element: Element) => {
	try {
		return element.matches(':focus-visible');
	} catch {
		return true;
	}
};

/**
 * A Windows 95/98 style range slider with a beveled track and thumb.
 * Tick marks, labelled marks and a value tooltip are optional.
 *
 * @example
 * // Basic volume slider
 * <Slider value={75} min={0} max={100} onChange={setVolume} />
 *
 * // Slider with custom marks and tooltip
 * <Slider
 *   value={50}
 *   showTicks
 *   marks={{ 0: 'Min', 50: 'Mid', 100: 'Max' }}
 *   showTooltip
 * />
 *
 * // Disabled slider
 * <Slider value={25} disabled />
 */
export const Slider = forwardRef<HTMLInputElement, SliderProps>(
	(
		{
			id,
			sx,
			className,
			value,
			defaultValue = 0,
			min = 0,
			max = 100,
			step = 1,
			showTooltip = true,
			showTicks = false,
			marks,
			onChange,
			disabled = false,
			onMouseDown,
			onMouseMove,
			onMouseEnter,
			onMouseLeave,
			onFocus,
			onBlur,
			...rest
		},
		ref,
	) => {
		const isControlled = value !== undefined;
		const [internalValue, setInternalValue] = useState(defaultValue);
		const [isDragging, setIsDragging] = useState(false);
		const [isHovering, setIsHovering] = useState(false);
		const [isKeyboardFocused, setIsKeyboardFocused] = useState(false);
		const [tooltipPosition, setTooltipPosition] = useState(0);
		const sliderRef = useRef<HTMLInputElement | null>(null);
		const setRefs = (node: HTMLInputElement | null) => {
			sliderRef.current = node;
			if (typeof ref === 'function') ref(node);
			else if (ref)
				(ref as React.MutableRefObject<HTMLInputElement | null>).current = node;
		};

		const currentValue = value ?? internalValue;

		const toPercent = (target: number) =>
			max === min ? 0 : ((target - min) / (max - min)) * 100;

		// The tooltip stays inside the track, 5% from either end.
		const placeTooltip = (percentage: number) =>
			setTooltipPosition(Math.max(5, Math.min(95, percentage)));

		const placeTooltipAtPointer = (clientX: number) => {
			if (!sliderRef.current) return;
			const rect = sliderRef.current.getBoundingClientRect();
			placeTooltip(((clientX - rect.left) / rect.width) * 100);
		};

		useEffect(() => {
			const percentage =
				max === min ? 0 : ((currentValue - min) / (max - min)) * 100;
			setTooltipPosition(Math.max(5, Math.min(95, percentage)));
		}, [currentValue, min, max]);

		const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
			const newValue = Number(event.target.value);
			if (!isControlled) {
				setInternalValue(newValue);
			}
			placeTooltip(toPercent(newValue));
			onChange?.(newValue);
		};

		const handleMouseDown = (event: React.MouseEvent<HTMLInputElement>) => {
			onMouseDown?.(event);
			if (!disabled && !event.defaultPrevented) {
				setIsDragging(true);
				placeTooltipAtPointer(event.clientX);
			}
		};

		const handleMouseMove = (event: React.MouseEvent<HTMLInputElement>) => {
			onMouseMove?.(event);
			if (isDragging && !event.defaultPrevented)
				placeTooltipAtPointer(event.clientX);
		};

		const handleMouseEnter = (event: React.MouseEvent<HTMLInputElement>) => {
			onMouseEnter?.(event);
			if (!disabled && !event.defaultPrevented) {
				setIsHovering(true);
			}
		};

		const handleMouseLeave = (event: React.MouseEvent<HTMLInputElement>) => {
			onMouseLeave?.(event);
			setIsHovering(false);
		};

		const handleFocus = (event: React.FocusEvent<HTMLInputElement>) => {
			onFocus?.(event);
			if (event.defaultPrevented) return;
			setIsKeyboardFocused(isFocusVisible(event.target));
		};

		const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
			onBlur?.(event);
			setIsKeyboardFocused(false);
		};

		useEffect(() => {
			if (isDragging) {
				const handleGlobalMouseMove = (event: MouseEvent) => {
					if (sliderRef.current) {
						const rect = sliderRef.current.getBoundingClientRect();
						const percentage = ((event.clientX - rect.left) / rect.width) * 100;
						setTooltipPosition(Math.max(5, Math.min(95, percentage)));
					}
				};

				const handleGlobalMouseUp = () => {
					setIsDragging(false);
				};

				document.addEventListener('mousemove', handleGlobalMouseMove);
				document.addEventListener('mouseup', handleGlobalMouseUp);

				return () => {
					document.removeEventListener('mousemove', handleGlobalMouseMove);
					document.removeEventListener('mouseup', handleGlobalMouseUp);
				};
			}
		}, [isDragging]);

		const tickCount = Math.floor((max - min) / step) + 1;
		const tickMarks =
			showTicks && tickCount <= 100
				? Array.from({ length: tickCount }, (_, i) => min + i * step)
				: [];

		const shouldShowTooltip =
			showTooltip && (isDragging || isHovering || isKeyboardFocused);

		return (
			<Sc.SliderWrapper
				className={classNames('slider-root', className, commonClassNames)}
				$hasTicks={showTicks && tickMarks.length > 0}
				$hasMarks={!!marks}
			>
				{shouldShowTooltip && (
					<Sc.Tooltip $leftPosition={tooltipPosition}>
						{marks?.[currentValue] || currentValue}
					</Sc.Tooltip>
				)}

				{showTicks && tickMarks.length > 0 && (
					<Sc.TickContainer>
						{tickMarks.map((tick) => (
							<Sc.Tick key={tick} $position={toPercent(tick)} />
						))}
					</Sc.TickContainer>
				)}

				{marks && (
					<Sc.MarksContainer $disabled={disabled}>
						{Object.entries(marks).map(([value, label]) => (
							<Sc.Mark key={value} $position={toPercent(Number(value))}>
								{label}
							</Sc.Mark>
						))}
					</Sc.MarksContainer>
				)}

				<Sc.Slider
					ref={setRefs}
					id={id}
					className="slider-input"
					sx={sx}
					// Screen readers hear the mark's label instead of the bare number.
					aria-valuetext={marks?.[currentValue]}
					{...rest}
					type="range"
					min={min}
					max={max}
					step={step}
					value={currentValue}
					onChange={handleChange}
					onMouseDown={handleMouseDown}
					onMouseMove={handleMouseMove}
					onMouseEnter={handleMouseEnter}
					onMouseLeave={handleMouseLeave}
					onFocus={handleFocus}
					onBlur={handleBlur}
					disabled={disabled}
				/>
			</Sc.SliderWrapper>
		);
	},
);

Slider.displayName = 'Slider';
