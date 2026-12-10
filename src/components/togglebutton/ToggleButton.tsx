/** @jsxImportSource theme-ui */
import {
	Children,
	cloneElement,
	forwardRef,
	isValidElement,
	ReactElement,
	useState,
} from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { DITHER } from '../../constants/patterns';
import { SYS } from '../../constants/system';
import { classNames } from '../../utils/classNames';
import { Button, ButtonProps, ButtonSize } from '../button/Button';

export interface ToggleButtonProps extends ButtonProps {
	/**
	 * Identifies the button inside a `ToggleButtonGroup`. A button without a
	 * string value is not managed by the group.
	 *
	 * @default undefined
	 */
	value?: string;
	/**
	 * Draws the button pressed in and sets `aria-pressed`. Inside a
	 * `ToggleButtonGroup` the group sets it.
	 *
	 * @default false
	 */
	selected?: boolean;
}

/**
 * A button that stays pressed in while `selected`. Use it inside a
 * `ToggleButtonGroup`, or on its own with `selected` and `onClick`.
 *
 * @example
 * <ToggleButton selected={bold} onClick={() => setBold(!bold)}>B</ToggleButton>
 */

const PAD_Y: Record<ButtonSize, number> = { small: 2, medium: 3, large: 5 };
const PAD_X = 8;

const RAISED_EDGE = {
	borderColor: `${SYS.buttonHighlight} ${SYS.buttonDkShadow} ${SYS.buttonDkShadow} ${SYS.buttonHighlight}`,
	boxShadow: `inset 1px 1px 0 ${SYS.buttonLight}, inset -1px -1px 0 ${SYS.buttonShadow}`,
};
const PRESSED_EDGE = {
	borderColor: `${SYS.buttonDkShadow} ${SYS.buttonHighlight} ${SYS.buttonHighlight} ${SYS.buttonDkShadow}`,
	boxShadow: `inset 1px 1px 0 ${SYS.buttonShadow}, inset -1px -1px 0 ${SYS.buttonLight}`,
};

export const ToggleButton = forwardRef<HTMLButtonElement, ToggleButtonProps>(
	({ selected = false, ...buttonProps }, ref) => {
		const padY = PAD_Y[buttonProps.size ?? 'medium'];
		const restPadding = `${padY}px ${PAD_X}px`;
		const pressedPadding = `${padY + 1}px ${PAD_X - 1}px ${padY - 1}px ${PAD_X + 1}px`;

		return (
			<Button
				aria-pressed={selected}
				{...buttonProps}
				sx={{
					minWidth: '23px',
					padding: selected ? pressedPadding : restPadding,
					border: '1px solid',
					...(selected ? PRESSED_EDGE : RAISED_EDGE),
					backgroundColor: SYS.buttonFace,
					backgroundImage: selected ? DITHER : 'none',
					color: SYS.buttonText,
					filter: 'none',
					'&:active:not(:disabled)': {
						...PRESSED_EDGE,
						padding: pressedPadding,
					},
					...buttonProps.sx,
				}}
				ref={ref}
			/>
		);
	},
);

ToggleButton.displayName = 'ToggleButton';

export interface ToggleButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The children of this component, typically `ToggleButton` components.
	 */
	children?: React.ReactNode;

	/**
	 * The size of the buttons. It will be passed to the `ToggleButton` children.
	 *
	 * @default 'medium'
	 */
	size?: ButtonSize;

	/**
	 * An array of values of the selected buttons in this group.
	 * It can be used to control the selection (controlled component).
	 * Without it the group keeps its own selection, which starts empty.
	 *
	 * @default undefined
	 */
	value?: string[];

	/**
	 * A callback function that is called when the selected value changes.
	 * The new selection (array of values of the selected buttons) is passed as argument.
	 *
	 * @default undefined
	 */
	onValueChange?: (value: string[]) => void;

	/**
	 * If true, multiple buttons can be selected.
	 * If false (default), only one button can be selected, and clicking the
	 * selected button leaves it selected.
	 *
	 * @default false
	 */
	multiple?: boolean;

	/**
	 * Additional style that should be applied to the group.
	 * It's a style object defined by Theme UI.
	 */
	sx?: ThemeUICSSObject;
}

/**
 * A group of toggle buttons. It can be used to select one or multiple values.
 * Pass `value` to control it, or leave it out and listen to `onValueChange`.
 * `ToggleButton` renders a `Button`, so it accepts the `Button` props.
 *
 * @example
 * ```tsx
 *
 * <ToggleButtonGroup
 * 	value={selectedValues}
 * 	onValueChange={(value) => setSelectedValues(value)}
 * 	multiple
 * >
 * 	<ToggleButton value="first">A</ToggleButton>
 * 	<ToggleButton value="second">B</ToggleButton>
 * </ToggleButtonGroup>
 * ```
 */
export const ToggleButtonGroup = forwardRef<
	HTMLDivElement,
	ToggleButtonGroupProps
>(
	(
		{
			id,
			className,
			children,
			size = 'medium',
			value,
			onValueChange,
			multiple = false,
			sx,
			...rest
		},
		ref,
	) => {
		const isControlled = value !== undefined;
		const [internalValues, setInternalValues] = useState<string[]>([]);
		const selectedValues = value ?? internalValues;

		const handleButtonClick = (val: string) => {
			let newSelectedValues;
			if (multiple) {
				newSelectedValues = selectedValues.includes(val)
					? selectedValues.filter((v) => v !== val)
					: [...selectedValues, val];
			} else {
				newSelectedValues = [val];
			}
			if (!isControlled) {
				setInternalValues(newSelectedValues);
			}
			onValueChange?.(newSelectedValues);
		};

		return (
			<div
				ref={ref}
				id={id}
				role="group"
				className={classNames(
					'toggle-button-group-root',
					className,
					commonClassNames,
				)}
				sx={sx}
				{...rest}
			>
				{Children.map(children, (child) => {
					if (
						!isValidElement<ToggleButtonProps>(child) ||
						child.type !== ToggleButton
					) {
						return child;
					}

					const val = child.props.value;
					if (typeof val !== 'string') {
						return child;
					}
					const selected = selectedValues.includes(val);

					const childOnClick = (child.props as ToggleButtonProps).onClick;

					return cloneElement(child as ReactElement<any>, {
						size,
						selected,
						onClick: (event: React.MouseEvent<HTMLButtonElement>) => {
							childOnClick?.(event);
							if (event.defaultPrevented) return;
							handleButtonClick(val);
						},
					});
				})}
			</div>
		);
	},
);

ToggleButtonGroup.displayName = 'ToggleButtonGroup';
