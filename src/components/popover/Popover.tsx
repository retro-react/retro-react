/** @jsxImportSource theme-ui */
import {
	Children,
	cloneElement,
	forwardRef,
	isValidElement,
	useCallback,
	useEffect,
	useId,
	useRef,
	useState,
	version,
} from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import { Button, ButtonProps } from '../button';
import { Portal } from '../portal/Portal';
import * as Sc from './Popover.styled';

const GAP = 10;

// React 19 moved `ref` into props and warns when `element.ref` is read.
const getElementRef = (element: React.ReactElement<any>) =>
	(parseInt(version, 10) >= 19
		? element.props.ref
		: (element as unknown as { ref?: React.Ref<unknown> }).ref) as
		React.Ref<any> | undefined;

const assignRef = <T,>(ref: React.Ref<T> | undefined, value: T | null) => {
	if (typeof ref === 'function') {
		ref(value);
	} else if (ref) {
		(ref as React.MutableRefObject<T | null>).current = value;
	}
};

export type PopoverPosition = 'top' | 'right' | 'bottom' | 'left';

export interface PopoverProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The content and trigger of the popover. Use `PopoverButton` and `PopoverContent` to render the trigger and content.
	 */
	children: React.ReactElement | React.ReactElement[];
	/**
	 * Position of the popover relative to the trigger.
	 *
	 * @default 'bottom'
	 */
	position?: PopoverPosition;
	/**
	 * Close the popover when clicking outside of it.
	 *
	 * @default true
	 */
	closeOnClickOutside?: boolean;
	/**
	 * Controls the open state of the popover. When provided, the popover is controlled.
	 *
	 * @default undefined
	 */
	isOpen?: boolean;
	/**
	 * Whether the popover starts open when uncontrolled.
	 *
	 * @default false
	 */
	defaultOpen?: boolean;
	/**
	 * Callback fired when the open state should change.
	 *
	 * @default undefined
	 */
	onOpenChange?: (open: boolean) => void;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

export interface PopoverButtonProps extends ButtonProps {
	/**
	 * Set by `Popover`. Marks the button as pressed while the popover is open.
	 *
	 * @default undefined
	 */
	isOpen?: boolean;
}

/**
 * A button that opens a popover.
 */
export const PopoverButton = forwardRef<HTMLButtonElement, PopoverButtonProps>(
	({ sx, children, className, id, isOpen, ...rest }, ref) => {
		return (
			<Button
				ref={ref}
				id={id}
				sx={sx}
				className={classNames(
					'popover-button-root',
					isOpen ? 'retro-active' : '',
					className,
				)}
				{...rest}
			>
				{children}
			</Button>
		);
	},
);

PopoverButton.displayName = 'PopoverButton';

export interface PopoverContentProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
	/**
	 * Set by `Popover`: the viewport offsets of the content in pixels.
	 *
	 * @default undefined
	 */
	position?: { top: number; left: number };
}

/**
 * The content of a popover.
 */
export const PopoverContent = forwardRef<HTMLDivElement, PopoverContentProps>(
	({ id, className, children, position, sx, ...rest }, ref) => {
		return (
			<Sc.PopoverContent
				ref={ref}
				id={id}
				sx={sx}
				$top={position?.top}
				$left={position?.left}
				className={classNames(
					'popover-content-root',
					className,
					commonClassNames,
				)}
				{...rest}
			>
				{children}
			</Sc.PopoverContent>
		);
	},
);

PopoverContent.displayName = 'PopoverContent';

/**
 * A popover. The content is rendered in a Portal. Use `sx` to style the popover container.
 *
 * It closes on Escape and, unless `closeOnClickOutside` is off, on a click
 * outside. Escape is not passed on, so a Modal or Window around the popover
 * stays open.
 *
 * @example
 * <Popover>
 * 	<PopoverButton>Open Popover</PopoverButton>
 * 	<PopoverContent>
 * 		<Text>This is the content of the popover.</Text>
 * 	</PopoverContent>
 * </Popover>
 */
export const Popover = forwardRef<HTMLDivElement, PopoverProps>(
	(
		{
			children,
			position = 'bottom',
			closeOnClickOutside = true,
			isOpen: controlledIsOpen,
			defaultOpen = false,
			onOpenChange,
			className,
			sx,
			...rest
		},
		ref,
	) => {
		const isControlled = controlledIsOpen !== undefined;
		const [internalIsOpen, setInternalIsOpen] = useState(defaultOpen);
		const isOpen = isControlled ? controlledIsOpen : internalIsOpen;
		// Unknown until the portalled content has mounted and been measured.
		const [popoverPosition, setPopoverPosition] = useState<{
			top: number;
			left: number;
		} | null>(null);
		const [contentElement, setContentElement] = useState<HTMLDivElement | null>(
			null,
		);
		const buttonRef = useRef<HTMLButtonElement | null>(null);
		const popoverRef = useRef<HTMLDivElement | null>(null);
		const buttonRefProp = useRef<React.Ref<HTMLButtonElement>>(undefined);
		const contentRefProp = useRef<React.Ref<HTMLDivElement>>(undefined);
		const generatedId = useId();

		const setButtonRef = useCallback((element: HTMLButtonElement | null) => {
			buttonRef.current = element;
			assignRef(buttonRefProp.current, element);
		}, []);

		const setContentRef = useCallback((element: HTMLDivElement | null) => {
			popoverRef.current = element;
			setContentElement(element);
			assignRef(contentRefProp.current, element);
		}, []);

		const setOpen = useCallback(
			(open: boolean) => {
				if (!isControlled) {
					setInternalIsOpen(open);
				}
				onOpenChange?.(open);
			},
			[isControlled, onOpenChange],
		);

		const computePosition = useCallback(() => {
			const trigger = buttonRef.current?.getBoundingClientRect();
			const content = popoverRef.current?.getBoundingClientRect();
			if (!trigger || !content) return;

			const centeredTop = trigger.top + trigger.height / 2 - content.height / 2;
			const centeredLeft = trigger.left + trigger.width / 2 - content.width / 2;

			switch (position) {
				case 'top':
					setPopoverPosition({
						top: trigger.top - content.height - GAP,
						left: centeredLeft,
					});
					break;
				case 'bottom':
					setPopoverPosition({ top: trigger.bottom + GAP, left: centeredLeft });
					break;
				case 'right':
					setPopoverPosition({ top: centeredTop, left: trigger.right + GAP });
					break;
				case 'left':
					setPopoverPosition({
						top: centeredTop,
						left: trigger.left - content.width - GAP,
					});
					break;
			}
		}, [position]);

		useEffect(() => {
			if (!isOpen || !contentElement) return;

			computePosition();

			window.addEventListener('scroll', computePosition, true);
			window.addEventListener('resize', computePosition);

			return () => {
				window.removeEventListener('scroll', computePosition, true);
				window.removeEventListener('resize', computePosition);
				setPopoverPosition(null);
			};
		}, [isOpen, contentElement, computePosition]);

		useEffect(() => {
			if (!isOpen) return;

			const handleClickOutside = (event: MouseEvent) => {
				if (
					popoverRef.current &&
					!popoverRef.current.contains(event.target as Node) &&
					buttonRef.current &&
					!buttonRef.current.contains(event.target as Node)
				) {
					setOpen(false);
				}
			};

			const handleKeyDown = (event: KeyboardEvent) => {
				if (event.key !== 'Escape') return;
				// Keys pressed inside the content go through its React handler
				// below, so a field in there can use Escape itself.
				if (popoverRef.current?.contains(event.target as Node)) return;
				// Keeps an enclosing Modal, Drawer or Window from closing on the
				// same key press.
				event.stopPropagation();
				// The content is about to unmount and would take focus with it.
				if (popoverRef.current?.contains(document.activeElement)) {
					buttonRef.current?.focus();
				}
				setOpen(false);
			};

			if (closeOnClickOutside) {
				document.addEventListener('mousedown', handleClickOutside);
			}
			// Capture, so this runs before the overlays around the popover.
			document.addEventListener('keydown', handleKeyDown, true);

			return () => {
				document.removeEventListener('mousedown', handleClickOutside);
				document.removeEventListener('keydown', handleKeyDown, true);
			};
		}, [isOpen, closeOnClickOutside, setOpen]);

		const contentChild = Children.toArray(children).find(
			(child): child is React.ReactElement<PopoverContentProps> =>
				isValidElement(child) && child.type === PopoverContent,
		);
		const contentId = contentChild?.props.id ?? generatedId;

		const childrenWithProps = Children.map(children, (child) => {
			if (!child) return null;
			if (child.type === PopoverButton) {
				const buttonProps = child.props as PopoverButtonProps;
				buttonRefProp.current = getElementRef(child);
				return cloneElement(child as React.ReactElement<any>, {
					onClick: (event: React.MouseEvent<HTMLButtonElement>) => {
						buttonProps.onClick?.(event);
						if (event.defaultPrevented) return;
						setOpen(!isOpen);
					},
					ref: setButtonRef,
					isOpen,
					'aria-haspopup': true,
					'aria-expanded': isOpen,
					'aria-controls': contentId,
					'data-state': isOpen ? 'open' : 'closed',
				});
			}
			if (child.type === PopoverContent) {
				if (!isOpen) return null;
				const contentProps = child.props as PopoverContentProps;
				contentRefProp.current = getElementRef(child);
				return (
					<Portal>
						{cloneElement(child as React.ReactElement<any>, {
							ref: setContentRef,
							id: contentId,
							position: popoverPosition ?? undefined,
							'data-state': 'open',
							onKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => {
								contentProps.onKeyDown?.(event);
								if (event.key !== 'Escape' || event.defaultPrevented) return;
								// Keeps an enclosing Modal, Drawer or Window open.
								event.stopPropagation();
								buttonRef.current?.focus();
								setOpen(false);
							},
							// The offsets are final, so drop the styled centring transform.
							style: {
								position: 'fixed',
								transform: 'none',
								visibility: popoverPosition ? undefined : 'hidden',
								...contentProps.style,
							},
						})}
					</Portal>
				);
			}

			return child;
		});

		return (
			<div
				{...rest}
				ref={ref}
				className={classNames('popover-root', className, commonClassNames)}
				sx={{
					position: 'relative',
					...sx,
				}}
			>
				{childrenWithProps}
			</div>
		);
	},
);

Popover.displayName = 'Popover';
