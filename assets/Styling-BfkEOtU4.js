import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n}from"./react-Bxmd4IEy.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{c as i,d as a,h as o,l as s}from"./blocks-DDjIjezr.js";function c(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(s,{title:`Overview/Styling`,id:`overview-global-styles`}),`
`,(0,u.jsx)(n.h1,{id:`styling`,children:`Styling`}),`
`,(0,u.jsx)(n.p,{children:`The components draw themselves. You don't import a stylesheet or wrap the app in a provider. When you want to change how they look, the sections below go from the smallest change to the largest.`}),`
`,(0,u.jsxs)(n.h2,{id:`the-sx-prop`,children:[`The `,(0,u.jsx)(n.code,{children:`sx`}),` prop`]}),`
`,(0,u.jsxs)(n.p,{children:[`Every component takes an `,(0,u.jsx)(n.code,{children:`sx`}),` prop for one-off changes:`]}),`
`,(0,u.jsx)(a,{dark:!0,language:`tsx`,code:`<Button sx={{ minWidth: 120 }}>Send</Button>`}),`
`,(0,u.jsxs)(n.p,{children:[(0,u.jsx)(n.code,{children:`sx`}),` is a `,(0,u.jsx)(n.a,{href:`https://theme-ui.com/sx-prop`,rel:`nofollow`,children:`Theme UI`}),` style object. A small bare number on a margin or padding is read as a step on its spacing scale, so write `,(0,u.jsx)(n.code,{children:`'8px'`}),` when you mean eight pixels. Nested selectors work too, which is how you reach the parts inside a component:`]}),`
`,(0,u.jsx)(a,{dark:!0,language:`tsx`,code:`<Accordion title="Settings" sx={{ '& .accordion-header': { fontWeight: 'bold' } }}>
...
</Accordion>`}),`
`,(0,u.jsx)(n.h2,{id:`class-names`,children:`Class names`}),`
`,(0,u.jsx)(n.p,{children:`Every component renders with two class names on its root element:`}),`
`,(0,u.jsxs)(n.ul,{children:[`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.code,{children:`retro-ui`}),` is on every component in the library.`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.code,{children:`<name>-root`}),` is specific to the component: `,(0,u.jsx)(n.code,{children:`button-root`}),`, `,(0,u.jsx)(n.code,{children:`window-root`}),`, `,(0,u.jsx)(n.code,{children:`modal-root`}),` and so on.`]}),`
`]}),`
`,(0,u.jsx)(n.p,{children:`So a plain stylesheet can restyle the whole library or one component:`}),`
`,(0,u.jsx)(a,{dark:!0,language:`css`,code:`.window-root {
box-shadow: 4px 4px 0 rgba(0, 0, 0, 0.4);
}

.button-root {
letter-spacing: 0.5px;
}`}),`
`,(0,u.jsxs)(n.p,{children:[`Components with named inner parts list them under "Class names" on their Docs page, for example `,(0,u.jsx)(n.a,{href:`?path=/docs/components-card--docs`,children:`Card`}),`, `,(0,u.jsx)(n.a,{href:`?path=/docs/data-display-table--docs`,children:`Table`}),` and `,(0,u.jsx)(n.a,{href:`?path=/docs/components-tree--docs`,children:`Tree`}),`.`]}),`
`,(0,u.jsx)(n.h2,{id:`colour-schemes`,children:`Colour schemes`}),`
`,(0,u.jsxs)(n.p,{children:[`Chrome colours (faces, bevels, title bars, selection, menus, tooltips) come from the active colour scheme. They are CSS custom properties such as `,(0,u.jsx)(n.code,{children:`--retro-button-face`}),`, so you can read them in your own styles and they follow the scheme:`]}),`
`,(0,u.jsx)(a,{dark:!0,language:`css`,code:`.my-desktop {
background: var(--retro-desktop, #008080);
}`}),`
`,(0,u.jsxs)(n.p,{children:[(0,u.jsx)(n.a,{href:`?path=/docs/overview-colour-schemes--docs`,children:`Colour schemes`}),` lists the 21 schemes, the entries of a scheme and how to apply one.`]}),`
`,(0,u.jsx)(n.h2,{id:`the-theme`,children:`The theme`}),`
`,(0,u.jsxs)(n.p,{children:[`Colour names such as `,(0,u.jsx)(n.code,{children:`primary`}),`, which components accept in their `,(0,u.jsx)(n.code,{children:`color`}),` props, are looked up in a theme. To change them, spread `,(0,u.jsx)(n.code,{children:`defaultTheme`}),` and pass the result to `,(0,u.jsx)(n.code,{children:`ThemeProvider`}),`. This turns every navy title bar teal:`]}),`
`,(0,u.jsx)(a,{dark:!0,language:`tsx`,code:`import { defaultTheme, ThemeProvider } from 'retro-react';

const theme = {
...defaultTheme,
colors: { ...defaultTheme.colors, primary: '#008080' },
};

export default function App({ children }: { children: React.ReactNode }) {
return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}`}),`
`,(0,u.jsxs)(n.p,{children:[(0,u.jsx)(n.code,{children:`defaultTheme`}),` has these groups. `,(0,u.jsx)(n.code,{children:`RetroTheme`}),` is its type.`]}),`
`,(0,u.jsx)(i,{children:"\n| Group | Keys |\n| --- | --- |\n| `colors` | `primary` (#000080), `secondary` (#800080), `success` (#008000), `error` (#800000), `warn` (#FFFF00), `text`, `greyscale`, `greyscale-dark`, `none` |\n| `shades` | `shade1` (white) to `shade6` (black) |\n| `gui` | `buttonFace`, `buttonShadow`, `buttonHighlight`, `windowBackground` |\n| `terminal` | `background`, `foreground` |\n"}),`
`,(0,u.jsxs)(n.p,{children:[`Setting `,(0,u.jsx)(n.code,{children:`colors.primary`}),` to a colour of its own makes components that take a `,(0,u.jsx)(n.code,{children:`color`}),` prop use that colour in every colour scheme. Without it, `,(0,u.jsx)(n.code,{children:`primary`}),` follows the scheme.`]}),`
`,(0,u.jsx)(n.h2,{id:`your-own-components`,children:`Your own components`}),`
`,(0,u.jsxs)(n.p,{children:[`Styles are written with `,(0,u.jsx)(n.a,{href:`https://emotion.sh`,rel:`nofollow`,children:`Emotion`}),`, which installs along with the package. `,(0,u.jsx)(n.code,{children:`styled`}),`, `,(0,u.jsx)(n.code,{children:`css`}),` and `,(0,u.jsx)(n.code,{children:`useTheme`}),` are re-exported, so you can build your own pieces in the same style with one import:`]}),`
`,(0,u.jsx)(a,{dark:!0,language:`tsx`,code:`import { styled } from 'retro-react';

const Panel = styled.div\`
background: var(--retro-button-face, #c0c0c0);
border: 2px solid;
border-color: #fff #808080 #808080 #fff;
padding: 8px 12px;
\`;`}),`
`,(0,u.jsxs)(n.p,{children:[(0,u.jsx)(n.a,{href:`?path=/story/overview-retro-design-patterns--raised-panel`,children:`Bevel patterns`}),` shows the raised, sunken and flat edges on `,(0,u.jsx)(n.code,{children:`Box`}),`.`]}),`
`,(0,u.jsx)(n.h2,{id:`fonts`,children:`Fonts`}),`
`,(0,u.jsxs)(n.p,{children:[`Windows 95 drew its interface in MS Sans Serif at 8 points, a bitmap font that no current system ships. The components ask for `,(0,u.jsx)(n.code,{children:`'Pixelated MS Sans Serif'`}),` first and fall back to Tahoma. For the bitmap font, import the bundled stylesheet once, anywhere in your app:`]}),`
`,(0,u.jsx)(a,{dark:!0,language:`tsx`,code:`import 'retro-react/fonts.css';`}),`
`,(0,u.jsxs)(n.p,{children:[`The bitmap font is from `,(0,u.jsx)(n.a,{href:`https://github.com/jdan/98.css`,rel:`nofollow`,children:`98.css`}),` and is MIT licensed.`]}),`
`,(0,u.jsxs)(n.p,{children:[(0,u.jsx)(n.code,{children:`CRT`}),` and `,(0,u.jsx)(n.code,{children:`Terminal`}),` look best with `,(0,u.jsx)(n.a,{href:`https://fonts.google.com/specimen/VT323`,rel:`nofollow`,children:`VT323`}),` and fall back to Courier New without it.`]})]})}function l(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,u.jsx)(n,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=r(),n(),o()})))()}d();export{l as default};