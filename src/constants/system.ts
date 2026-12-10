import {
	type ColorScheme,
	colorSchemes,
	colorSchemeVariables,
} from '../themes/colorSchemes';

const fallback = colorSchemes.windowsStandard;

/**
 * The Windows system colours as CSS values. Each one reads the custom
 * property a colour scheme sets and falls back to Windows Standard, so the
 * components look the same with no scheme applied.
 */
export const SYS = Object.fromEntries(
	(Object.keys(colorSchemeVariables) as (keyof ColorScheme)[]).map((key) => [
		key,
		`var(${colorSchemeVariables[key]}, ${fallback[key]})`,
	]),
) as Record<keyof ColorScheme, string>;

/** Offset copy that embosses disabled text. */
export const GRAY_TEXT_SHADOW = `var(--retro-gray-text-shadow, ${SYS.buttonHighlight})`;

/** Colour of desktop icon labels: white unless the desktop is light. */
export const DESKTOP_TEXT = 'var(--retro-desktop-text, #ffffff)';

/** The Windows Standard value of each system colour, for code that needs a real colour. */
export const SYS_FALLBACK: ColorScheme = fallback;
