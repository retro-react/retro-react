import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n}from"./react-BtfgjVaL.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{a as i,c as a,o,s}from"./blocks-BOcJPiqc.js";function c(e){let n={h2:`h2`,...t(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(o,{title:`CSS/Switch`}),`
`,(0,u.jsx)(n.h2,{id:`switch-css`,children:`Switch CSS`}),`
`,(0,u.jsx)(i,{children:`
Target these class names from the sx prop or from your own stylesheet.

| Class name              | Description                                    |
| ----------------------- | ---------------------------------------------- |
| 'switch-root'           | The root element of the Switch component.      |
| 'switch-input'          | The checkbox input element inside the Switch.  |
| 'switch-rounded-slider' | The slider element with the "rounded" variant. |
| 'switch-square-slider'  | The slider element with the "square" variant.  |

`}),`
`,(0,u.jsx)(n.h2,{id:`examples`,children:`Examples`}),`
`,(0,u.jsx)(s,{dark:!0,language:`tsx`,code:`
<Switch
sx={{
  '& .switch-root': { backgroundColor: 'transparent' },
  '& .switch-input': { opacity: 0.5 },
  '& .switch-rounded-slider': { backgroundColor: 'red' },
}}
toggled={true}
onChange={(e) => console.log(e.target.checked)}
/>
  `})]})}function l(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,u.jsx)(n,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=r(),n(),a()})))()}d();export{l as default};