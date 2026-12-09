import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n}from"./react-BtfgjVaL.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{a as i,c as a,o,s}from"./blocks-BOcJPiqc.js";function c(e){let n={h2:`h2`,...t(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(o,{title:`CSS/Tree`}),`
`,(0,u.jsx)(n.h2,{id:`tree-css`,children:`Tree CSS`}),`
`,(0,u.jsx)(i,{children:`
Target these class names from the sx prop or from your own stylesheet.

| Class name            | Description                                       |
| --------------------- | ------------------------------------------------- |
| 'tree-root'           | The root element of the tree.                     |
| 'tree-node'           | The tree node element.                            |
| 'tree-node-label'     | The label element of the tree node.               |
| 'tree-node-content'   | The content element of the tree node.             |
| 'tree-node-container' | The container element of the tree node.           |
| 'tree-node-children'  | The children container element of the tree node.  |
| 'tree-expanded'       | The expanded state class for tree node container. |

`}),`
`,(0,u.jsx)(n.h2,{id:`examples`,children:`Examples`}),`
`,(0,u.jsx)(s,{dark:!0,language:`tsx`,code:`<Tree 
data={[ { label: 'Parent 1', content: <Text variant="paragraph">This is some content</Text>,  children: [...], }, ]} 
sx={{ 
  '& .tree-node-label': { color: 'blue', fontSize: '1.2rem', }, 
  '& .tree-node-content': { backgroundColor: 'red', }, 
  }} 
/>`})]})}function l(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,u.jsx)(n,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=r(),n(),a()})))()}d();export{l as default};