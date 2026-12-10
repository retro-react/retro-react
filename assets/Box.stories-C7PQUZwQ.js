import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,t as r}from"./Text-CrqeenS6.js";import{n as i,t as a}from"./Box-BXSie0hq.js";var o,s,c,l,u,d,f;function p(){return(p=e((()=>{n(),i(),o=t(),s={title:`Layout/Box`,id:`components-box`,component:a,argTypes:{variant:{control:{type:`radio`},options:[`raised`,`sunken`,`flat`,`panel`],description:"Border treatment: `panel` (face color + subtle border), `raised` (3D outset), `sunken` (3D inset), `flat` (single border)."},children:{control:!1}}},c=e=>(0,o.jsx)(a,{...e,children:(0,o.jsx)(r,{children:`A Windows-style container box. Put any content inside: text, form fields, lists or other components.`})}),l=c.bind({}),l.args={variant:`panel`,sx:{width:400,padding:`12px`}},u=()=>(0,o.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2, minmax(220px, 1fr))`,gap:`1rem`},children:[(0,o.jsx)(a,{variant:`panel`,sx:{padding:`12px`},children:(0,o.jsx)(r,{children:`Panel, face color background, subtle border.`})}),(0,o.jsx)(a,{variant:`raised`,sx:{padding:`12px`},children:(0,o.jsx)(r,{children:`Raised, 3D outset, button-like surface.`})}),(0,o.jsx)(a,{variant:`sunken`,sx:{padding:`12px`},children:(0,o.jsx)(r,{children:`Sunken, inset, like input fields.`})}),(0,o.jsx)(a,{variant:`flat`,sx:{padding:`12px`},children:(0,o.jsx)(r,{children:`Flat, minimal single border.`})})]}),d=()=>(0,o.jsxs)(a,{variant:`panel`,sx:{padding:`12px`,width:360},children:[(0,o.jsx)(r,{children:`System Information`}),(0,o.jsxs)(a,{variant:`sunken`,sx:{padding:`8px`,marginTop:`8px`},children:[(0,o.jsx)(r,{children:`OS: Windows 95`}),(0,o.jsx)(`br`,{}),(0,o.jsx)(r,{children:`Memory: 16 MB`})]})]}),f=[`Default`,`Variants`,`Nested`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`(args) => (
	<Box {...args}>
		<Text>
			A Windows-style container box. Put any content inside: text, form fields,
			lists or other components.
		</Text>
	</Box>
)`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`() => (
	<div
		style={{
			display: 'grid',
			gridTemplateColumns: 'repeat(2, minmax(220px, 1fr))',
			gap: '1rem',
		}}
	>
		<Box variant="panel" sx={{ padding: '12px' }}>
			<Text>Panel, face color background, subtle border.</Text>
		</Box>
		<Box variant="raised" sx={{ padding: '12px' }}>
			<Text>Raised, 3D outset, button-like surface.</Text>
		</Box>
		<Box variant="sunken" sx={{ padding: '12px' }}>
			<Text>Sunken, inset, like input fields.</Text>
		</Box>
		<Box variant="flat" sx={{ padding: '12px' }}>
			<Text>Flat, minimal single border.</Text>
		</Box>
	</div>
)`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => (
	<Box variant="panel" sx={{ padding: '12px', width: 360 }}>
		<Text>System Information</Text>
		<Box variant="sunken" sx={{ padding: '8px', marginTop: '8px' }}>
			<Text>OS: Windows 95</Text>
			<br />
			<Text>Memory: 16 MB</Text>
		</Box>
	</Box>
)`,...d.parameters?.docs?.source}}}})))()}p();export{l as Default,d as Nested,u as Variants,f as __namedExportsOrder,s as default};