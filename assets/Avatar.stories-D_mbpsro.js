import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,t as r}from"./Badge-DcDfETxW.js";import{n as i,t as a}from"./Group-eWdhwum2.js";import{n as o,t as s}from"./Avatar-C-twa7sm.js";var c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),i(),o(),c=t(),l={title:`More components/Avatar`,id:`components-avatar`,component:s,argTypes:{color:{control:{type:`select`},options:[`primary`,`secondary`,`success`,`error`,`warn`,`greyscale`,`greyscale-dark`],description:`Background color used when no image is loaded.`},size:{control:{type:`radio`},options:[`small`,`medium`,`large`],description:`Size of the avatar.`},variant:{control:{type:`radio`},options:[`circle`,`square`],description:`Shape of the avatar.`},rounded:{control:`boolean`,description:`Applies extra rounding (mainly visible on square variant).`},src:{control:`text`,description:`Image URL. Falls back to children (initials) on error or if omitted.`},children:{control:`text`,description:`Fallback initials shown when no image is available.`}}},u=e=>(0,c.jsx)(s,{...e}),d=u.bind({}),d.args={children:`AB`,color:`primary`,size:`medium`,variant:`square`,src:`https://i.pravatar.cc/300`},f=u.bind({}),f.args={children:`AB`,color:`primary`,size:`medium`,variant:`square`},p=()=>(0,c.jsxs)(a,{children:[(0,c.jsx)(s,{size:`small`,children:`SM`}),(0,c.jsx)(s,{size:`medium`,children:`MD`}),(0,c.jsx)(s,{size:`large`,children:`LG`})]}),m=()=>{let e=()=>`https://i.pravatar.cc/300?random=${Math.random()}`;return(0,c.jsxs)(a,{children:[(0,c.jsx)(s,{color:`primary`,src:e()}),(0,c.jsx)(s,{color:`secondary`,src:e()}),(0,c.jsx)(s,{color:`success`,src:e()}),(0,c.jsx)(s,{color:`error`,src:e()}),(0,c.jsx)(s,{color:`warn`,src:e()})]})},h=()=>(0,c.jsx)(r,{badgeContent:5,color:`secondary`,children:(0,c.jsx)(s,{color:`primary`,children:`AB`})}),g=()=>(0,c.jsxs)(a,{children:[(0,c.jsx)(s,{color:`primary`,children:`PR`}),(0,c.jsx)(s,{color:`secondary`,children:`SE`}),(0,c.jsx)(s,{color:`success`,children:`SU`}),(0,c.jsx)(s,{color:`error`,children:`ER`}),(0,c.jsx)(s,{color:`warn`,children:`WA`}),(0,c.jsx)(s,{color:`greyscale`,children:`GR`}),(0,c.jsx)(s,{color:`greyscale-dark`,children:`GD`})]}),_=()=>(0,c.jsxs)(a,{children:[(0,c.jsx)(s,{variant:`square`,children:`SQ`}),(0,c.jsx)(s,{variant:`square`,rounded:!0,children:`RO`})]}),v=[`Default`,`Initials`,`Sizes`,`Grouped`,`WithBadge`,`Colors`,`Square`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`(args) => <Avatar {...args} />`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`(args) => <Avatar {...args} />`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => (
	<Group>
		<Avatar size="small">SM</Avatar>
		<Avatar size="medium">MD</Avatar>
		<Avatar size="large">LG</Avatar>
	</Group>
)`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
	const randomImage = () => \`https://i.pravatar.cc/300?random=\${Math.random()}\`;
	return (
		<Group>
			<Avatar color="primary" src={randomImage()} />
			<Avatar color="secondary" src={randomImage()} />
			<Avatar color="success" src={randomImage()} />
			<Avatar color="error" src={randomImage()} />
			<Avatar color="warn" src={randomImage()} />
		</Group>
	);
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => (
	<Badge badgeContent={5} color="secondary">
		<Avatar color="primary">AB</Avatar>
	</Badge>
)`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => (
	<Group>
		<Avatar color="primary">PR</Avatar>
		<Avatar color="secondary">SE</Avatar>
		<Avatar color="success">SU</Avatar>
		<Avatar color="error">ER</Avatar>
		<Avatar color="warn">WA</Avatar>
		<Avatar color="greyscale">GR</Avatar>
		<Avatar color="greyscale-dark">GD</Avatar>
	</Group>
)`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`() => (
	<Group>
		<Avatar variant="square">SQ</Avatar>
		<Avatar variant="square" rounded>
			RO
		</Avatar>
	</Group>
)`,..._.parameters?.docs?.source}}}})))()}y();export{g as Colors,d as Default,m as Grouped,f as Initials,p as Sizes,_ as Square,h as WithBadge,v as __namedExportsOrder,l as default};