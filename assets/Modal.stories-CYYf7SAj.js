import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./Text-JBIhlq62.js";import{r as a,t as o}from"./getColorScheme-BhD-yfZJ.js";import{n as s,t as c}from"./Button-bwgY7iBi.js";import{n as l,t as u}from"./Modal-DeiOa7vl.js";var d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{d=t(),s(),r(),a(),l(),f=n(),p={title:`Components/Modal`,component:u,argTypes:{color:{control:{type:`select`},options:[...o,`greyscale`],description:`Color token applied to the title bar.`},title:{control:{type:`text`},description:`Title rendered in the Windows 95 style title bar.`},backdrop:{description:`When true, an invisible layer behind the modal blocks clicks on the page and closes the modal when clicked.`},open:{control:{disable:!0}},onClose:{control:{disable:!0}}}},m=e=>{let[t,n]=(0,d.useState)(!1);return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(c,{onClick:()=>n(!0),children:`Open modal`}),(0,f.jsx)(u,{...e,open:t,onClose:()=>n(!1)})]})},h={args:{title:`Confirm action`,backdrop:!0,color:`primary`,children:(0,f.jsx)(i,{variant:`body1`,color:`black`,children:`Are you sure you want to continue? Press Escape or click the close button to dismiss.`})},render:e=>(0,f.jsx)(m,{...e})},g={args:{title:`Information`,backdrop:!1,color:`secondary`,children:(0,f.jsx)(i,{variant:`body1`,color:`black`,children:`This modal has no backdrop, so the page behind it stays clickable.`})},render:e=>(0,f.jsx)(m,{...e})},_={args:{title:`Release notes`,backdrop:!0,color:`success`,children:(0,f.jsxs)(`div`,{children:[(0,f.jsx)(i,{variant:`body1`,color:`black`,children:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`}),(0,f.jsx)(`br`,{}),(0,f.jsx)(i,{variant:`body1`,color:`black`,children:`Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.`}),(0,f.jsx)(`br`,{}),(0,f.jsx)(i,{variant:`body1`,color:`black`,children:`Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`})]})},render:e=>(0,f.jsx)(m,{...e})},v=[`Default`,`NoBackdrop`,`LongContent`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
	args: {
		title: 'Confirm action',
		backdrop: true,
		color: 'primary',
		children: (
			<Text variant="body1" color="black">
				Are you sure you want to continue? Press Escape or click the close
				button to dismiss.
			</Text>
		),
	},
	render: (args) => <ModalDemo {...args} />,
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
	args: {
		title: 'Information',
		backdrop: false,
		color: 'secondary',
		children: (
			<Text variant="body1" color="black">
				This modal has no backdrop, so the page behind it stays clickable.
			</Text>
		),
	},
	render: (args) => <ModalDemo {...args} />,
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
	args: {
		title: 'Release notes',
		backdrop: true,
		color: 'success',
		children: (
			<div>
				<Text variant="body1" color="black">
					Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
					eiusmod tempor incididunt ut labore et dolore magna aliqua.
				</Text>
				<br />
				<Text variant="body1" color="black">
					Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
					nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
					reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
					pariatur.
				</Text>
				<br />
				<Text variant="body1" color="black">
					Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
					officia deserunt mollit anim id est laborum.
				</Text>
			</div>
		),
	},
	render: (args) => <ModalDemo {...args} />,
}`,..._.parameters?.docs?.source}}}})))()}y();export{h as Default,_ as LongContent,g as NoBackdrop,v as __namedExportsOrder,p as default};