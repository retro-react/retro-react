import { createContext, useContext } from 'react';
import type { ColorScheme } from '../../themes/colorSchemes';

/**
 * The colour scheme of the nearest `ColorSchemeProvider`, with the entries
 * it leaves out filled in from the providers around it. Portals read it so an overlay rendered
 * into `document.body` keeps the scheme of the tree that opened it.
 */
export const ColorSchemeContext = createContext<ColorScheme | undefined>(
	undefined,
);

/**
 * Returns the colour scheme set by the nearest `ColorSchemeProvider`, or
 * `undefined` when there is none. Use it for drawing that CSS cannot reach,
 * such as a canvas.
 *
 * @example
 * const scheme = useColorScheme() ?? colorSchemes.windowsStandard;
 * context.fillStyle = scheme.buttonFace;
 */
export const useColorScheme = (): ColorScheme | undefined =>
	useContext(ColorSchemeContext);
