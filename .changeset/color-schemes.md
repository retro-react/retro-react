---
'retro-react': minor
---

Add the Windows 95 and 98 colour schemes.

- `colorSchemes` has 21 schemes from Display Properties > Appearance: Windows Standard, Brick, Desert, Eggplant, High Contrast #1, #2, Black and White, Lilac, Maple, Marine, Plum, Pumpkin, Rainy Day, Red White and Blue, Rose, Slate, Spruce, Storm, Teal and Wheat. `colorSchemeNames` has their display names.
- `<ColorSchemeProvider scheme={colorSchemes.brick}>` applies a scheme to the components inside it. It adds no box to the layout, can be nested, and dialogs, menus and tooltips that open from inside it use the same scheme.
- `getColorSchemeVariables(scheme)` returns the scheme as CSS custom properties (`--retro-button-face`, `--retro-highlight` and so on), to set on `:root` or on any element. `useColorScheme()` reads the current scheme in a component.
- A custom scheme is an object with the same keys as `ColorScheme`.

Nothing changes unless you apply a scheme: with no provider the components look as they did in 2.0. `theme.colors.primary` still overrides the selection colour. Without that override, `primary` now follows the scheme, so title bars, selection and primary buttons change together.
