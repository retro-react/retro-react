/** @jsxImportSource theme-ui */
import React, {
	Dispatch,
	forwardRef,
	useCallback,
	useEffect,
	useRef,
	useState,
} from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import { ComponentColors } from '../../utils/getColorScheme';
import { useOverlayKeys } from '../portal/overlayStack';
import { Portal } from '../portal/Portal';
import { Backdrop, DrawerContainer } from './Drawer.styled';

export type DrawerDirection = 'left' | 'right';
export type DrawerColors = ComponentColors | 'greyscale' | 'greyscale-dark';

export interface DrawerProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * Whether the drawer is visible or not.
	 */
	isOpen: boolean;
	/**
	 * A function to set the visibility of the drawer.
	 * Compatible with `useState` setters.
	 *
	 * Prefer `onOpenChange` for non-`useState` integrations
	 * (Zustand, Redux, controlled parents). If both are provided, both run.
	 */
	setIsOpen?: Dispatch<React.SetStateAction<boolean>>;
	/**
	 * Callback fired when the drawer's open state should change.
	 * Receives the next open value.
	 */
	onOpenChange?: (open: boolean) => void;
	/**
	 * The direction from which the drawer will appear.
	 *
	 * @default 'right'
	 */
	direction?: DrawerDirection;
	/**
	 * Background colour of the panel. Without it the Drawer is a grey
	 * `#c0c0c0` panel with black text.
	 *
	 * @default undefined
	 */
	color?: DrawerColors;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * A panel that slides in from the left or right edge of the screen.
 * `isOpen` controls whether it is visible, and the Drawer calls `setIsOpen` to close itself.
 * `direction` sets the side it slides in from.
 *
 * Pressing `Escape` closes the Drawer.
 *
 * @example
 * const [isOpen, setIsOpen] = useState(false);
 *
 * <Drawer isOpen={isOpen} setIsOpen={setIsOpen} direction="right">
 *     Drawer Content
 * </Drawer>
 * <button onClick={() => setIsOpen(true)}>Open Drawer</button>
 */
export const Drawer = forwardRef<HTMLDivElement, DrawerProps>(
	(
		{
			isOpen,
			setIsOpen,
			onOpenChange,
			direction = 'right',
			color,
			className,
			sx,
			children,
			onMouseDownCapture,
			onKeyDownCapture,
			...rest
		},
		ref,
	) => {
		const drawerElement = useRef<HTMLDivElement | null>(null);
		// Set by presses that reach the drawer through React. That includes
		// children rendered in a portal, such as a context menu or popover,
		// which the DOM `contains` check below cannot see.
		const pressedInside = useRef(false);
		const previouslyFocusedElement = useRef<Element | null>(null);

		const requestClose = useCallback(() => {
			setIsOpen?.(false);
			onOpenChange?.(false);
		}, [setIsOpen, onOpenChange]);

		const { isTopOverlay, markKeyFromInside } = useOverlayKeys(
			isOpen,
			drawerElement,
			requestClose,
		);

		useEffect(() => {
			if (!isOpen) return;

			// Runs before React sees the press, so a flag left over from a press
			// whose bubbling was stopped cannot hide the next one.
			const resetPressedInside = () => {
				pressedInside.current = false;
			};

			const handleClickOutside = (event: MouseEvent) => {
				if (
					!pressedInside.current &&
					isTopOverlay() &&
					drawerElement.current &&
					!drawerElement.current.contains(event.target as Node)
				) {
					requestClose();
				}
			};

			document.addEventListener('mousedown', resetPressedInside, true);
			document.addEventListener('mousedown', handleClickOutside);
			return () => {
				document.removeEventListener('mousedown', resetPressedInside, true);
				document.removeEventListener('mousedown', handleClickOutside);
			};
		}, [isOpen, requestClose, isTopOverlay]);

		// Portal mounts its children one commit late, so focus handling keys off
		// the mounted node as well as `isOpen`.
		const [mountedElement, setMountedElement] = useState<HTMLDivElement | null>(
			null,
		);

		useEffect(() => {
			if (!isOpen || !mountedElement) return;
			previouslyFocusedElement.current = document.activeElement;
			mountedElement.focus();
			return () => {
				(previouslyFocusedElement.current as HTMLElement | null)?.focus?.();
			};
		}, [isOpen, mountedElement]);

		const setRefs = (element: HTMLDivElement | null) => {
			// Set on the node because React 18 and 19 disagree on the `inert` prop.
			element?.toggleAttribute('inert', !isOpen);
			if (ref) {
				if (typeof ref === 'function') {
					ref(element);
				} else {
					ref.current = element;
				}
			}
			drawerElement.current = element;
			setMountedElement(element);
		};

		const drawer = (
			<>
				{isOpen && <Backdrop />}
				<DrawerContainer
					ref={setRefs}
					$isOpen={isOpen}
					$direction={direction}
					$color={color}
					sx={sx}
					role="dialog"
					aria-modal="true"
					aria-hidden={!isOpen || undefined}
					tabIndex={-1}
					data-state={isOpen ? 'open' : 'closed'}
					className={classNames('drawer-root', className, commonClassNames)}
					{...rest}
					onMouseDownCapture={(event) => {
						onMouseDownCapture?.(event);
						pressedInside.current = true;
					}}
					onKeyDownCapture={(event) => {
						onKeyDownCapture?.(event);
						markKeyFromInside(event);
					}}
				>
					{children}
				</DrawerContainer>
			</>
		);

		return <Portal>{drawer}</Portal>;
	},
);

Drawer.displayName = 'Drawer';
