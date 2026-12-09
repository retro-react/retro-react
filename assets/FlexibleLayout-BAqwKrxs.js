import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n}from"./react-BtfgjVaL.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{a as i,c as a,o,s}from"./blocks-BOcJPiqc.js";function c(e){let n={h2:`h2`,...t(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(o,{title:`CSS/FlexibleLayout`}),`
`,(0,u.jsx)(n.h2,{id:`flexiblelayout-css`,children:`FlexibleLayout CSS`}),`
`,(0,u.jsx)(i,{children:`
Target these class names from the sx prop or from your own stylesheet.

| Class name                      | Description                             |
| ------------------------------- | --------------------------------------- |
| 'flexible-layout-root'          | The root element of the FlexibleLayout. |
| 'flexible-layout-header'        | The header section.                     |
| 'flexible-layout-footer'        | The footer section.                     |
| 'flexible-layout-sidebar-left'  | The left sidebar section.               |
| 'flexible-layout-sidebar-right' | The right sidebar section.              |
| 'flexible-layout-main-content'  | The main content section.               |
| 'flexible-layout-child-cell'    | Common class for child elements.        |

`}),`
`,(0,u.jsx)(n.h2,{id:`examples`,children:`Examples`}),`
`,(0,u.jsx)(s,{dark:!0,language:`tsx`,code:`
  <FlexibleLayout
    sx={{
      '& .flexible-layout-header': {
        backgroundColor: 'red',
      },
      '& .flexible-layout-footer': {
        backgroundColor: 'blue',
      },
    }}
  >
    <LayoutHeader>
      Header
    </LayoutHeader>
    <LayoutMain>
      Main Content
    </LayoutMain>
    <LayoutFooter>
      Footer
    </LayoutFooter>
  </FlexibleLayout>
`})]})}function l(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,u.jsx)(n,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=r(),n(),a()})))()}d();export{l as default};