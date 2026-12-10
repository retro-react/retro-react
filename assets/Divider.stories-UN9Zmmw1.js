import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,t as r}from"./theme-ui-components.esm-BGuP0Z8X.js";import{n as i,t as a}from"./Divider-v74ytYqt.js";var o,s,c,l,u,d;function f(){return(f=e((()=>{n(),i(),o=t(),s={title:`Layout/Divider`,id:`components-divider`,component:a,argTypes:{color:{description:"Gradient or solid color token. Pass `rainbow` for the multi-stop gradient."},orientation:{control:{type:`radio`},options:[`horizontal`,`vertical`],description:`Layout axis of the divider.`},flexItem:{description:`Set to true when used as a child of a flex container so the divider stretches to fill the cross axis.`}}},c={args:{orientation:`horizontal`},render:e=>(0,o.jsxs)(`div`,{children:[(0,o.jsx)(`p`,{children:`Section one, introductory copy.`}),(0,o.jsx)(a,{...e}),(0,o.jsx)(`p`,{children:`Section two, more content below.`})]})},l={args:{orientation:`vertical`,flexItem:!0},render:e=>(0,o.jsxs)(r,{sx:{height:120,alignItems:`center`},children:[(0,o.jsx)(`div`,{style:{padding:16},children:`Left`}),(0,o.jsx)(a,{...e}),(0,o.jsx)(`div`,{style:{padding:16},children:`Right`})]})},u={args:{color:`rainbow`,orientation:`horizontal`},render:e=>(0,o.jsxs)(`div`,{children:[(0,o.jsx)(`p`,{children:`Section one, introductory copy.`}),(0,o.jsx)(a,{...e}),(0,o.jsx)(`p`,{children:`Section two, more content below.`})]})},d=[`Default`,`Vertical`,`Rainbow`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
	args: {
		orientation: 'horizontal',
	},
	render: (args) => (
		<div>
			<p>Section one, introductory copy.</p>
			<Divider {...args} />
			<p>Section two, more content below.</p>
		</div>
	),
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
	args: {
		orientation: 'vertical',
		flexItem: true,
	},
	render: (args) => (
		<Flex sx={{ height: 120, alignItems: 'center' }}>
			<div style={{ padding: 16 }}>Left</div>
			<Divider {...args} />
			<div style={{ padding: 16 }}>Right</div>
		</Flex>
	),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
	args: {
		color: 'rainbow',
		orientation: 'horizontal',
	},
	render: (args) => (
		<div>
			<p>Section one, introductory copy.</p>
			<Divider {...args} />
			<p>Section two, more content below.</p>
		</div>
	),
}`,...u.parameters?.docs?.source}}}})))()}f();export{c as Default,u as Rainbow,l as Vertical,d as __namedExportsOrder,s as default};