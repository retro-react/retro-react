import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./Button-Cr4Cl1H7.js";import{n as a,r as o,t as s}from"./StatusBar-n58ED7w9.js";var c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{c=t(),r(),o(),l=n(),u={title:`App chrome/StatusBar`,id:`components-statusbar`,component:s,decorators:[e=>(0,l.jsx)(`div`,{style:{maxWidth:520,padding:8,background:`#c0c0c0`},children:(0,l.jsx)(e,{})})]},d={render:e=>(0,l.jsxs)(s,{...e,children:[(0,l.jsx)(a,{grow:!0,children:`6 object(s)`}),(0,l.jsx)(a,{children:`1.44 MB`}),(0,l.jsx)(a,{children:`My Computer`})]})},f={render:e=>(0,l.jsx)(s,{...e,children:(0,l.jsx)(a,{grow:!0,children:`For Help, press F1`})})},p={args:{sizeGrip:!0},render:e=>(0,l.jsxs)(s,{...e,children:[(0,l.jsx)(a,{grow:!0,children:`For Help, press F1`}),(0,l.jsx)(a,{children:`NUM`})]})},m={render:e=>(0,l.jsxs)(s,{...e,children:[(0,l.jsx)(a,{grow:!0,children:`A long message is cut off with an ellipsis when the window is too narrow to show all of it`}),(0,l.jsx)(a,{sx:{width:60},children:`Ln 12`}),(0,l.jsx)(a,{sx:{width:60},children:`Col 40`}),(0,l.jsx)(a,{sx:{width:40},children:`INS`})]})},h={render:e=>{let[t,n]=(0,c.useState)(0);return(0,l.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:8},children:[(0,l.jsx)(i,{variant:`secondary`,onClick:()=>n(e=>e+1),children:`Save`}),(0,l.jsxs)(s,{...e,children:[(0,l.jsx)(a,{grow:!0,role:`status`,children:t===0?`Ready`:`Saved ${t} time(s)`}),(0,l.jsx)(a,{children:`readme.txt`})]})]})}},g=[`Default`,`SingleField`,`SizeGrip`,`FixedWidths`,`AnnouncedField`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
	render: (args) => (
		<StatusBar {...args}>
			<StatusBarField grow>6 object(s)</StatusBarField>
			<StatusBarField>1.44 MB</StatusBarField>
			<StatusBarField>My Computer</StatusBarField>
		</StatusBar>
	),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
	render: (args) => (
		<StatusBar {...args}>
			<StatusBarField grow>For Help, press F1</StatusBarField>
		</StatusBar>
	),
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
	args: { sizeGrip: true },
	render: (args) => (
		<StatusBar {...args}>
			<StatusBarField grow>For Help, press F1</StatusBarField>
			<StatusBarField>NUM</StatusBarField>
		</StatusBar>
	),
}`,...p.parameters?.docs?.source},description:{story:"`sizeGrip` draws the grip that the status bar of a resizable window has.",...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
	render: (args) => (
		<StatusBar {...args}>
			<StatusBarField grow>
				A long message is cut off with an ellipsis when the window is too narrow
				to show all of it
			</StatusBarField>
			<StatusBarField sx={{ width: 60 }}>Ln 12</StatusBarField>
			<StatusBarField sx={{ width: 60 }}>Col 40</StatusBarField>
			<StatusBarField sx={{ width: 40 }}>INS</StatusBarField>
		</StatusBar>
	),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
	render: (args) => {
		const [saves, setSaves] = useState(0);
		return (
			<div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
				<Button
					variant="secondary"
					onClick={() => setSaves((count) => count + 1)}
				>
					Save
				</Button>
				<StatusBar {...args}>
					<StatusBarField grow role="status">
						{saves === 0 ? 'Ready' : \`Saved \${saves} time(s)\`}
					</StatusBarField>
					<StatusBarField>readme.txt</StatusBarField>
				</StatusBar>
			</div>
		);
	},
}`,...h.parameters?.docs?.source},description:{story:'`role="status"` on one field makes screen readers announce its changes.',...h.parameters?.docs?.description}}}})))()}_();export{h as AnnouncedField,d as Default,m as FixedWidths,f as SingleField,p as SizeGrip,g as __namedExportsOrder,u as default};