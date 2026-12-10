import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,t as r}from"./Button-Cr4Cl1H7.js";import{n as i,t as a}from"./Tooltip-DbkyE4ny.js";var o,s,c,l,u,d;function f(){return(f=e((()=>{n(),i(),o=t(),s={title:`Menus and dialogs/Tooltip`,id:`components-tooltip`,component:a,argTypes:{variant:{control:`inline-radio`,options:[`default`,`help`,`warning`,`info`],description:`Visual theme of the tooltip bubble.`},position:{control:`inline-radio`,options:[`top`,`bottom`,`left`,`right`],description:`Preferred position relative to the trigger. Will flip automatically if there is no room.`},delay:{control:{type:`number`,min:0,max:2e3,step:100},description:`Milliseconds before the tooltip appears on hover/focus.`},label:{description:`Text shown inside the tooltip bubble.`},children:{control:!1}}},c={args:{label:`Save the current document (Ctrl+S)`,variant:`default`,position:`top`,delay:100},render:e=>(0,o.jsx)(`div`,{style:{padding:80,display:`flex`,justifyContent:`center`},children:(0,o.jsx)(a,{...e,children:(0,o.jsx)(r,{children:`Save`})})})},l={render:()=>(0,o.jsxs)(`div`,{style:{padding:80,display:`flex`,gap:32,justifyContent:`center`},children:[(0,o.jsx)(a,{label:`Default help bubble`,variant:`default`,delay:100,children:(0,o.jsx)(r,{size:`small`,children:`Default`})}),(0,o.jsx)(a,{label:`Need assistance?`,variant:`help`,delay:100,children:(0,o.jsx)(r,{size:`small`,children:`Help`})}),(0,o.jsx)(a,{label:`This action cannot be undone`,variant:`warning`,delay:100,children:(0,o.jsx)(r,{size:`small`,children:`Warning`})}),(0,o.jsx)(a,{label:`Additional information`,variant:`info`,delay:100,children:(0,o.jsx)(r,{size:`small`,children:`Info`})})]})},u={render:()=>(0,o.jsxs)(`div`,{style:{padding:96,display:`grid`,gridTemplateColumns:`repeat(2, 1fr)`,gap:48,justifyItems:`center`},children:[(0,o.jsx)(a,{label:`Tooltip on top`,position:`top`,delay:100,children:(0,o.jsx)(r,{children:`Top`})}),(0,o.jsx)(a,{label:`Tooltip on right`,position:`right`,delay:100,children:(0,o.jsx)(r,{children:`Right`})}),(0,o.jsx)(a,{label:`Tooltip on bottom`,position:`bottom`,delay:100,children:(0,o.jsx)(r,{children:`Bottom`})}),(0,o.jsx)(a,{label:`Tooltip on left`,position:`left`,delay:100,children:(0,o.jsx)(r,{children:`Left`})})]})},d=[`Default`,`Variants`,`Positions`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
	args: {
		label: 'Save the current document (Ctrl+S)',
		variant: 'default',
		position: 'top',
		delay: 100,
	},
	render: (args) => (
		<div style={{ padding: 80, display: 'flex', justifyContent: 'center' }}>
			<Tooltip {...args}>
				<Button>Save</Button>
			</Tooltip>
		</div>
	),
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div
			style={{
				padding: 80,
				display: 'flex',
				gap: 32,
				justifyContent: 'center',
			}}
		>
			<Tooltip label="Default help bubble" variant="default" delay={100}>
				<Button size="small">Default</Button>
			</Tooltip>
			<Tooltip label="Need assistance?" variant="help" delay={100}>
				<Button size="small">Help</Button>
			</Tooltip>
			<Tooltip
				label="This action cannot be undone"
				variant="warning"
				delay={100}
			>
				<Button size="small">Warning</Button>
			</Tooltip>
			<Tooltip label="Additional information" variant="info" delay={100}>
				<Button size="small">Info</Button>
			</Tooltip>
		</div>
	),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div
			style={{
				padding: 96,
				display: 'grid',
				gridTemplateColumns: 'repeat(2, 1fr)',
				gap: 48,
				justifyItems: 'center',
			}}
		>
			<Tooltip label="Tooltip on top" position="top" delay={100}>
				<Button>Top</Button>
			</Tooltip>
			<Tooltip label="Tooltip on right" position="right" delay={100}>
				<Button>Right</Button>
			</Tooltip>
			<Tooltip label="Tooltip on bottom" position="bottom" delay={100}>
				<Button>Bottom</Button>
			</Tooltip>
			<Tooltip label="Tooltip on left" position="left" delay={100}>
				<Button>Left</Button>
			</Tooltip>
		</div>
	),
}`,...u.parameters?.docs?.source}}}})))()}f();export{c as Default,u as Positions,l as Variants,d as __namedExportsOrder,s as default};