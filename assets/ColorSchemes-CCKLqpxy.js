import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n}from"./react-Bxmd4IEy.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{c as i,d as a,h as o,l as s,n as c}from"./blocks-DDjIjezr.js";import{r as l,t as u}from"./ColorSchemeProvider.stories-Dt9mIfZz.js";function d(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,...t(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(s,{title:`Overview/Colour schemes`}),`
`,(0,p.jsx)(n.h1,{id:`colour-schemes`,children:`Colour schemes`}),`
`,(0,p.jsxs)(n.p,{children:[`Windows 95 and 98 shipped a list of colour schemes in Display Properties, on the Appearance tab. The library has the same list in `,(0,p.jsx)(n.code,{children:`colorSchemes`}),`, and every component draws with the colours of the scheme that applies to it.`]}),`
`,(0,p.jsxs)(n.p,{children:[`With no scheme applied the components use Windows Standard: grey `,(0,p.jsx)(n.code,{children:`#c0c0c0`}),` faces and navy `,(0,p.jsx)(n.code,{children:`#000080`}),` title bars and selection. You do not need a provider for that.`]}),`
`,(0,p.jsxs)(n.p,{children:[`The same windows in all 21 schemes. The `,(0,p.jsx)(n.a,{href:`?path=/story/components-colorschemeprovider--appearance-picker`,children:`Appearance picker`}),` story lets you switch between them.`]}),`
`,(0,p.jsx)(c,{of:u}),`
`,(0,p.jsx)(n.h2,{id:`apply-a-scheme-to-part-of-the-page`,children:`Apply a scheme to part of the page`}),`
`,(0,p.jsxs)(n.p,{children:[`Wrap the part in a `,(0,p.jsx)(n.code,{children:`ColorSchemeProvider`}),`. It renders a `,(0,p.jsx)(n.code,{children:`div`}),` with `,(0,p.jsx)(n.code,{children:`display: contents`}),`, so it does not affect layout. Dialogs, menus and tooltips opened from inside it use the same scheme, although they are rendered into `,(0,p.jsx)(n.code,{children:`document.body`}),`.`]}),`
`,(0,p.jsx)(a,{dark:!0,language:`tsx`,code:`
import { ColorSchemeProvider, colorSchemes, Window } from 'retro-react';

<ColorSchemeProvider scheme={colorSchemes.brick}>
<Window title="Brick">A window in the Brick scheme.</Window>
</ColorSchemeProvider>
`}),`
`,(0,p.jsx)(n.p,{children:`Providers can be nested and can sit side by side, so two windows on one page can have different schemes. A nested provider may pass only the entries it wants to change. The rest come from the provider around it.`}),`
`,(0,p.jsx)(a,{dark:!0,language:`tsx`,code:`
<ColorSchemeProvider scheme={colorSchemes.marine}>
<Window title="Marine" />
<ColorSchemeProvider scheme={{ activeTitle: '#800000' }}>
  <Window title="Marine with a maroon title bar" />
</ColorSchemeProvider>
</ColorSchemeProvider>
`}),`
`,(0,p.jsx)(n.h2,{id:`apply-a-scheme-to-the-whole-page`,children:`Apply a scheme to the whole page`}),`
`,(0,p.jsxs)(n.p,{children:[`Put one provider around the app. If you would rather not add an element, `,(0,p.jsx)(n.code,{children:`getColorSchemeVariables`}),` returns the scheme as CSS custom properties and you can set them on `,(0,p.jsx)(n.code,{children:`:root`}),` yourself.`]}),`
`,(0,p.jsx)(a,{dark:!0,language:`tsx`,code:`
import { colorSchemes, getColorSchemeVariables } from 'retro-react';

const variables = getColorSchemeVariables(colorSchemes.rainyDay);
for (const [name, value] of Object.entries(variables)) {
document.documentElement.style.setProperty(name, value);
}
`}),`
`,(0,p.jsxs)(n.p,{children:[`On the server, pass the same object as the `,(0,p.jsx)(n.code,{children:`style`}),` of the root element. The result is plain strings, so it renders without a browser.`]}),`
`,(0,p.jsx)(a,{dark:!0,language:`tsx`,code:`
// app/layout.tsx in Next.js
<html style={getColorSchemeVariables(colorSchemes.rainyDay) as React.CSSProperties}>
`}),`
`,(0,p.jsx)(n.h2,{id:`write-your-own-scheme`,children:`Write your own scheme`}),`
`,(0,p.jsx)(n.p,{children:`A scheme is an object with one colour for each Windows system colour the components use. Start from a shipped scheme and change what you need. Any CSS colour works as a value.`}),`
`,(0,p.jsx)(a,{dark:!0,language:`tsx`,code:`
import { type ColorScheme, colorSchemes } from 'retro-react';

const windows2000: ColorScheme = {
...colorSchemes.windowsStandard,
buttonFace: '#d4d0c8',
buttonLight: '#d4d0c8',
buttonDkShadow: '#404040',
menu: '#d4d0c8',
activeTitle: '#0a246a',
highlight: '#0a246a',
desktop: '#3a6ea5',
};
`}),`
`,(0,p.jsx)(n.h2,{id:`the-entries-of-a-scheme`,children:`The entries of a scheme`}),`
`,(0,p.jsx)(i,{children:"\n| Entry | CSS custom property | Used for |\n| --- | --- | --- |\n| `buttonFace` | `--retro-button-face` | Face of buttons, windows, dialogs and bars |\n| `buttonText` | `--retro-button-text` | Text on a face, and arrows and close crosses |\n| `buttonHighlight` | `--retro-button-highlight` | Lightest line of a 3D edge |\n| `buttonLight` | `--retro-button-light` | Second light line of a 3D edge |\n| `buttonShadow` | `--retro-button-shadow` | Dark line of a 3D edge |\n| `buttonDkShadow` | `--retro-button-dk-shadow` | Darkest line of a 3D edge |\n| `grayText` | `--retro-gray-text` | Disabled text |\n| `window` | `--retro-window` | Background of fields, lists and trees |\n| `windowText` | `--retro-window-text` | Text in fields and lists, ticks and radio dots |\n| `windowFrame` | `--retro-window-frame` | One pixel frames, such as a tooltip border |\n| `activeTitle` | `--retro-active-title` | Title bar of the active window |\n| `activeTitleText` | `--retro-active-title-text` | Text on the active title bar |\n| `inactiveTitle` | `--retro-inactive-title` | Title bar of an inactive window |\n| `inactiveTitleText` | `--retro-inactive-title-text` | Text on an inactive title bar |\n| `highlight` | `--retro-highlight` | Selected items, progress blocks, primary buttons |\n| `highlightText` | `--retro-highlight-text` | Text on a selected item |\n| `menu` | `--retro-menu` | Background of menus |\n| `menuText` | `--retro-menu-text` | Text in menus |\n| `infoBk` | `--retro-info-bk` | Background of tooltips |\n| `infoText` | `--retro-info-text` | Text in tooltips |\n| `desktop` | `--retro-desktop` | The desktop. No component paints it; use it for your own background |\n| `appWorkspace` | `--retro-app-workspace` | Background behind documents. For your own use |\n| `scrollbar` | `--retro-scrollbar` | Scrollbar track |\n"}),`
`,(0,p.jsxs)(n.p,{children:[`You can use the custom properties in your own styles, for example `,(0,p.jsx)(n.code,{children:`background: var(--retro-desktop, #008080)`}),` for a desktop that follows the scheme.`]}),`
`,(0,p.jsxs)(n.p,{children:[(0,p.jsx)(n.code,{children:`getColorSchemeVariables`}),` also returns a few properties that it works out from the colours: `,(0,p.jsx)(n.code,{children:`--retro-gray-text-shadow`}),` (the offset copy that embosses disabled text), `,(0,p.jsx)(n.code,{children:`--retro-desktop-text`}),` (black or white, for icon labels on the desktop) and a `,(0,p.jsx)(n.code,{children:`--retro-glyph-*`}),` image for each arrow, tick and close cross. The glyphs are small images, and an image cannot read a colour property, so the function redraws them in the colours of the scheme. Set a scheme through the provider or this function instead of writing the colour properties by hand, or the glyphs keep their Windows Standard colours.`]}),`
`,(0,p.jsx)(n.h2,{id:`schemes-and-the-theme`,children:`Schemes and the theme`}),`
`,(0,p.jsxs)(n.p,{children:[(0,p.jsx)(n.code,{children:`ThemeProvider`}),` and `,(0,p.jsx)(n.code,{children:`defaultTheme`}),` work as before. The semantic colours `,(0,p.jsx)(n.code,{children:`secondary`}),`, `,(0,p.jsx)(n.code,{children:`success`}),`, `,(0,p.jsx)(n.code,{children:`error`}),` and `,(0,p.jsx)(n.code,{children:`warn`}),` do not belong to a scheme and stay the same in all of them.`]}),`
`,(0,p.jsxs)(n.p,{children:[(0,p.jsx)(n.code,{children:`primary`}),` is the selection colour. By default it follows the scheme: a title bar uses `,(0,p.jsx)(n.code,{children:`activeTitle`}),`, and selection, progress bars and primary buttons use `,(0,p.jsx)(n.code,{children:`highlight`}),`. If your theme sets `,(0,p.jsx)(n.code,{children:`colors.primary`}),` to a colour of its own, the components that take a `,(0,p.jsx)(n.code,{children:`color`}),` prop use that colour in every scheme.`]}),`
`,(0,p.jsx)(n.h2,{id:`high-contrast`,children:`High contrast`}),`
`,(0,p.jsx)(n.p,{children:`The four high contrast schemes of Windows are included. Title, selection, disabled, menu and tooltip text all come from scheme entries, so they stay readable on a black or white face. Icons, such as the folder in a tree or the sign in a message box, keep their own colours in every scheme.`}),`
`,(0,p.jsx)(n.h2,{id:`where-the-values-come-from`,children:`Where the values come from`}),`
`,(0,p.jsxs)(n.p,{children:[`The values are the ones Windows shipped. They were copied from the ReactOS registry defaults (`,(0,p.jsx)(n.code,{children:`boot/bootdata/hivedef.inf`}),`), which reproduce the Windows scheme list. The source file `,(0,p.jsx)(n.code,{children:`src/themes/colorSchemes.ts`}),` has the details.`]})]})}function f(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,p.jsx)(n,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=r(),n(),o(),l()})))()}m();export{f as default};