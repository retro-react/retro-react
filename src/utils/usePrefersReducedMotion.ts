import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

const subscribe = (onChange: () => void) => {
	if (typeof window === 'undefined' || !window.matchMedia) return () => {};
	const list = window.matchMedia(QUERY);
	list.addEventListener('change', onChange);
	return () => list.removeEventListener('change', onChange);
};

const getSnapshot = () =>
	typeof window !== 'undefined' && !!window.matchMedia
		? window.matchMedia(QUERY).matches
		: false;

// The server cannot know the preference, so it renders with motion and the
// client corrects it after hydration without a mismatch warning.
const getServerSnapshot = () => false;

/** Whether the user has asked the system to reduce motion. */
export function usePrefersReducedMotion(): boolean {
	return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
