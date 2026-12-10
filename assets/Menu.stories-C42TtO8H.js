import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{i as n,n as r,r as i,t as a}from"./Menu-D3RJeU1e.js";var o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),o=t(),s={title:`Menus and dialogs/Menu`,id:`components-menu`,component:a},c={render:()=>(0,o.jsxs)(a,{children:[(0,o.jsx)(r,{children:`New Document`}),(0,o.jsx)(r,{children:`Open File...`}),(0,o.jsx)(r,{children:`Save`}),(0,o.jsx)(r,{children:`Save As...`}),(0,o.jsx)(r,{children:`Exit`})]})},l={render:()=>(0,o.jsxs)(a,{children:[(0,o.jsx)(r,{children:`Cut`}),(0,o.jsx)(r,{children:`Copy`}),(0,o.jsx)(r,{children:`Paste`}),(0,o.jsx)(r,{children:`Delete`}),(0,o.jsx)(r,{children:`Properties`})]})},u={render:()=>(0,o.jsxs)(a,{children:[(0,o.jsx)(r,{onClick:()=>alert(`New`),children:`New`}),(0,o.jsx)(r,{onClick:()=>alert(`Open`),children:`Open...`}),(0,o.jsx)(r,{onClick:()=>alert(`Save`),children:`Save`})]})},d={parameters:{docs:{description:{story:"The menu draws no lines of its own. Place `MenuSeparator` between groups, as Windows menus do. `separators` puts a line between every pair of items instead."}}},render:()=>(0,o.jsxs)(a,{"aria-label":`Edit`,children:[(0,o.jsx)(r,{children:`Undo`}),(0,o.jsx)(i,{}),(0,o.jsx)(r,{children:`Cut`}),(0,o.jsx)(r,{children:`Copy`}),(0,o.jsx)(r,{children:`Paste`}),(0,o.jsx)(i,{}),(0,o.jsx)(r,{children:`Select All`})]})},f={parameters:{docs:{description:{story:"Disabled items are greyed out, skipped by the arrow keys, Home and End, and do not run `onClick`."}}},render:()=>(0,o.jsxs)(a,{"aria-label":`Edit`,children:[(0,o.jsx)(r,{disabled:!0,children:`Undo`}),(0,o.jsx)(r,{children:`Cut`}),(0,o.jsx)(r,{children:`Copy`}),(0,o.jsx)(r,{disabled:!0,children:`Paste`})]})},p=()=>(0,o.jsxs)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 16 16`,shapeRendering:`crispEdges`,"aria-hidden":`true`,children:[(0,o.jsx)(`path`,{fill:`#000`,d:`M1 3h5v1h8v10H1z`}),(0,o.jsx)(`path`,{fill:`#ffff80`,d:`M2 4h3v1h8v8H2z`}),(0,o.jsx)(`path`,{fill:`#808000`,d:`M2 12h11v1H2z`})]}),m={parameters:{docs:{description:{story:"`shortcut` adds a key hint on the right, `checked` a check mark, `radio` with `checked` a bullet, `icon` a 16px picture, `mnemonic` an underlined access key and `submenu` an arrow and a nested menu. The glyphs take the text colour, so they follow the colour scheme and turn white on the highlight."}}},render:()=>(0,o.jsxs)(`div`,{style:{display:`flex`,gap:16,alignItems:`flex-start`},children:[(0,o.jsxs)(a,{"aria-label":`View`,children:[(0,o.jsx)(r,{mnemonic:`T`,checked:!0,children:`Toolbar`}),(0,o.jsx)(r,{mnemonic:`S`,checked:!1,children:`Status Bar`}),(0,o.jsx)(i,{}),(0,o.jsx)(r,{radio:!0,checked:!0,mnemonic:`g`,children:`Large Icons`}),(0,o.jsx)(r,{radio:!0,mnemonic:`m`,children:`Small Icons`}),(0,o.jsx)(i,{}),(0,o.jsx)(r,{submenu:(0,o.jsx)(r,{children:`by Name`}),mnemonic:`I`,children:`Arrange Icons`}),(0,o.jsx)(r,{shortcut:`F5`,mnemonic:`R`,children:`Refresh`}),(0,o.jsx)(r,{disabled:!0,checked:!0,submenu:(0,o.jsx)(r,{children:`Never`}),children:`Disabled`})]}),(0,o.jsxs)(a,{"aria-label":`File`,children:[(0,o.jsx)(r,{icon:(0,o.jsx)(p,{}),shortcut:`Ctrl+O`,mnemonic:`O`,children:`Open...`}),(0,o.jsx)(r,{shortcut:`Ctrl+S`,mnemonic:`S`,children:`Save`}),(0,o.jsx)(r,{checked:!0,children:`Read Only`}),(0,o.jsx)(i,{}),(0,o.jsx)(r,{icon:(0,o.jsx)(p,{}),submenu:(0,o.jsx)(r,{children:`a.txt`}),children:`Recent Files`})]})]})},h=[`Default`,`ContextMenu`,`WithHandlers`,`GroupedWithSeparators`,`DisabledItems`,`ItemParts`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			description: {
				story:
					'\`shortcut\` adds a key hint on the right, \`checked\` a check mark, \`radio\` with \`checked\` a bullet, \`icon\` a 16px picture, \`mnemonic\` an underlined access key and \`submenu\` an arrow and a nested menu. The glyphs take the text colour, so they follow the colour scheme and turn white on the highlight.',
			},
		},
	},
	render: () => (
		<div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
			<Menu aria-label="View">
				<MenuItem mnemonic="T" checked>
					Toolbar
				</MenuItem>
				<MenuItem mnemonic="S" checked={false}>
					Status Bar
				</MenuItem>
				<MenuSeparator />
				<MenuItem radio checked mnemonic="g">
					Large Icons
				</MenuItem>
				<MenuItem radio mnemonic="m">
					Small Icons
				</MenuItem>
				<MenuSeparator />
				<MenuItem submenu={<MenuItem>by Name</MenuItem>} mnemonic="I">
					Arrange Icons
				</MenuItem>
				<MenuItem shortcut="F5" mnemonic="R">
					Refresh
				</MenuItem>
				<MenuItem disabled checked submenu={<MenuItem>Never</MenuItem>}>
					Disabled
				</MenuItem>
			</Menu>
			<Menu aria-label="File">
				<MenuItem icon={<FolderIcon />} shortcut="Ctrl+O" mnemonic="O">
					Open...
				</MenuItem>
				<MenuItem shortcut="Ctrl+S" mnemonic="S">
					Save
				</MenuItem>
				<MenuItem checked>Read Only</MenuItem>
				<MenuSeparator />
				<MenuItem icon={<FolderIcon />} submenu={<MenuItem>a.txt</MenuItem>}>
					Recent Files
				</MenuItem>
			</Menu>
		</div>
	),
}`,...m.parameters?.docs?.source}}}})))()}g();export{l as ContextMenu,c as Default,f as DisabledItems,d as GroupedWithSeparators,m as ItemParts,u as WithHandlers,h as __namedExportsOrder,s as default};