/** @jsxImportSource theme-ui */
import {
	Children,
	cloneElement,
	forwardRef,
	isValidElement,
	useId,
	useState,
} from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './Radio.styled';

export interface RadioGroupProps extends Omit<
	React.HTMLAttributes<HTMLFieldSetElement>,
	'onChange'
> {
	/**
	 * Value set by default. Must match the value of one of the Radio children.
	 * Used when the RadioGroup is uncontrolled.
	 *
	 * @default undefined
	 */
	defaultValue?: string;
	/**
	 * The selected value. When provided, the RadioGroup is controlled.
	 *
	 * @default undefined
	 */
	value?: string;
	/**
	 * The shared `name` for the radio inputs. Injected into each child Radio.
	 *
	 * @default undefined
	 */
	name?: string;
	/**
	 * Controls whether the RadioGroup is disabled.
	 *
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Callback fired when the value changes.
	 *
	 * @param {string} newValue The new value of the radio group.
	 *
	 * @default undefined
	 */
	onChange?: (newValue: string) => void;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

export interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
	/**
	 * Label for the radio button.
	 *
	 * @default ''
	 */
	label?: React.ReactNode;
	/**
	 * If true, the Radio is checked. Inside a `RadioGroup` the group sets it.
	 *
	 * @default undefined
	 */
	checked?: boolean;
	/**
	 * Theme-ui styling properties, applied to the native input.
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * Groups `Radio` buttons so that only one can be selected at a time.
 *
 * @example
 * <RadioGroup defaultValue="playstation" onChange={setValue}>
 * 	<Radio label="Super Nintendo" name="console" value="snes" />
 * 	<Radio label="Sega Genesis" name="console" value="genesis" />
 * 	<Radio label="Sony PlayStation" name="console" value="playstation" />
 * </RadioGroup>
 */
export const RadioGroup = forwardRef<HTMLFieldSetElement, RadioGroupProps>(
	(
		{
			id,
			className,
			children,
			defaultValue,
			value,
			name,
			disabled = false,
			sx,
			onChange,
			...rest
		},
		ref,
	) => {
		const isControlled = value !== undefined;
		const [internalValue, setInternalValue] = useState(defaultValue);
		const selectedValue = isControlled ? value : internalValue;

		const handleChange = (newValue: string) => {
			if (!isControlled) {
				setInternalValue(newValue);
			}
			if (onChange) {
				onChange(newValue);
			}
		};

		const clonedChildren = Children.map(children, (child) => {
			if (isValidElement(child) && child.type === Radio) {
				const childProps = child.props as RadioProps;
				const childOnChange = childProps.onChange;
				return cloneElement(child as React.ReactElement<RadioProps>, {
					// Values are compared as strings, the way `onChange` reports them.
					checked:
						childProps.value !== undefined &&
						selectedValue !== undefined &&
						String(childProps.value) === selectedValue,
					name: childProps.name ?? name,
					onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
						childOnChange?.(event);
						if (event.defaultPrevented) return;
						handleChange(String(childProps.value));
					},
					disabled: disabled || childProps.disabled,
				});
			}
			return child;
		});

		return (
			<Sc.RadioGroup
				id={id}
				className={classNames('radio-group-root', className, commonClassNames)}
				role="radiogroup"
				disabled={disabled}
				{...rest}
				sx={sx}
				ref={ref}
			>
				{clonedChildren}
			</Sc.RadioGroup>
		);
	},
);

RadioGroup.displayName = 'RadioGroup';

/**
 * A Windows 95 style radio button with a dotted focus rectangle.
 * Use it inside a `RadioGroup`.
 * @see See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/radio) for more details about the HTML input element of type radio.
 */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(
	({ label = '', checked, name, id, ...rest }, ref) => {
		const generatedId = useId();
		const radioId = id ?? generatedId;

		return (
			<Sc.RadioWrapper className={classNames('radio-root', commonClassNames)}>
				<Sc.Radio
					id={radioId}
					name={name}
					type="radio"
					checked={checked}
					ref={ref}
					{...rest}
				/>
				{label && <Sc.RadioLabel htmlFor={radioId}>{label}</Sc.RadioLabel>}
			</Sc.RadioWrapper>
		);
	},
);

Radio.displayName = 'Radio';
