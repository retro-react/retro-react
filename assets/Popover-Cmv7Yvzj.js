import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n}from"./react-BtfgjVaL.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{a as i,c as a,o,s}from"./blocks-BOcJPiqc.js";function c(e){let n={h2:`h2`,...t(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(o,{title:`CSS/Popover`}),`
`,(0,u.jsx)(n.h2,{id:`popover-css`,children:`Popover CSS`}),`
`,(0,u.jsx)(i,{children:`
Target these class names from the sx prop or from your own stylesheet.

| Class name             | Description                              |
| ---------------------- | ---------------------------------------- |
| 'popover-button-root'  | The root element of the popover button.  |
| 'popover-content-root' | The root element of the popover content. |

`}),`
`,(0,u.jsx)(n.h2,{id:`examples`,children:`Examples`}),`
`,(0,u.jsx)(s,{dark:!0,language:`tsx`,code:`
  <Popover 
  sx={{
    '& .popover-button-root': {
      backgroundColor: 'red',
      color: 'blue',
    },
  }}
  >
<PopoverButton>
    Open Popover
  </PopoverButton>
  <PopoverContent>
    <Text
      sx={{
        textAlign: 'center',
        backgroundColor: 'white',
      }}
      variant="paragraph"
    >
      This is the content of the popover. You can click outside of the popover to close it.
    </Text>
  </PopoverContent>
</Popover>
`})]})}function l(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,u.jsx)(n,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=r(),n(),a()})))()}d();export{l as default};