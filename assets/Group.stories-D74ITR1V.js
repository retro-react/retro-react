import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,t as r}from"./Group-eWdhwum2.js";import{n as i,t as a}from"./Chip-C4l43Sv7.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),n(),o=t(),s={title:`Layout/Group`,id:`layout-group`,component:r,argTypes:{gap:{description:`CSS gap between children (any valid CSS length).`,control:{type:`text`}},direction:{description:`Flex direction for the group.`,control:{type:`radio`},options:[`row`,`column`]}}},c={args:{gap:`10px`,direction:`row`},render:e=>(0,o.jsxs)(r,{...e,children:[(0,o.jsx)(a,{color:`primary`,children:`Pizza`}),(0,o.jsx)(a,{color:`secondary`,children:`Sushi`}),(0,o.jsx)(a,{color:`success`,children:`Burgers`}),(0,o.jsx)(a,{color:`warn`,children:`Tacos`})]})},l={args:{gap:`8px`,direction:`column`},render:e=>(0,o.jsxs)(r,{...e,children:[(0,o.jsx)(a,{color:`primary`,children:`Step 1`}),(0,o.jsx)(a,{color:`primary`,children:`Step 2`}),(0,o.jsx)(a,{color:`primary`,children:`Step 3`})]})},u=[`Default`,`Column`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
	args: { gap: '10px', direction: 'row' },
	render: (args) => (
		<Group {...args}>
			<Chip color="primary">Pizza</Chip>
			<Chip color="secondary">Sushi</Chip>
			<Chip color="success">Burgers</Chip>
			<Chip color="warn">Tacos</Chip>
		</Group>
	),
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
	args: { gap: '8px', direction: 'column' },
	render: (args) => (
		<Group {...args}>
			<Chip color="primary">Step 1</Chip>
			<Chip color="primary">Step 2</Chip>
			<Chip color="primary">Step 3</Chip>
		</Group>
	),
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Column,c as Default,u as __namedExportsOrder,s as default};