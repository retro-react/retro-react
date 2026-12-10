import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Dh0sGHMO.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{a as i,t as a}from"./getColorScheme-BUj_cEWT.js";import{n as o,t as s}from"./Text-CrqeenS6.js";import{n as c,t as l}from"./Button-Cr4Cl1H7.js";import{n as u,t as d}from"./Modal-JGHdNKlm.js";var f=t({Default:()=>_,LongContent:()=>y,NoBackdrop:()=>v,__namedExportsOrder:()=>b,default:()=>h}),p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{p=n(),c(),o(),i(),u(),m=r(),h={title:`Menus and dialogs/Modal`,id:`components-modal`,component:d,argTypes:{color:{control:{type:`select`},options:[...a,`greyscale`],description:`Color token applied to the title bar.`},title:{control:{type:`text`},description:`Title rendered in the Windows 95 style title bar.`},backdrop:{description:`When true, an invisible layer behind the modal blocks clicks on the page and closes the modal when clicked.`},open:{control:{disable:!0}},onClose:{control:{disable:!0}}}},g=e=>{let[t,n]=(0,p.useState)(!1);return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(l,{onClick:()=>n(!0),children:`Open modal`}),(0,m.jsx)(d,{...e,open:t,onClose:()=>n(!1)})]})},_={args:{title:`Confirm action`,backdrop:!0,color:`primary`,children:(0,m.jsx)(s,{variant:`body1`,color:`black`,children:`Are you sure you want to continue? Press Escape or click the close button to dismiss.`})},render:e=>(0,m.jsx)(g,{...e})},v={args:{title:`Information`,backdrop:!1,color:`secondary`,children:(0,m.jsx)(s,{variant:`body1`,color:`black`,children:`This modal has no backdrop, so the page behind it stays clickable.`})},render:e=>(0,m.jsx)(g,{...e})},y={args:{title:`Release notes`,backdrop:!0,color:`success`,children:(0,m.jsxs)(`div`,{children:[(0,m.jsx)(s,{variant:`body1`,color:`black`,children:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`}),(0,m.jsx)(`br`,{}),(0,m.jsx)(s,{variant:`body1`,color:`black`,children:`Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.`}),(0,m.jsx)(`br`,{}),(0,m.jsx)(s,{variant:`body1`,color:`black`,children:`Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`})]})},render:e=>(0,m.jsx)(g,{...e})},b=[`Default`,`NoBackdrop`,`LongContent`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}}})))()}export{x as n,f as t};