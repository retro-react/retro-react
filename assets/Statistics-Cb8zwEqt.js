import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n}from"./react-BtfgjVaL.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{a as i,c as a,o,s}from"./blocks-BOcJPiqc.js";function c(e){let n={h2:`h2`,...t(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(o,{title:`CSS/Statistics`}),`
`,(0,u.jsx)(n.h2,{id:`statistics-css`,children:`Statistics CSS`}),`
`,(0,u.jsx)(i,{children:`
Target these class names from the sx prop or from your own stylesheet.

| Class name                  | Description                                                       |
| --------------------------- | ----------------------------------------------------------------- |
| 'statistics-root'           | The root element of the Statistics component.                     |
| 'statistics-icon-container' | The container for the icon in the Statistics component.           |
| 'statistics-number'         | The element that displays the number in the Statistics component. |
| 'statistics-prefix'         | The prefix to the number in the Statistics component.             |
| 'statistics-suffix'         | The suffix to the number in the Statistics component.             |
| 'statistics-label'          | The label element of the Statistics component.                    |

`}),`
`,(0,u.jsx)(n.h2,{id:`examples`,children:`Examples`}),`
`,(0,u.jsx)(s,{dark:!0,language:`tsx`,code:`
<Statistics
sx={{
  '& .statistics-root': { backgroundColor: 'transparent' },
  '& .statistics-icon-container': { opacity: 0.5 },
  '& .statistics-number': { color: 'red' },
  '& .statistics-prefix': { fontWeight: 'bold' },
  '& .statistics-suffix': { fontWeight: 'bold' },
  '& .statistics-label': { textTransform: 'uppercase' },
}}
number={1234}
label="Users"
/>
  `})]})}function l(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,u.jsx)(n,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=r(),n(),a()})))()}d();export{l as default};