import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-hcWY2Y2d.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,t as a}from"./Button-bwgY7iBi.js";import{i as o,n as s}from"./Menu-DWM7mSBG.js";import{n as c,t as l}from"./ContextMenu-EK6qQNSx.js";var u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),i(),o(),c(),u=r(),t(),{action:d}=__STORYBOOK_MODULE_ACTIONS__,f=d(`pick`),p={title:`Components/ContextMenu`,component:l,parameters:{layout:`fullscreen`},args:{menu:[(0,u.jsx)(s,{onClick:()=>f(`Arrange Icons`),children:`Arrange Icons`},`arrange`),(0,u.jsx)(s,{onClick:()=>f(`Line up Icons`),children:`Line up Icons`},`line-up`),(0,u.jsx)(s,{disabled:!0,children:`Paste`},`paste`),(0,u.jsx)(s,{onClick:()=>f(`New`),children:`New`},`new`),(0,u.jsx)(s,{onClick:()=>f(`Properties`),children:`Properties`},`properties`)],onOpenChange:d(`onOpenChange`)}},m={minHeight:320,padding:16,background:`#008080`,color:`#ffffff`,fontFamily:`'MS Sans Serif', Tahoma, sans-serif`,fontSize:11},h={args:{tabIndex:0,"aria-label":`Desktop`},render:e=>(0,u.jsx)(l,{...e,style:m,children:`Right click anywhere on the desktop, or focus it and press Shift+F10.`})},g={render:e=>(0,u.jsx)(`div`,{style:{padding:16,background:`#c0c0c0`,minHeight:240},children:(0,u.jsx)(l,{...e,style:{display:`inline-block`},children:(0,u.jsx)(a,{variant:`secondary`,type:`button`,children:`My Computer`})})})},_={render:e=>(0,u.jsx)(`div`,{style:{...m,display:`flex`,justifyContent:`flex-end`},children:(0,u.jsx)(l,{...e,tabIndex:0,"aria-label":`Tray`,style:{alignSelf:`flex-end`,marginTop:260,padding:8},children:`Right click here: the menu opens up and to the left.`})})},v={args:{disabled:!0},render:e=>(0,u.jsx)(l,{...e,style:m,children:`Disabled: the browser menu appears instead.`})},y=[`Default`,`OnAButton`,`NearTheEdge`,`Disabled`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
	args: { tabIndex: 0, 'aria-label': 'Desktop' },
	render: (args) => (
		<ContextMenu {...args} style={desktop}>
			Right click anywhere on the desktop, or focus it and press Shift+F10.
		</ContextMenu>
	),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
	render: (args) => (
		<div style={{ padding: 16, background: '#c0c0c0', minHeight: 240 }}>
			<ContextMenu {...args} style={{ display: 'inline-block' }}>
				<Button variant="secondary" type="button">
					My Computer
				</Button>
			</ContextMenu>
		</div>
	),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
	render: (args) => (
		<div style={{ ...desktop, display: 'flex', justifyContent: 'flex-end' }}>
			<ContextMenu
				{...args}
				tabIndex={0}
				aria-label="Tray"
				style={{ alignSelf: 'flex-end', marginTop: 260, padding: 8 }}
			>
				Right click here: the menu opens up and to the left.
			</ContextMenu>
		</div>
	),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	args: { disabled: true },
	render: (args) => (
		<ContextMenu {...args} style={desktop}>
			Disabled: the browser menu appears instead.
		</ContextMenu>
	),
}`,...v.parameters?.docs?.source}}}})))()}b();export{h as Default,v as Disabled,_ as NearTheEdge,g as OnAButton,y as __namedExportsOrder,p as default};