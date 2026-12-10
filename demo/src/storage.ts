import { type Dispatch, type SetStateAction, useEffect, useState } from 'react';

// Bump the version when the shape of any stored value changes.
const PREFIX = 'retro-react-demo:v1:';

const read = <T>(key: string): T | undefined => {
	try {
		const raw = localStorage.getItem(PREFIX + key);
		return raw === null ? undefined : (JSON.parse(raw) as T);
	} catch {
		// Unreadable storage or a corrupt value: start from the defaults.
		return undefined;
	}
};

/** `useState` that keeps its value in localStorage under `key`. */
export const usePersistentState = <T>(
	key: string,
	initial: () => T,
): [T, Dispatch<SetStateAction<T>>] => {
	const [value, setValue] = useState<T>(() => read<T>(key) ?? initial());

	useEffect(() => {
		try {
			localStorage.setItem(PREFIX + key, JSON.stringify(value));
		} catch {
			// Storage is full or blocked. The desktop still works for this visit.
		}
	}, [key, value]);

	return [value, setValue];
};

/** Removes everything the demo has stored. Reload afterwards. */
export const clearStoredState = () => {
	Object.keys(localStorage)
		.filter((key) => key.startsWith(PREFIX))
		.forEach((key) => localStorage.removeItem(key));
};
