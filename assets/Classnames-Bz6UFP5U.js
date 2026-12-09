import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n}from"./react-BtfgjVaL.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{c as i,o as a,s as o}from"./blocks-BOcJPiqc.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(a,{title:`CSS/General`}),`
`,(0,l.jsx)(n.h1,{id:`class-names-and-custom-css`,children:`Class names and custom CSS`}),`
`,(0,l.jsx)(n.p,{children:`Every component renders with two stable class hooks:`}),`
`,(0,l.jsxs)(n.ul,{children:[`
`,(0,l.jsxs)(n.li,{children:[(0,l.jsx)(n.code,{children:`retro-ui`}),` is present on every component in the library.`]}),`
`,(0,l.jsxs)(n.li,{children:[(0,l.jsx)(n.code,{children:`<component>-root`}),` is specific to each component (`,(0,l.jsx)(n.code,{children:`button-root`}),`, `,(0,l.jsx)(n.code,{children:`card-root`}),`, `,(0,l.jsx)(n.code,{children:`modal-root`}),`, and so on).`]}),`
`]}),`
`,(0,l.jsx)(n.p,{children:`You can target either from any stylesheet to restyle the whole library at once, or just one component.`}),`
`,(0,l.jsx)(n.h2,{id:`restyle-everything`,children:`Restyle everything`}),`
`,(0,l.jsx)(o,{dark:!0,language:`css`,code:`.retro-ui {
font-family: 'Perfect DOS VGA 437', 'Courier New', monospace !important;
}`}),`
`,(0,l.jsx)(n.h2,{id:`target-a-specific-component`,children:`Target a specific component`}),`
`,(0,l.jsx)(o,{dark:!0,language:`css`,code:`.button-root {
letter-spacing: 0.5px;
}

.card-root {
max-width: 480px;
}`}),`
`,(0,l.jsxs)(n.h2,{id:`per-instance-overrides-with-sx`,children:[`Per-instance overrides with `,(0,l.jsx)(n.code,{children:`sx`})]}),`
`,(0,l.jsxs)(n.p,{children:[`For one-off changes, the `,(0,l.jsx)(n.code,{children:`sx`}),` prop is usually cleaner. It accepts standard CSS in object form and has access to the theme:`]}),`
`,(0,l.jsx)(o,{dark:!0,language:`tsx`,code:`import { Button } from 'retro-react';

<Button
variant="outline"
sx={{
	minWidth: 160,
	'&:hover': { backgroundColor: '#ffe1e1' },
}}
>
Custom hover
</Button>`}),`
`,(0,l.jsxs)(n.p,{children:[`Each component's docs page lists any additional class names it exposes for child elements (for example `,(0,l.jsx)(n.code,{children:`card-header`}),`, `,(0,l.jsx)(n.code,{children:`modal-close-button`}),`).`]})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,l.jsx)(n,{...e,children:(0,l.jsx)(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),i()})))()}u();export{c as default};