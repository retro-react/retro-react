import { RefObject, useCallback, useEffect, useRef } from 'react';

export const FOCUSABLE =
	'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

type KeyHandler = (event: KeyboardEvent) => void;

interface Entry {
	handler: RefObject<KeyHandler>;
	layer: number;
}

// Open modal overlays, oldest first. Only the top one receives keys: the
// highest `layer` (which mirrors the overlay's z-index), then the newest.
const stack: Entry[] = [];

const top = () =>
	stack.reduce<Entry | undefined>(
		(best, entry) => (!best || entry.layer >= best.layer ? entry : best),
		undefined,
	);

const dispatchToTop: KeyHandler = (event) => {
	top()?.handler.current?.(event);
};

/**
 * Escape handling and Tab focus trap for a modal overlay. When several
 * overlays are open, only the most recently opened one reacts.
 *
 * @returns `isTopOverlay`, telling whether this overlay is currently the top
 * one, and `markKeyFromInside`, which the overlay calls from its
 * `onKeyDownCapture` so that Tab keeps working in its portalled children.
 */
export const useOverlayKeys = (
	open: boolean,
	elementRef: RefObject<HTMLElement | null>,
	onEscape: (event: KeyboardEvent) => void,
	layer = 0,
) => {
	const handler = useRef<KeyHandler>(() => undefined);
	// The last key press that reached the overlay through React. That includes
	// children rendered in a portal, such as a popover or a context menu, which
	// the DOM `contains` check below cannot see.
	const keyFromInside = useRef<Event | null>(null);

	handler.current = (event) => {
		if (event.key === 'Escape') {
			onEscape(event);
			return;
		}

		const element = elementRef.current;
		if (event.key !== 'Tab' || !element) return;

		const focusable = Array.from(
			element.querySelectorAll<HTMLElement>(FOCUSABLE),
		);
		const first = focusable[0] ?? element;
		const last = focusable[focusable.length - 1] ?? element;
		const active = document.activeElement;

		if (!element.contains(active)) {
			// Focus is in a portal that belongs to this overlay: Tab moves on
			// inside it.
			if (keyFromInside.current === event) return;
			event.preventDefault();
			first.focus();
		} else if (event.shiftKey) {
			if (active === first || active === element) {
				event.preventDefault();
				last.focus();
			}
		} else if (active === last) {
			event.preventDefault();
			first.focus();
		}
	};

	useEffect(() => {
		if (!open) return;

		const entry = { handler, layer };
		stack.push(entry);
		if (stack.length === 1) {
			window.addEventListener('keydown', dispatchToTop);
		}

		return () => {
			stack.splice(stack.indexOf(entry), 1);
			if (stack.length === 0) {
				window.removeEventListener('keydown', dispatchToTop);
			}
		};
	}, [open, layer]);

	const isTopOverlay = useCallback(() => top()?.handler === handler, []);
	const markKeyFromInside = useCallback((event: React.KeyboardEvent) => {
		keyFromInside.current = event.nativeEvent;
	}, []);

	return { isTopOverlay, markKeyFromInside };
};
