import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,t as r}from"./Group-eWdhwum2.js";import{n as i,t as a}from"./Chip-C4l43Sv7.js";var o,s,c,l,u,d;function f(){return(f=e((()=>{n(),i(),o=t(),s={title:`More components/Chip`,id:`components-chip`,component:a,argTypes:{color:{description:`Visual color token for the chip background and text.`,control:{type:`select`},options:[`primary`,`secondary`,`success`,`error`,`warn`,`greyscale`,`highlight`]},onClick:{description:`When provided, the chip becomes interactive (focusable, role="button", Enter/Space activate).`}}},c={args:{color:`greyscale`,children:`Active`}},l={render:()=>(0,o.jsxs)(r,{children:[(0,o.jsx)(a,{color:`primary`,children:`Primary`}),(0,o.jsx)(a,{color:`secondary`,children:`Secondary`}),(0,o.jsx)(a,{color:`success`,children:`Success`}),(0,o.jsx)(a,{color:`error`,children:`Error`}),(0,o.jsx)(a,{color:`warn`,children:`Warning`}),(0,o.jsx)(a,{color:`greyscale`,children:`Default`}),(0,o.jsx)(a,{color:`highlight`,children:`New`})]})},u={args:{color:`greyscale`,children:`Clickable Chip`,onClick:()=>{}}},d=[`Default`,`Variants`,`Clickable`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
	args: {
		color: 'greyscale',
		children: 'Active',
	},
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Group>
			<Chip color="primary">Primary</Chip>
			<Chip color="secondary">Secondary</Chip>
			<Chip color="success">Success</Chip>
			<Chip color="error">Error</Chip>
			<Chip color="warn">Warning</Chip>
			<Chip color="greyscale">Default</Chip>
			<Chip color="highlight">New</Chip>
		</Group>
	),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
	args: {
		color: 'greyscale',
		children: 'Clickable Chip',
		onClick: () => {},
	},
}`,...u.parameters?.docs?.source}}}})))()}f();export{u as Clickable,c as Default,l as Variants,d as __namedExportsOrder,s as default};