/** @jsxImportSource theme-ui */
import {
	Children,
	cloneElement,
	ForwardedRef,
	forwardRef,
	isValidElement,
	ReactElement,
	useRef,
	version,
} from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import { Button, ButtonSize } from '../button/Button';
import * as Sc from './ButtonGroup.styled';

function mergeRefs<T>(
	...refs: (React.Ref<T> | undefined)[]
): React.RefCallback<T> {
	return (value: T | null) => {
		refs.forEach((ref) => {
			if (typeof ref === 'function') {
				ref(value);
			} else if (ref && typeof ref === 'object') {
				(ref as React.MutableRefObject<T | null>).current = value;
			}
		});
	};
}

// React 19 moved `ref` into props and warns on `element.ref`; React 18 warns
// on `props.ref`.
const getElementRef = (element: ReactElement<any>) =>
	parseInt(version, 10) >= 19
		? (element.props.ref as React.Ref<HTMLButtonElement> | undefined)
		: (element as ReactElement & { ref?: React.Ref<HTMLButtonElement> }).ref;

export interface ButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The children of the ButtonGroup, ideally Button components.
	 */
	children?: React.ReactNode;
	/**
	 * The size of the Buttons in the ButtonGroup. It replaces the `size` of
	 * each Button child.
	 *
	 * @default 'medium'
	 */
	size?: ButtonSize;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * ButtonGroup is a component used to group related buttons.
 * It's recommended to pass Button components as children.
 * Arrow Left and Arrow Right move focus between the enabled buttons.
 *
 * @example
 * <ButtonGroup>
 * 	<Button variant="success">Submit</Button>
 * 	<Button variant="primary">Cancel</Button>
 * </ButtonGroup>
 */
export const ButtonGroup = forwardRef<HTMLDivElement, ButtonGroupProps>(
	(
		{ id, className, children, size = 'medium', onKeyDown, sx, ...rest },
		ref: ForwardedRef<HTMLDivElement>,
	) => {
		const buttonsRef = useRef<(HTMLButtonElement | null)[]>([]);

		const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
			onKeyDown?.(e);
			if (e.defaultPrevented) return;
			if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;

			// Slots for non-Button children and unmounted buttons are empty.
			const buttons = buttonsRef.current.filter(
				(button): button is HTMLButtonElement =>
					!!button && (!button.disabled || button === e.target),
			);
			const currentIndex = buttons.findIndex((button) => button === e.target);
			if (currentIndex === -1) return;

			const step = e.key === 'ArrowRight' ? 1 : -1;
			buttons[(currentIndex + step + buttons.length) % buttons.length].focus();
		};

		return (
			<Sc.GroupContainer
				ref={ref}
				id={id}
				onKeyDown={handleKeyDown}
				role="group"
				className={classNames('button-group-root', className, commonClassNames)}
				sx={sx}
				{...rest}
			>
				{Children.map(children, (child, index) => {
					// If not React Element or not our Button component, return as is
					if (!isValidElement(child) || child.type !== Button) {
						return child;
					}

					// Clone Button component
					return cloneElement(child as ReactElement<any>, {
						isButtonGroup: true,
						size,
						ref: mergeRefs<HTMLButtonElement>(
							getElementRef(child),
							(el: HTMLButtonElement | null) => {
								buttonsRef.current[index] = el;
							},
						),
					});
				})}
			</Sc.GroupContainer>
		);
	},
);

ButtonGroup.displayName = 'ButtonGroup';
