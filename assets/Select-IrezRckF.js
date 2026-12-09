import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n}from"./react-BtfgjVaL.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{a as i,c as a,o,s}from"./blocks-BOcJPiqc.js";function c(e){let n={h2:`h2`,...t(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(o,{title:`CSS/Select`}),`
`,(0,u.jsx)(n.h2,{id:`select-css`,children:`Select CSS`}),`
`,(0,u.jsx)(i,{children:`
Target these class names from the sx prop or from your own stylesheet.

| Class name            | Description                          |
| --------------------- | ------------------------------------ |
| 'select-root'         | The root element of the select       |
| 'select-label'        | The label element of the select      |
| 'select-input'        | The input element of the select      |
| 'select-clear-button' | The button that clears the selection |
| 'select-error'        | The error message below the select   |

`}),`
`,(0,u.jsx)(n.h2,{id:`examples`,children:`Examples`}),`
`,(0,u.jsx)(s,{dark:!0,language:`tsx`,code:`
  <Select 
  sx={{
    '& .select-input': {
      backgroundColor: 'red',
      color: 'blue',
    },
  }}
  >
  ...
</Select>
`})]})}function l(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,u.jsx)(n,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=r(),n(),a()})))()}d();export{l as default};