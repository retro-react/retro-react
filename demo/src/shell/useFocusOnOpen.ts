import { useEffect, useRef } from 'react';

/**
 * Returns a ref for the control that should have focus when a `Modal` opens.
 * `Modal` focuses its first focusable element, which is the close button in
 * its title bar, a moment after it mounts. This waits for that and then
 * moves focus to the control.
 */
export const useFocusOnOpen = <T extends HTMLElement>(open = true) => {
	const ref = useRef<T>(null);

	useEffect(() => {
		if (!open) return;
		const timer = setTimeout(() => ref.current?.focus(), 0);
		return () => clearTimeout(timer);
	}, [open]);

	return ref;
};
