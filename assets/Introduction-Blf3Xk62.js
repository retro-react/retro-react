import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n}from"./react-Bxmd4IEy.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{d as i,h as a,l as o}from"./blocks-DDjIjezr.js";function s(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,...t(),...e.components};return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(o,{title:`Overview/Introduction`}),`
`,(0,l.jsx)(n.h1,{id:`retro-react`,children:`retro-react`}),`
`,(0,l.jsxs)(n.p,{children:[(0,l.jsx)(n.a,{href:`https://retro-react.github.io/retro-react/demo/`,rel:`nofollow`,children:`Live demo`}),` · `,(0,l.jsx)(n.a,{href:`https://www.npmjs.com/package/retro-react`,rel:`nofollow`,children:`npm`}),` · `,(0,l.jsx)(n.a,{href:`https://github.com/retro-react/retro-react`,rel:`nofollow`,children:`GitHub`}),` · `,(0,l.jsx)(n.a,{href:`https://github.com/retro-react/retro-react/blob/main/CHANGELOG.md`,rel:`nofollow`,children:`Changelog`})]}),`
`,(0,l.jsx)(n.p,{children:`React components that look like Windows 95 and 98: windows, taskbar, menus, dialogs and form controls, typed and tree-shakable.`}),`
`,(0,l.jsx)(`img`,{src:`https://raw.githubusercontent.com/retro-react/retro-react/main/docs/images/hero.png`,alt:`A Windows 95 desktop drawn with retro-react: desktop icons, a My Computer window, Notepad with a menu bar, an open Start menu and the taskbar`,style:{width:`100%`,maxWidth:840,imageRendering:`pixelated`}}),`
`,(0,l.jsxs)(n.p,{children:[`Everything in that picture is a component from this package. The `,(0,l.jsx)(n.a,{href:`https://retro-react.github.io/retro-react/demo/`,rel:`nofollow`,children:`live demo`}),` is the same desktop running in your browser.`]}),`
`,(0,l.jsx)(n.h2,{id:`install`,children:`Install`}),`
`,(0,l.jsx)(i,{dark:!0,language:`bash`,code:`npm install retro-react`}),`
`,(0,l.jsx)(n.p,{children:`You need React 18 or 19. Emotion and Theme UI install with the package. You don't wrap your app in a provider and you don't import a stylesheet.`}),`
`,(0,l.jsx)(n.h2,{id:`a-first-window`,children:`A first window`}),`
`,(0,l.jsx)(i,{dark:!0,language:`tsx`,code:`import { Button, Window } from 'retro-react';

export default function App() {
return (
  <Window title="Welcome" sx={{ width: 280 }}>
    <p>Hello from 1995.</p>
    <Button>OK</Button>
  </Window>
);
}`}),`
`,(0,l.jsx)(n.p,{children:`Every component in the sidebar has a Docs page with its props, their defaults and live examples.`}),`
`,(0,l.jsx)(n.h2,{id:`what-is-in-the-box`,children:`What is in the box`}),`
`,(0,l.jsx)(n.h3,{id:`desktop-shell-and-windows`,children:`Desktop shell and windows`}),`
`,(0,l.jsxs)(n.p,{children:[(0,l.jsx)(n.a,{href:`?path=/docs/components-window--docs`,children:`Window`}),` has a title bar with minimise, maximise and close buttons, and can be dragged and resized. `,(0,l.jsx)(n.a,{href:`?path=/docs/components-windowmanager--docs`,children:`WindowManager`}),` keeps track of which windows are open, which one is active and how they stack. `,(0,l.jsx)(n.a,{href:`?path=/docs/components-taskbar--docs`,children:`Taskbar`}),` has a Start menu, a tray and a clock, and `,(0,l.jsx)(n.code,{children:`TaskbarWindowList`}),` draws a button for each managed window. `,(0,l.jsx)(n.a,{href:`?path=/docs/components-desktopicon--docs`,children:`DesktopIcon`}),` puts icons on the desktop. The `,(0,l.jsx)(n.a,{href:`?path=/story/components-taskbar--desktop`,children:`Taskbar desktop story`}),` puts them together.`]}),`
`,(0,l.jsx)(n.h3,{id:`menus-and-dialogs`,children:`Menus and dialogs`}),`
`,(0,l.jsxs)(n.p,{children:[(0,l.jsx)(n.a,{href:`?path=/docs/components-menubar--docs`,children:`Menubar`}),`, `,(0,l.jsx)(n.a,{href:`?path=/docs/components-menu--docs`,children:`Menu`}),` and `,(0,l.jsx)(n.a,{href:`?path=/docs/components-contextmenu--docs`,children:`ContextMenu`}),` support submenus, check marks, option marks, shortcuts and mnemonics, and work from the keyboard. `,(0,l.jsx)(n.a,{href:`?path=/docs/components-messagebox--docs`,children:`MessageBox`}),` has the four system icons and the usual button sets. `,(0,l.jsx)(n.code,{children:`Modal`}),`, `,(0,l.jsx)(n.code,{children:`Drawer`}),` and `,(0,l.jsx)(n.code,{children:`MessageBox`}),` trap focus while open and return it when they close.`]}),`
`,(0,l.jsx)(n.h3,{id:`form-controls`,children:`Form controls`}),`
`,(0,l.jsxs)(n.p,{children:[(0,l.jsx)(n.a,{href:`?path=/docs/components-button--docs`,children:`Button`}),`, toggle buttons, text fields, a number spinner, drop-down lists, check boxes, option buttons, a slider, a date picker and group boxes, in their normal, checked and disabled states. Most of them can be controlled, or left to keep their own state.`]}),`
`,(0,l.jsx)(n.h3,{id:`colour-schemes`,children:`Colour schemes`}),`
`,(0,l.jsxs)(n.p,{children:[`The 21 schemes from Display Properties are included, from Windows Standard to Brick, Rainy Day and the high contrast ones. Wrap any part of the app in `,(0,l.jsx)(n.code,{children:`ColorSchemeProvider`}),` to recolour it:`]}),`
`,(0,l.jsx)(i,{dark:!0,language:`tsx`,code:`import { ColorSchemeProvider, colorSchemes, Window } from 'retro-react';

<ColorSchemeProvider scheme={colorSchemes.brick}>
<Window title="Brick">...</Window>
</ColorSchemeProvider>;`}),`
`,(0,l.jsxs)(n.p,{children:[`See `,(0,l.jsx)(n.a,{href:`?path=/docs/overview-colour-schemes--docs`,children:`Colour schemes`}),`.`]}),`
`,(0,l.jsx)(n.h3,{id:`icons`,children:`Icons`}),`
`,(0,l.jsx)(n.p,{children:`81 pixel icons drawn for this project, at 16 pixels and 37 of them also at 32. They have their own entry point, so you only bundle the ones you import:`}),`
`,(0,l.jsx)(i,{dark:!0,language:`tsx`,code:`import { FolderIcon, SaveIcon } from 'retro-react/icons';

<FolderIcon size={32} title="Documents" />;`}),`
`,(0,l.jsxs)(n.p,{children:[`See `,(0,l.jsx)(n.a,{href:`?path=/docs/icons-guide--docs`,children:`Icons`}),`.`]}),`
`,(0,l.jsx)(n.h3,{id:`the-bitmap-font`,children:`The bitmap font`}),`
`,(0,l.jsx)(n.p,{children:`The components ask for the bitmap MS Sans Serif first and fall back to Tahoma. To get the bitmap font, import it once, anywhere in your app:`}),`
`,(0,l.jsx)(i,{dark:!0,language:`tsx`,code:`import 'retro-react/fonts.css';`}),`
`,(0,l.jsxs)(n.p,{children:[`The font is from `,(0,l.jsx)(n.a,{href:`https://github.com/jdan/98.css`,rel:`nofollow`,children:`98.css`}),` and is MIT licensed.`]}),`
`,(0,l.jsx)(n.h3,{id:`styling`,children:`Styling`}),`
`,(0,l.jsxs)(n.p,{children:[`Every component takes an `,(0,l.jsx)(n.code,{children:`sx`}),` prop and has two class names on its root, `,(0,l.jsx)(n.code,{children:`retro-ui`}),` and its own such as `,(0,l.jsx)(n.code,{children:`button-root`}),`. Colour names come from a theme you can replace with `,(0,l.jsx)(n.code,{children:`ThemeProvider`}),`. See `,(0,l.jsx)(n.a,{href:`?path=/docs/overview-global-styles--docs`,children:`Styling`}),`.`]}),`
`,(0,l.jsx)(n.h3,{id:`coding-agents`,children:`Coding agents`}),`
`,(0,l.jsxs)(n.p,{children:[`The package ships `,(0,l.jsx)(n.code,{children:`llms.txt`}),`, a list of every component with a one-line description, and `,(0,l.jsx)(n.code,{children:`llms-full.txt`}),`, which adds a props table and an example for each. Both are generated from the source at build time, so they match the version you installed. This site serves them at `,(0,l.jsx)(n.a,{href:`https://retro-react.github.io/retro-react/llms.txt`,rel:`nofollow`,children:`/llms.txt`}),` and `,(0,l.jsx)(n.a,{href:`https://retro-react.github.io/retro-react/llms-full.txt`,rel:`nofollow`,children:`/llms-full.txt`}),`.`]}),`
`,(0,l.jsx)(n.h2,{id:`how-the-sidebar-is-organised`,children:`How the sidebar is organised`}),`
`,(0,l.jsxs)(n.p,{children:[`The groups follow the parts of a Windows 95 program: the desktop shell, menus and dialogs, application chrome such as toolbars and status bars, form controls, data and feedback, and layout. Retro extras are period pieces from outside Windows, such as a CRT screen, WordArt and a pager. More components holds components that have no Windows 95 counterpart and are provided for convenience, drawn in the same style. `,(0,l.jsx)(n.a,{href:`?path=/story/overview-retro-components--components-overview`,children:`Components at a glance`}),` shows most of them on one page.`]}),`
`,(0,l.jsx)(n.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,l.jsx)(n.p,{children:`Menus, tabs, trees, list views and dialogs work from the keyboard and carry the ARIA roles of their patterns. Focus is drawn as a dotted rectangle. Anything animated stops when the system asks for reduced motion. Every story on this site is checked with axe in CI.`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,l.jsx)(n,{...e,children:(0,l.jsx)(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};