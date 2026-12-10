/** @jsxImportSource theme-ui */
import { forwardRef, useEffect, useId, useRef, useState } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import { ComponentColors } from '../../utils/getColorScheme';
import { FOCUSABLE, useOverlayKeys } from '../portal/overlayStack';
import { Portal } from '../portal/Portal';
import * as Sc from './Modal.styled';

export interface ModalProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The library color or hex color of the title bar.
	 *
	 * @default 'primary'
	 */
	color?: ComponentColors | 'greyscale' | string;
	/**
	 * Whether the Modal is open or not.
	 *
	 * @default false
	 *
	 */
	open?: boolean;
	/**
	 * Renders an invisible layer behind the Modal that blocks clicks on the
	 * page and asks to close when clicked. The page is not dimmed.
	 *
	 * @default true
	 */
	backdrop?: boolean;
	/**
	 * The title of the modal (displayed in title bar).
	 *
	 * @default 'Dialog'
	 */
	title?: string;
	/**
	 * Called when the Modal asks to close: on Escape, on the title bar close
	 * button and on a backdrop click. The Modal does not close itself, so set
	 * `open` to `false` here.
	 *
	 * @default undefined
	 *
	 * @param event The click or key event that asked for the close.
	 */
	onClose?: (event: React.MouseEvent | KeyboardEvent | Event) => void;
	/**
	 * The element that receives focus when the Modal opens: a ref, or a CSS
	 * selector matched inside the Modal, for example `'[name="email"]'`.
	 * When it is not set or matches nothing, the first focusable element
	 * gets focus, which is the title bar close button.
	 *
	 * @default undefined
	 */
	initialFocus?: React.RefObject<HTMLElement | null> | string;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * Modals are used to display content in a layer above the app.
 * They are centered on the screen and can be triggered by a button.
 *
 * Focus moves into the Modal when it opens (to `initialFocus` when set, else
 * to the first focusable element), Tab stays inside it and focus
 * returns to the previously focused element when it closes. Pressing
 * `Escape` calls `onClose`.
 *
 * @example
 * <Modal open={open} onClose={handleClose} title="Dialog">
 * 		Content
 * </Modal>
 */
export const Modal = forwardRef<HTMLDivElement, ModalProps>(
	(
		{
			id,
			className,
			children,
			open = false,
			onClose,
			initialFocus,
			color = 'primary',
			backdrop = true,
			title = 'Dialog',
			sx,
			onKeyDownCapture,
			...rest
		},
		ref,
	) => {
		const generatedId = useId();
		const titleId = `${id ?? generatedId}-title`;
		const modalElement = useRef<HTMLDivElement | null>(null);
		const previouslyFocusedElement = useRef<Element | null>(null);
		const initialFocusRef = useRef(initialFocus);
		initialFocusRef.current = initialFocus;

		// Portal mounts its children one commit late, so focus handling keys off
		// the mounted node rather than `open`.
		const [mountedElement, setMountedElement] = useState<HTMLDivElement | null>(
			null,
		);

		const setRefs = (element: HTMLDivElement | null) => {
			modalElement.current = element;
			setMountedElement(element);
			if (typeof ref === 'function') {
				ref(element);
			} else if (ref) {
				ref.current = element;
			}
		};

		// Modals sit above drawers (z-index 1001 against 100).
		const { markKeyFromInside } = useOverlayKeys(
			open,
			modalElement,
			(event) => onClose?.(event),
			1,
		);

		useEffect(() => {
			if (!open || !mountedElement) return;

			previouslyFocusedElement.current = document.activeElement;

			// Read once, when the Modal opens.
			const initialFocus = initialFocusRef.current;
			const requested =
				typeof initialFocus === 'string'
					? mountedElement.querySelector<HTMLElement>(initialFocus)
					: initialFocus?.current;
			const focusable = mountedElement.querySelectorAll<HTMLElement>(FOCUSABLE);
			(requested ?? focusable[0] ?? mountedElement).focus();

			return () => {
				(previouslyFocusedElement.current as HTMLElement | null)?.focus?.();
			};
		}, [open, mountedElement]);

		if (!open) {
			return null;
		}

		return (
			<Portal>
				{backdrop && (
					<Sc.ModalBackdrop $open={open} onClick={(e) => onClose?.(e)} />
				)}
				<Sc.Modal
					$color={color}
					$open={open}
					ref={setRefs}
					id={id}
					tabIndex={-1}
					sx={sx}
					role="dialog"
					aria-modal="true"
					aria-labelledby={titleId}
					data-state={open ? 'open' : 'closed'}
					className={classNames('modal-root', className, commonClassNames)}
					{...rest}
					onKeyDownCapture={(event) => {
						onKeyDownCapture?.(event);
						markKeyFromInside(event);
					}}
				>
					<Sc.ModalTitleBar $color={color}>
						<Sc.ModalTitle id={titleId}>{title}</Sc.ModalTitle>
						<Sc.CloseButton
							type="button"
							className="modal-close-button"
							onClick={(e) => onClose?.(e)}
							aria-label="Close Modal"
						/>
					</Sc.ModalTitleBar>
					<Sc.ModalContent className="modal-content">
						{children}
					</Sc.ModalContent>
				</Sc.Modal>
			</Portal>
		);
	},
);

Modal.displayName = 'Modal';
