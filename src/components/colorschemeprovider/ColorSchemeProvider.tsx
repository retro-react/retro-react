/** @jsxImportSource theme-ui */
import { forwardRef, useContext, useMemo } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import {
	type ColorScheme,
	colorSchemes,
	getColorSchemeVariables,
} from '../../themes/colorSchemes';
import { classNames } from '../../utils/classNames';
import { ColorSchemeContext } from './ColorSchemeContext';

export interface ColorSchemeProviderProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The colour scheme for everything inside the provider. Pass one of
	 * `colorSchemes` or an object of your own. A scheme may leave entries out;
	 * those keep the value of the scheme around the provider, or Windows
	 * Standard when there is none.
	 */
	scheme: Partial<ColorScheme>;
	/**
	 * Theme-UI sx prop for additional styling.
	 */
	sx?: ThemeUICSSObject;
}

/**
 * Applies a Windows colour scheme to the components inside it. The provider
 * renders a `div` with `display: contents`, so it adds no box to the layout,
 * and sets the scheme as CSS custom properties on it. Overlays that render
 * into `document.body` (Modal, MessageBox, Popover, Tooltip, ContextMenu)
 * get the same scheme. Providers can be nested, and two providers side by
 * side can show different schemes.
 *
 * The library needs no provider: without one, everything is drawn in Windows
 * Standard.
 *
 * @example
 * <ColorSchemeProvider scheme={colorSchemes.brick}>
 *   <Window title="Brick">A window in the Brick scheme.</Window>
 * </ColorSchemeProvider>
 */
export const ColorSchemeProvider = forwardRef<
	HTMLDivElement,
	ColorSchemeProviderProps
>(({ scheme, className, style, children, sx, ...rest }, ref) => {
	const parent = useContext(ColorSchemeContext);
	// Entries a scheme leaves out come from the scheme around the provider,
	// or from Windows Standard. The glyph images are drawn from the result.
	const merged = useMemo<ColorScheme>(
		() => ({ ...colorSchemes.windowsStandard, ...parent, ...scheme }),
		[parent, scheme],
	);
	const variables = useMemo(() => getColorSchemeVariables(merged), [merged]);

	return (
		<ColorSchemeContext.Provider value={merged}>
			<div
				{...rest}
				ref={ref}
				className={classNames(
					'colorschemeprovider-root',
					className,
					commonClassNames,
				)}
				style={{ display: 'contents', ...variables, ...style }}
				sx={sx}
			>
				{children}
			</div>
		</ColorSchemeContext.Provider>
	);
});

ColorSchemeProvider.displayName = 'ColorSchemeProvider';
