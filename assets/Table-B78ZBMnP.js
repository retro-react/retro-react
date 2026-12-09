import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n}from"./react-BtfgjVaL.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{a as i,c as a,o,s}from"./blocks-BOcJPiqc.js";function c(e){let n={h2:`h2`,...t(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(o,{title:`CSS/Table`}),`
`,(0,u.jsx)(n.h2,{id:`table-css`,children:`Table CSS`}),`
`,(0,u.jsx)(i,{children:`
Target these class names from the sx prop or from your own stylesheet.

| Class name                | Description                                    |
| ------------------------- | ---------------------------------------------- |
| 'table-wrapper'           | The outermost wrapper of the Table component.  |
| 'table-root'              | The root element of the Table component.       |
| 'retro-table-header'      | The container for the table headers.           |
| 'retro-table-header-cell' | Each individual cell of the table header.      |
| 'retro-table-row'         | Each row of the table in table body.           |
| 'retro-table-cell'        | Each individual cell within a table body row.  |
| 'table-pagination'        | The container for the pagination controls.     |
| 'retro-pagination-button' | The buttons used to navigate through pages.    |
| 'retro-pagination-arrow'  | The arrow icons within the pagination buttons. |

`}),`
`,(0,u.jsx)(n.h2,{id:`examples`,children:`Examples`}),`
`,(0,u.jsx)(s,{dark:!0,language:`tsx`,code:`
<Table
sx={{
  '& .table-wrapper': { maxHeight: '500px' },
  '& .table-root': { backgroundColor: 'transparent' },
  '& .retro-table-header': { fontWeight: 'bold' },
  '& .retro-table-header-cell': { color: 'red' },
  '& .retro-table-row': { borderBottom: '1px solid black' },
  '& .retro-table-cell': { padding: '0.5rem' },
  '& .table-pagination': { backgroundColor: 'gray' },
  '& .retro-pagination-button': { opacity: 0.5 },
  '& .retro-pagination-arrow': { transform: 'rotate(180deg)' },
}}
headers={['Name', 'Age', 'Location']}
data={[['John Doe', 30, 'NYC'], ['Jane Doe', 28, 'LA']]}
/>
  `})]})}function l(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,u.jsx)(n,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=r(),n(),a()})))()}d();export{l as default};