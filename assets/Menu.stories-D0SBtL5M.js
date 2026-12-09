import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{i as n,n as r,r as i,t as a}from"./Menu-DWM7mSBG.js";var o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),o=t(),s={title:`Components/Menu`,component:a},c={render:()=>(0,o.jsxs)(a,{children:[(0,o.jsx)(r,{children:`New Document`}),(0,o.jsx)(r,{children:`Open File...`}),(0,o.jsx)(r,{children:`Save`}),(0,o.jsx)(r,{children:`Save As...`}),(0,o.jsx)(r,{children:`Exit`})]})},l={render:()=>(0,o.jsxs)(a,{children:[(0,o.jsx)(r,{children:`Cut`}),(0,o.jsx)(r,{children:`Copy`}),(0,o.jsx)(r,{children:`Paste`}),(0,o.jsx)(r,{children:`Delete`}),(0,o.jsx)(r,{children:`Properties`})]})},u={render:()=>(0,o.jsxs)(a,{children:[(0,o.jsx)(r,{onClick:()=>alert(`New`),children:`New`}),(0,o.jsx)(r,{onClick:()=>alert(`Open`),children:`Open...`}),(0,o.jsx)(r,{onClick:()=>alert(`Save`),children:`Save`})]})},d={parameters:{docs:{description:{story:"The menu draws no lines of its own. Place `MenuSeparator` between groups, as Windows menus do. `separators` puts a line between every pair of items instead."}}},render:()=>(0,o.jsxs)(a,{"aria-label":`Edit`,children:[(0,o.jsx)(r,{children:`Undo`}),(0,o.jsx)(i,{}),(0,o.jsx)(r,{children:`Cut`}),(0,o.jsx)(r,{children:`Copy`}),(0,o.jsx)(r,{children:`Paste`}),(0,o.jsx)(i,{}),(0,o.jsx)(r,{children:`Select All`})]})},f={parameters:{docs:{description:{story:"Disabled items are greyed out, skipped by the arrow keys, Home and End, and do not run `onClick`."}}},render:()=>(0,o.jsxs)(a,{"aria-label":`Edit`,children:[(0,o.jsx)(r,{disabled:!0,children:`Undo`}),(0,o.jsx)(r,{children:`Cut`}),(0,o.jsx)(r,{children:`Copy`}),(0,o.jsx)(r,{disabled:!0,children:`Paste`})]})},p=[`Default`,`ContextMenu`,`WithHandlers`,`GroupedWithSeparators`,`DisabledItems`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Menu>
			<MenuItem>New Document</MenuItem>
			<MenuItem>Open File...</MenuItem>
			<MenuItem>Save</MenuItem>
			<MenuItem>Save As...</MenuItem>
			<MenuItem>Exit</MenuItem>
		</Menu>
	),
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Menu>
			<MenuItem>Cut</MenuItem>
			<MenuItem>Copy</MenuItem>
			<MenuItem>Paste</MenuItem>
			<MenuItem>Delete</MenuItem>
			<MenuItem>Properties</MenuItem>
		</Menu>
	),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Menu>
			<MenuItem onClick={() => alert('New')}>New</MenuItem>
			<MenuItem onClick={() => alert('Open')}>Open...</MenuItem>
			<MenuItem onClick={() => alert('Save')}>Save</MenuItem>
		</Menu>
	),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			description: {
				story:
					'The menu draws no lines of its own. Place \`MenuSeparator\` between groups, as Windows menus do. \`separators\` puts a line between every pair of items instead.',
			},
		},
	},
	render: () => (
		<Menu aria-label="Edit">
			<MenuItem>Undo</MenuItem>
			<MenuSeparator />
			<MenuItem>Cut</MenuItem>
			<MenuItem>Copy</MenuItem>
			<MenuItem>Paste</MenuItem>
			<MenuSeparator />
			<MenuItem>Select All</MenuItem>
		</Menu>
	),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			description: {
				story:
					'Disabled items are greyed out, skipped by the arrow keys, Home and End, and do not run \`onClick\`.',
			},
		},
	},
	render: () => (
		<Menu aria-label="Edit">
			<MenuItem disabled>Undo</MenuItem>
			<MenuItem>Cut</MenuItem>
			<MenuItem>Copy</MenuItem>
			<MenuItem disabled>Paste</MenuItem>
		</Menu>
	),
}`,...f.parameters?.docs?.source}}}})))()}m();export{l as ContextMenu,c as Default,f as DisabledItems,d as GroupedWithSeparators,u as WithHandlers,p as __namedExportsOrder,s as default};