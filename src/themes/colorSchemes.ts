/*
 * The colour schemes of Windows 95 and 98 (Display Properties > Appearance).
 *
 * Where the values come from:
 *
 * - `windowsStandard` is the Windows 95 default and is what the library draws
 *   with no scheme applied: ButtonFace 192 192 192, ButtonShadow 128 128 128,
 *   ButtonHilight 255 255 255, ButtonLight 223 223 223, ButtonDkShadow 0 0 0,
 *   ActiveTitle 0 0 128, InactiveTitle 128 128 128, InactiveTitleText
 *   192 192 192, Background 0 128 128, InfoWindow 255 255 225. These match the
 *   `[HKEY_CURRENT_USER\Control Panel\Colors]` defaults of Windows 95 and the
 *   "ReactOS Classic" entry in the ReactOS file below, except ButtonLight
 *   (ReactOS has 192 192 192) and Background (ReactOS has 58 110 165, the
 *   Windows 2000 desktop).
 * - Every other scheme is copied from the ReactOS registry defaults,
 *   `boot/bootdata/hivedef.inf` in https://github.com/reactos/reactos, keys
 *   `HKCU\Control Panel\Appearance\New Schemes\<n>\Sizes\0`, values
 *   `Color #0` to `Color #24` (the COLOR_* indices of GetSysColor, stored as
 *   0x00BBGGRR). ReactOS reproduces the scheme list that Windows 95 and 98
 *   kept under `Control Panel\Appearance\Schemes`. All 23 entries used here
 *   are in that file, so nothing had to be derived.
 * - ReactOS renames two schemes. Its "Sand" is the Windows "Desert" and its
 *   "Green Olive" is the Windows "Spruce"; they are exported here under the
 *   Windows names.
 * - Cross-checked against the themes of the same names in react95 (MIT,
 *   https://github.com/react95-io/React95/tree/master/src/common/themes).
 *   Those were sampled from screenshots, so they differ by a few units per
 *   channel, but face, title bar and desktop agree for Brick, Eggplant, Lilac,
 *   Maple, Marine, Plum, Rainy Day, Rose, Slate and Spruce.
 * - Wine (`dlls/win32u/sysparams.c`) was used to confirm the order and
 *   registry names of the system colours.
 */
import { getGlyphVariables, type GlyphVariable } from './glyphs';

/**
 * A Windows colour scheme: one colour for each system colour the components
 * draw with. The property names follow the registry names under
 * `Control Panel\Colors`. Any CSS colour works as a value.
 */
export interface ColorScheme {
	/** Face of buttons, windows, dialogs and bars (ButtonFace, 3DFace). */
	buttonFace: string;
	/** Text on a button face (ButtonText). */
	buttonText: string;
	/** Lightest line of a 3D edge (ButtonHilight). */
	buttonHighlight: string;
	/** Second light line of a 3D edge (ButtonLight, 3DLight). */
	buttonLight: string;
	/** Dark line of a 3D edge (ButtonShadow). */
	buttonShadow: string;
	/** Darkest line of a 3D edge (ButtonDkShadow, 3DDkShadow). */
	buttonDkShadow: string;
	/** Disabled text (GrayText). */
	grayText: string;
	/** Background of text fields, lists and other content areas (Window). */
	window: string;
	/** Text in fields and lists (WindowText). */
	windowText: string;
	/** One pixel frames, such as the border of a tooltip (WindowFrame). */
	windowFrame: string;
	/** Title bar of the active window (ActiveTitle). */
	activeTitle: string;
	/** Text on the active title bar (TitleText). */
	activeTitleText: string;
	/** Title bar of an inactive window (InactiveTitle). */
	inactiveTitle: string;
	/** Text on an inactive title bar (InactiveTitleText). */
	inactiveTitleText: string;
	/** Background of selected items and of primary controls (Hilight). */
	highlight: string;
	/** Text on a selected item (HilightText). */
	highlightText: string;
	/** Background of menus (Menu). */
	menu: string;
	/** Text in menus (MenuText). */
	menuText: string;
	/** Background of tooltips (InfoWindow). */
	infoBk: string;
	/** Text in tooltips (InfoText). */
	infoText: string;
	/** The desktop (Background). */
	desktop: string;
	/** Background of a multiple document window (AppWorkspace). */
	appWorkspace: string;
	/**
	 * Scrollbar track (Scrollbar). As in Windows, the track is this colour
	 * unless `buttonHighlight` equals `window`. In that case it is a dither of
	 * `buttonFace` and `buttonHighlight`.
	 */
	scrollbar: string;
}

/** The CSS custom property that carries each entry of a `ColorScheme`. */
export const colorSchemeVariables = {
	buttonFace: '--retro-button-face',
	buttonText: '--retro-button-text',
	buttonHighlight: '--retro-button-highlight',
	buttonLight: '--retro-button-light',
	buttonShadow: '--retro-button-shadow',
	buttonDkShadow: '--retro-button-dk-shadow',
	grayText: '--retro-gray-text',
	window: '--retro-window',
	windowText: '--retro-window-text',
	windowFrame: '--retro-window-frame',
	activeTitle: '--retro-active-title',
	activeTitleText: '--retro-active-title-text',
	inactiveTitle: '--retro-inactive-title',
	inactiveTitleText: '--retro-inactive-title-text',
	highlight: '--retro-highlight',
	highlightText: '--retro-highlight-text',
	menu: '--retro-menu',
	menuText: '--retro-menu-text',
	infoBk: '--retro-info-bk',
	infoText: '--retro-info-text',
	desktop: '--retro-desktop',
	appWorkspace: '--retro-app-workspace',
	scrollbar: '--retro-scrollbar',
} as const satisfies Record<keyof ColorScheme, string>;

/**
 * The name of a CSS custom property set by a colour scheme: one per colour,
 * two worked out from the colours (the offset copy that embosses disabled
 * text and the colour of desktop icon labels), and one per glyph image.
 */
export type ColorSchemeVariable =
	| (typeof colorSchemeVariables)[keyof ColorScheme]
	| '--retro-gray-text-shadow'
	| '--retro-desktop-text'
	| GlyphVariable;

/**
 * The colour schemes that shipped with Windows 95 and 98. `windowsStandard`
 * is the look of the library when no scheme is applied.
 */
export const colorSchemes = {
	/** Windows Standard, the default grey and navy. */
	windowsStandard: {
		buttonFace: '#c0c0c0',
		buttonText: '#000000',
		buttonHighlight: '#ffffff',
		buttonLight: '#dfdfdf',
		buttonShadow: '#808080',
		buttonDkShadow: '#000000',
		grayText: '#808080',
		window: '#ffffff',
		windowText: '#000000',
		windowFrame: '#000000',
		activeTitle: '#000080',
		activeTitleText: '#ffffff',
		inactiveTitle: '#808080',
		inactiveTitleText: '#c0c0c0',
		highlight: '#000080',
		highlightText: '#ffffff',
		menu: '#c0c0c0',
		menuText: '#000000',
		infoBk: '#ffffe1',
		infoText: '#000000',
		desktop: '#008080',
		appWorkspace: '#808080',
		scrollbar: '#c0c0c0',
	},
	/** Brick. */
	brick: {
		buttonFace: '#c2bfa5',
		buttonText: '#000000',
		buttonHighlight: '#e1e0d2',
		buttonLight: '#c2bfa5',
		buttonShadow: '#8d8961',
		buttonDkShadow: '#000000',
		grayText: '#8d8961',
		window: '#ffffff',
		windowText: '#000000',
		windowFrame: '#000000',
		activeTitle: '#800000',
		activeTitleText: '#e1e0d2',
		inactiveTitle: '#8d8961',
		inactiveTitleText: '#e1e0d2',
		highlight: '#8d8961',
		highlightText: '#ffffff',
		menu: '#c2bfa5',
		menuText: '#000000',
		infoBk: '#e1e0d2',
		infoText: '#800000',
		desktop: '#420000',
		appWorkspace: '#e1e0d2',
		scrollbar: '#e1e0d2',
	},
	/** Desert. */
	desert: {
		buttonFace: '#d5ccbb',
		buttonText: '#000000',
		buttonHighlight: '#eae6dd',
		buttonLight: '#d5ccbb',
		buttonShadow: '#a28d68',
		buttonDkShadow: '#000000',
		grayText: '#a28d68',
		window: '#ffffff',
		windowText: '#000000',
		windowFrame: '#000000',
		activeTitle: '#008080',
		activeTitleText: '#ffffff',
		inactiveTitle: '#a28d68',
		inactiveTitleText: '#ffffff',
		highlight: '#008080',
		highlightText: '#ffffff',
		menu: '#d5ccbb',
		menuText: '#000000',
		infoBk: '#ffffff',
		infoText: '#000000',
		desktop: '#a28d68',
		appWorkspace: '#a28d68',
		scrollbar: '#eae6dd',
	},
	/** Eggplant. */
	eggplant: {
		buttonFace: '#90b0a8',
		buttonText: '#000000',
		buttonHighlight: '#c8d8d8',
		buttonLight: '#90b0a8',
		buttonShadow: '#588078',
		buttonDkShadow: '#000000',
		grayText: '#588078',
		window: '#ffffff',
		windowText: '#000000',
		windowFrame: '#000000',
		activeTitle: '#588078',
		activeTitleText: '#ffffff',
		inactiveTitle: '#90b0a8',
		inactiveTitleText: '#588078',
		highlight: '#588078',
		highlightText: '#ffffff',
		menu: '#90b0a8',
		menuText: '#000000',
		infoBk: '#ffffff',
		infoText: '#800080',
		desktop: '#400040',
		appWorkspace: '#808080',
		scrollbar: '#90b0a8',
	},
	/** High Contrast #1. */
	highContrast1: {
		buttonFace: '#000000',
		buttonText: '#ffffff',
		buttonHighlight: '#c0c0c0',
		buttonLight: '#ffffff',
		buttonShadow: '#808080',
		buttonDkShadow: '#ffffff',
		grayText: '#00ff00',
		window: '#000000',
		windowText: '#ffff00',
		windowFrame: '#ffffff',
		activeTitle: '#0000ff',
		activeTitleText: '#ffffff',
		inactiveTitle: '#00ffff',
		inactiveTitleText: '#000000',
		highlight: '#008000',
		highlightText: '#ffffff',
		menu: '#000000',
		menuText: '#ffffff',
		infoBk: '#000000',
		infoText: '#ffff00',
		desktop: '#000000',
		appWorkspace: '#000000',
		scrollbar: '#000000',
	},
	/** High Contrast #2. */
	highContrast2: {
		buttonFace: '#000000',
		buttonText: '#00ff00',
		buttonHighlight: '#c0c0c0',
		buttonLight: '#ffffff',
		buttonShadow: '#808080',
		buttonDkShadow: '#ffffff',
		grayText: '#00ff00',
		window: '#000000',
		windowText: '#00ff00',
		windowFrame: '#ffffff',
		activeTitle: '#00ffff',
		activeTitleText: '#000000',
		inactiveTitle: '#0000ff',
		inactiveTitleText: '#ffffff',
		highlight: '#0000ff',
		highlightText: '#ffffff',
		menu: '#000000',
		menuText: '#00ff00',
		infoBk: '#ffff00',
		infoText: '#000000',
		desktop: '#000000',
		appWorkspace: '#ffffff',
		scrollbar: '#000000',
	},
	/** High Contrast Black. */
	highContrastBlack: {
		buttonFace: '#000000',
		buttonText: '#ffffff',
		buttonHighlight: '#c0c0c0',
		buttonLight: '#ffffff',
		buttonShadow: '#808080',
		buttonDkShadow: '#ffffff',
		grayText: '#00ff00',
		window: '#000000',
		windowText: '#ffffff',
		windowFrame: '#ffffff',
		activeTitle: '#800080',
		activeTitleText: '#ffffff',
		inactiveTitle: '#008000',
		inactiveTitleText: '#ffffff',
		highlight: '#800080',
		highlightText: '#ffffff',
		menu: '#000000',
		menuText: '#ffffff',
		infoBk: '#000000',
		infoText: '#ffffff',
		desktop: '#000000',
		appWorkspace: '#000000',
		scrollbar: '#000000',
	},
	/** High Contrast White. */
	highContrastWhite: {
		buttonFace: '#ffffff',
		buttonText: '#000000',
		buttonHighlight: '#c0c0c0',
		buttonLight: '#c0c0c0',
		buttonShadow: '#808080',
		buttonDkShadow: '#000000',
		grayText: '#00ff00',
		window: '#ffffff',
		windowText: '#000000',
		windowFrame: '#000000',
		activeTitle: '#000000',
		activeTitleText: '#ffffff',
		inactiveTitle: '#ffffff',
		inactiveTitleText: '#000000',
		highlight: '#000000',
		highlightText: '#ffffff',
		menu: '#ffffff',
		menuText: '#000000',
		infoBk: '#ffffff',
		infoText: '#000000',
		desktop: '#ffffff',
		appWorkspace: '#808080',
		scrollbar: '#c0c0c0',
	},
	/** Lilac. */
	lilac: {
		buttonFace: '#aea8d9',
		buttonText: '#000000',
		buttonHighlight: '#d8d5ec',
		buttonLight: '#aea8d9',
		buttonShadow: '#5a4eb1',
		buttonDkShadow: '#000000',
		grayText: '#5a4eb1',
		window: '#ffffff',
		windowText: '#000000',
		windowFrame: '#000000',
		activeTitle: '#5a4eb1',
		activeTitleText: '#ffffff',
		inactiveTitle: '#808080',
		inactiveTitleText: '#ffffff',
		highlight: '#5a4eb1',
		highlightText: '#ffffff',
		menu: '#aea8d9',
		menuText: '#000000',
		infoBk: '#ffffff',
		infoText: '#000000',
		desktop: '#000000',
		appWorkspace: '#5a4eb1',
		scrollbar: '#aea8d9',
	},
	/** Maple. */
	maple: {
		buttonFace: '#e6d8ae',
		buttonText: '#000000',
		buttonHighlight: '#f2ecd7',
		buttonLight: '#e6d8ae',
		buttonShadow: '#c6a646',
		buttonDkShadow: '#000000',
		grayText: '#c6a646',
		window: '#ffffff',
		windowText: '#000000',
		windowFrame: '#000000',
		activeTitle: '#800000',
		activeTitleText: '#ffffff',
		inactiveTitle: '#c6a646',
		inactiveTitleText: '#f2ecd7',
		highlight: '#c6a646',
		highlightText: '#000000',
		menu: '#e6d8ae',
		menuText: '#000000',
		infoBk: '#ffffff',
		infoText: '#000000',
		desktop: '#000000',
		appWorkspace: '#c6a646',
		scrollbar: '#f2ecd7',
	},
	/** Marine (high color). */
	marine: {
		buttonFace: '#88c0b8',
		buttonText: '#000000',
		buttonHighlight: '#c8e0d8',
		buttonLight: '#88c0b8',
		buttonShadow: '#489088',
		buttonDkShadow: '#000000',
		grayText: '#489088',
		window: '#c8e0d8',
		windowText: '#000000',
		windowFrame: '#000000',
		activeTitle: '#000080',
		activeTitleText: '#ffffff',
		inactiveTitle: '#489088',
		inactiveTitleText: '#c0c0c0',
		highlight: '#000080',
		highlightText: '#ffffff',
		menu: '#88c0b8',
		menuText: '#000000',
		infoBk: '#c8e0d8',
		infoText: '#000000',
		desktop: '#2c4e47',
		appWorkspace: '#4b8d84',
		scrollbar: '#c8e0d8',
	},
	/** Plum (high color). */
	plum: {
		buttonFace: '#a89890',
		buttonText: '#000000',
		buttonHighlight: '#d8d0c8',
		buttonLight: '#a89890',
		buttonShadow: '#786058',
		buttonDkShadow: '#000000',
		grayText: '#786058',
		window: '#d8d0c8',
		windowText: '#000000',
		windowFrame: '#000000',
		activeTitle: '#484060',
		activeTitleText: '#ffffff',
		inactiveTitle: '#786058',
		inactiveTitleText: '#a89890',
		highlight: '#008080',
		highlightText: '#d8d0c8',
		menu: '#a89890',
		menuText: '#000000',
		infoBk: '#d5ccc8',
		infoText: '#300058',
		desktop: '#402840',
		appWorkspace: '#74635a',
		scrollbar: '#d8d0c8',
	},
	/** Pumpkin (large). */
	pumpkin: {
		buttonFace: '#ecd59d',
		buttonText: '#000000',
		buttonHighlight: '#f5eacf',
		buttonLight: '#ecd59d',
		buttonShadow: '#d7a52f',
		buttonDkShadow: '#000000',
		grayText: '#d7a52f',
		window: '#ffffff',
		windowText: '#000000',
		windowFrame: '#000000',
		activeTitle: '#d7a52f',
		activeTitleText: '#ffffff',
		inactiveTitle: '#a0a0a4',
		inactiveTitleText: '#f5eacf',
		highlight: '#800080',
		highlightText: '#ffffff',
		menu: '#ecd59d',
		menuText: '#000000',
		infoBk: '#ffffff',
		infoText: '#800080',
		desktop: '#420042',
		appWorkspace: '#f5eacf',
		scrollbar: '#f5eacf',
	},
	/** Rainy Day. */
	rainyDay: {
		buttonFace: '#8399b1',
		buttonText: '#000000',
		buttonHighlight: '#c1ccd9',
		buttonLight: '#8399b1',
		buttonShadow: '#4f657d',
		buttonDkShadow: '#000000',
		grayText: '#4f657d',
		window: '#ffffff',
		windowText: '#000000',
		windowFrame: '#000000',
		activeTitle: '#4f657d',
		activeTitleText: '#ffffff',
		inactiveTitle: '#808080',
		inactiveTitleText: '#c1ccd9',
		highlight: '#4f657d',
		highlightText: '#ffffff',
		menu: '#8399b1',
		menuText: '#000000',
		infoBk: '#ffffff',
		infoText: '#000000',
		desktop: '#000000',
		appWorkspace: '#808080',
		scrollbar: '#c1ccd9',
	},
	/** Red, White, and Blue (VGA). */
	redWhiteAndBlue: {
		buttonFace: '#c0c0c0',
		buttonText: '#000000',
		buttonHighlight: '#ffffff',
		buttonLight: '#c0c0c0',
		buttonShadow: '#808080',
		buttonDkShadow: '#000000',
		grayText: '#808080',
		window: '#ffffff',
		windowText: '#000000',
		windowFrame: '#000000',
		activeTitle: '#800000',
		activeTitleText: '#ffffff',
		inactiveTitle: '#808080',
		inactiveTitleText: '#c0c0c0',
		highlight: '#800000',
		highlightText: '#ffffff',
		menu: '#c0c0c0',
		menuText: '#000000',
		infoBk: '#ffffff',
		infoText: '#000080',
		desktop: '#000042',
		appWorkspace: '#ffffff',
		scrollbar: '#c0c0c0',
	},
	/** Rose. */
	rose: {
		buttonFace: '#cfafb7',
		buttonText: '#000000',
		buttonHighlight: '#e7d8dc',
		buttonLight: '#cfafb7',
		buttonShadow: '#9f6070',
		buttonDkShadow: '#000000',
		grayText: '#9f6070',
		window: '#ffffff',
		windowText: '#000000',
		windowFrame: '#000000',
		activeTitle: '#9f6070',
		activeTitleText: '#ffffff',
		inactiveTitle: '#a0a0a4',
		inactiveTitleText: '#7d7d7d',
		highlight: '#9f6070',
		highlightText: '#ffffff',
		menu: '#cfafb7',
		menuText: '#000000',
		infoBk: '#ffffff',
		infoText: '#000000',
		desktop: '#808080',
		appWorkspace: '#9f6070',
		scrollbar: '#cfafb7',
	},
	/** Slate. */
	slate: {
		buttonFace: '#9db9c8',
		buttonText: '#000000',
		buttonHighlight: '#cedce3',
		buttonLight: '#9db9c8',
		buttonShadow: '#558097',
		buttonDkShadow: '#000000',
		grayText: '#558097',
		window: '#ffffff',
		windowText: '#000000',
		windowFrame: '#000000',
		activeTitle: '#558097',
		activeTitleText: '#ffffff',
		inactiveTitle: '#808080',
		inactiveTitleText: '#c0c0c0',
		highlight: '#558097',
		highlightText: '#ffffff',
		menu: '#9db9c8',
		menuText: '#000000',
		infoBk: '#ffffff',
		infoText: '#000000',
		desktop: '#414141',
		appWorkspace: '#424242',
		scrollbar: '#cedce3',
	},
	/** Spruce. */
	spruce: {
		buttonFace: '#a2c8a9',
		buttonText: '#000000',
		buttonHighlight: '#d0e3d3',
		buttonLight: '#a2c8a9',
		buttonShadow: '#599764',
		buttonDkShadow: '#000000',
		grayText: '#599764',
		window: '#ffffff',
		windowText: '#000000',
		windowFrame: '#000000',
		activeTitle: '#599764',
		activeTitleText: '#ffffff',
		inactiveTitle: '#808080',
		inactiveTitleText: '#d0e3d3',
		highlight: '#599764',
		highlightText: '#ffffff',
		menu: '#a2c8a9',
		menuText: '#000000',
		infoBk: '#ffffff',
		infoText: '#000000',
		desktop: '#213f21',
		appWorkspace: '#d0e3d3',
		scrollbar: '#d0e3d3',
	},
	/** Storm (VGA). */
	storm: {
		buttonFace: '#c0c0c0',
		buttonText: '#000000',
		buttonHighlight: '#ffffff',
		buttonLight: '#c0c0c0',
		buttonShadow: '#808080',
		buttonDkShadow: '#000000',
		grayText: '#808080',
		window: '#ffffff',
		windowText: '#000000',
		windowFrame: '#000000',
		activeTitle: '#800080',
		activeTitleText: '#ffffff',
		inactiveTitle: '#808080',
		inactiveTitleText: '#c0c0c0',
		highlight: '#800080',
		highlightText: '#ffffff',
		menu: '#c0c0c0',
		menuText: '#000000',
		infoBk: '#ffffff',
		infoText: '#800080',
		desktop: '#000000',
		appWorkspace: '#808080',
		scrollbar: '#c0c0c0',
	},
	/** Teal (VGA). */
	teal: {
		buttonFace: '#c0c0c0',
		buttonText: '#000000',
		buttonHighlight: '#ffffff',
		buttonLight: '#c0c0c0',
		buttonShadow: '#808080',
		buttonDkShadow: '#000000',
		grayText: '#808080',
		window: '#ffffff',
		windowText: '#000000',
		windowFrame: '#000000',
		activeTitle: '#008080',
		activeTitleText: '#ffffff',
		inactiveTitle: '#808080',
		inactiveTitleText: '#fffbf0',
		highlight: '#008080',
		highlightText: '#ffffff',
		menu: '#c0c0c0',
		menuText: '#000000',
		infoBk: '#ffffff',
		infoText: '#000000',
		desktop: '#004040',
		appWorkspace: '#808080',
		scrollbar: '#c0c0c0',
	},
	/** Wheat. */
	wheat: {
		buttonFace: '#dedea0',
		buttonText: '#000000',
		buttonHighlight: '#eeeed0',
		buttonLight: '#dedea0',
		buttonShadow: '#bcbc41',
		buttonDkShadow: '#000000',
		grayText: '#bcbc41',
		window: '#ffffff',
		windowText: '#000000',
		windowFrame: '#000000',
		activeTitle: '#808000',
		activeTitleText: '#ffffff',
		inactiveTitle: '#bcbc41',
		inactiveTitleText: '#ffffff',
		highlight: '#808000',
		highlightText: '#ffffff',
		menu: '#dedea0',
		menuText: '#000000',
		infoBk: '#ffffff',
		infoText: '#000000',
		desktop: '#00401d',
		appWorkspace: '#bcbc41',
		scrollbar: '#eeeed0',
	},
} as const satisfies Record<string, ColorScheme>;

/** The key of a scheme in `colorSchemes`. */
export type ColorSchemeName = keyof typeof colorSchemes;

/** The name each scheme has in the Windows Appearance list. */
export const colorSchemeNames: Record<ColorSchemeName, string> = {
	windowsStandard: 'Windows Standard',
	brick: 'Brick',
	desert: 'Desert',
	eggplant: 'Eggplant',
	highContrast1: 'High Contrast #1',
	highContrast2: 'High Contrast #2',
	highContrastBlack: 'High Contrast Black',
	highContrastWhite: 'High Contrast White',
	lilac: 'Lilac',
	maple: 'Maple',
	marine: 'Marine',
	plum: 'Plum',
	pumpkin: 'Pumpkin',
	rainyDay: 'Rainy Day',
	redWhiteAndBlue: 'Red, White, and Blue',
	rose: 'Rose',
	slate: 'Slate',
	spruce: 'Spruce',
	storm: 'Storm',
	teal: 'Teal',
	wheat: 'Wheat',
};

const isComplete = (scheme: Partial<ColorScheme>): scheme is ColorScheme =>
	(Object.keys(colorSchemeVariables) as (keyof ColorScheme)[]).every((key) =>
		Boolean(scheme[key]),
	);

/**
 * Turns a colour scheme into CSS custom properties, keyed by property name.
 * Pass the result to a `style` prop, or set each entry on `:root` to theme the
 * whole page.
 *
 * A complete scheme gives one property per colour, plus the properties worked
 * out from the colours: `--retro-gray-text-shadow`, `--retro-desktop-text`
 * and a `--retro-glyph-*` image for each arrow, tick, close cross and other
 * pixel glyph, redrawn in the colours of the scheme. Glyphs are images, and
 * an image cannot read a colour variable, so set them through this function
 * and not by hand.
 *
 * A partial scheme gives only the colour properties of the entries it has,
 * so the rest keep the value they inherit and the glyphs stay as they are.
 * `ColorSchemeProvider` fills a partial scheme in before it calls this.
 *
 * @example
 * const variables = getColorSchemeVariables(colorSchemes.brick);
 * for (const [name, value] of Object.entries(variables)) {
 *   document.documentElement.style.setProperty(name, value);
 * }
 */
export const getColorSchemeVariables = (
	scheme: Partial<ColorScheme>,
): Partial<Record<ColorSchemeVariable, string>> => {
	const variables: Partial<Record<ColorSchemeVariable, string>> = {};
	for (const key of Object.keys(
		colorSchemeVariables,
	) as (keyof ColorScheme)[]) {
		const value = scheme[key];
		if (value) variables[colorSchemeVariables[key]] = value;
	}
	if (!isComplete(scheme)) return variables;

	// Disabled text is embossed when GrayText is the shadow colour. A scheme
	// with its own GrayText, as the high contrast ones have, draws it plain.
	variables['--retro-gray-text-shadow'] =
		scheme.grayText.toLowerCase() === scheme.buttonShadow.toLowerCase()
			? scheme.buttonHighlight
			: 'transparent';

	// Icon labels on the desktop are white, or black when the desktop is light.
	const rgb = /^#([0-9a-f]{6})$/i.exec(scheme.desktop)?.[1];
	if (rgb) {
		const [r, g, b] = [0, 2, 4].map((i) => parseInt(rgb.slice(i, i + 2), 16));
		variables['--retro-desktop-text'] =
			r * 0.299 + g * 0.587 + b * 0.114 > 150 ? '#000000' : '#ffffff';
	}

	return { ...variables, ...getGlyphVariables(scheme) };
};
