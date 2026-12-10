// Extension point for the colour-scheme picker on the Appearance tab of
// Settings. The demo lists `colorSchemes` in that picker, stores the chosen
// name with the other settings, and calls `setColorScheme` on start and
// whenever the user applies a change.
//
// Until the library's colour schemes are wired in here there is one scheme,
// and applying it only records the name.

/** Names offered in the picker. The first one is the default. */
export const colorSchemes: readonly string[] = ['Standard'];

let current = colorSchemes[0];

/** Name of the scheme that is applied now. */
export const currentColorScheme = (): string => current;

/** Applies a scheme by name. Switch the library's colours here. */
export const setColorScheme = (name: string): void => {
	current = name;
};
