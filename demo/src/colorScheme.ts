// The colour-scheme picker on the Appearance tab of Settings. The demo stores
// the chosen name with the other settings and calls `setColorScheme` on start
// and whenever the user applies a change.
import {
	type ColorSchemeName,
	colorSchemeNames,
	getColorSchemeVariables,
	colorSchemes as librarySchemes,
} from 'retro-react';

const keysByLabel = new Map(
	Object.entries(colorSchemeNames).map(([key, label]) => [
		label,
		key as ColorSchemeName,
	]),
);

/** Names offered in the picker. The first one is the default. */
export const colorSchemes: readonly string[] = Object.values(colorSchemeNames);

let current = colorSchemes[0];

/** Name of the scheme that is applied now. */
export const currentColorScheme = (): string => current;

/**
 * Applies a scheme by name to the whole page. An unknown name, such as one
 * saved by an older version of the demo, falls back to the default.
 */
export const setColorScheme = (name: string): void => {
	const key = keysByLabel.get(name) ?? keysByLabel.get(colorSchemes[0]);
	if (!key) return;
	current = colorSchemeNames[key];
	const variables = getColorSchemeVariables(librarySchemes[key]);
	for (const [property, value] of Object.entries(variables)) {
		document.documentElement.style.setProperty(property, String(value));
	}
};
