import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,t as r}from"./Badge-DcDfETxW.js";var i,a,o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),i=t(),a={title:`More components/Badge`,id:`components-badge`,component:r,argTypes:{color:{control:{type:`select`},options:[`primary`,`secondary`,`success`,`error`,`warn`,`highlight`],description:`Color of the badge dot.`},size:{control:{type:`radio`},options:[`small`,`medium`,`large`],description:`Size of the badge.`},badgeContent:{control:`text`,description:"Text or number rendered inside the badge. Hidden when 0/null/undefined unless `showZero` is true."},pulse:{control:`boolean`,description:`Animates the badge with a pulsing effect.`},showZero:{control:`boolean`,description:`Renders the badge even when the numeric content is 0.`}}},o=()=>(0,i.jsx)(`div`,{style:{display:`grid`,placeItems:`center`,width:80,height:80,border:`1px solid #808080`,background:`#c0c0c0`},children:`Inbox`}),s=e=>(0,i.jsx)(r,{...e,children:(0,i.jsx)(o,{})}),c=s.bind({}),c.args={color:`primary`,badgeContent:12,size:`medium`},l=s.bind({}),l.args={color:`highlight`,badgeContent:`NEW`,size:`medium`},u=s.bind({}),u.args={color:`error`,badgeContent:3,pulse:!0,size:`medium`},d=()=>(0,i.jsxs)(`div`,{style:{display:`flex`,gap:32},children:[(0,i.jsx)(r,{badgeContent:4,size:`small`,children:(0,i.jsx)(o,{})}),(0,i.jsx)(r,{badgeContent:4,size:`medium`,children:(0,i.jsx)(o,{})}),(0,i.jsx)(r,{badgeContent:4,size:`large`,children:(0,i.jsx)(o,{})})]}),f=()=>(0,i.jsxs)(`div`,{style:{display:`flex`,gap:32},children:[(0,i.jsx)(r,{badgeContent:0,children:(0,i.jsx)(o,{})}),(0,i.jsx)(r,{badgeContent:0,showZero:!0,children:(0,i.jsx)(o,{})})]}),f.parameters={docs:{description:{story:"A count of 0 hides the badge (left) unless `showZero` is set (right)."}}},p=[`Default`,`TextContent`,`Pulse`,`Sizes`,`ShowZero`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`(args) => (
	<Badge {...args}>
		<Anchor />
	</Badge>
)`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`(args) => (
	<Badge {...args}>
		<Anchor />
	</Badge>
)`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`(args) => (
	<Badge {...args}>
		<Anchor />
	</Badge>
)`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => (
	<div style={{ display: 'flex', gap: 32 }}>
		<Badge badgeContent={4} size="small">
			<Anchor />
		</Badge>
		<Badge badgeContent={4} size="medium">
			<Anchor />
		</Badge>
		<Badge badgeContent={4} size="large">
			<Anchor />
		</Badge>
	</div>
)`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`() => (
	<div style={{ display: 'flex', gap: 32 }}>
		<Badge badgeContent={0}>
			<Anchor />
		</Badge>
		<Badge badgeContent={0} showZero>
			<Anchor />
		</Badge>
	</div>
)`,...f.parameters?.docs?.source}}}})))()}m();export{c as Default,u as Pulse,f as ShowZero,d as Sizes,l as TextContent,p as __namedExportsOrder,a as default};