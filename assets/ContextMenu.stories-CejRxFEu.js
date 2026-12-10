import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-hcWY2Y2d.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,t as a}from"./Button-Cr4Cl1H7.js";import{i as o,n as s,r as c}from"./Menu-D3RJeU1e.js";import{n as l,t as u}from"./ContextMenu-DfSe79qU.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{n(),i(),o(),l(),d=r(),t(),{action:f}=__STORYBOOK_MODULE_ACTIONS__,{userEvent:p,within:m}=__STORYBOOK_MODULE_TEST__,h=f(`pick`),g={title:`Menus and dialogs/ContextMenu`,id:`components-contextmenu`,component:u,parameters:{layout:`fullscreen`},args:{menu:[(0,d.jsx)(s,{onClick:()=>h(`Arrange Icons`),children:`Arrange Icons`},`arrange`),(0,d.jsx)(s,{onClick:()=>h(`Line up Icons`),children:`Line up Icons`},`line-up`),(0,d.jsx)(s,{disabled:!0,children:`Paste`},`paste`),(0,d.jsx)(s,{onClick:()=>h(`New`),children:`New`},`new`),(0,d.jsx)(s,{onClick:()=>h(`Properties`),children:`Properties`},`properties`)],onOpenChange:f(`onOpenChange`)}},_={minHeight:320,padding:16,background:`#008080`,color:`#ffffff`,fontFamily:`'MS Sans Serif', Tahoma, sans-serif`,fontSize:11},v={args:{tabIndex:0,"aria-label":`Desktop`},render:e=>(0,d.jsx)(u,{...e,style:_,children:`Right click anywhere on the desktop, or focus it and press Shift+F10.`})},y={render:e=>(0,d.jsx)(`div`,{style:{padding:16,background:`#c0c0c0`,minHeight:240},children:(0,d.jsx)(u,{...e,style:{display:`inline-block`},children:(0,d.jsx)(a,{variant:`secondary`,type:`button`,children:`My Computer`})})})},b={render:e=>(0,d.jsx)(`div`,{style:{..._,display:`flex`,justifyContent:`flex-end`},children:(0,d.jsx)(u,{...e,tabIndex:0,"aria-label":`Tray`,style:{alignSelf:`flex-end`,marginTop:260,padding:8},children:`Right click here: the menu opens up and to the left.`})})},x={args:{disabled:!0},render:e=>(0,d.jsx)(u,{...e,style:_,children:`Disabled: the browser menu appears instead.`})},S={args:{tabIndex:0,"aria-label":`Desktop`,menu:[(0,d.jsx)(s,{submenu:(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(s,{radio:!0,checked:!0,onClick:()=>h(`by Name`),children:`by Name`}),(0,d.jsx)(s,{radio:!0,onClick:()=>h(`by Type`),children:`by Type`}),(0,d.jsx)(s,{radio:!0,onClick:()=>h(`by Size`),children:`by Size`}),(0,d.jsx)(c,{}),(0,d.jsx)(s,{checked:!0,onClick:()=>h(`Auto Arrange`),children:`Auto Arrange`})]}),children:`Arrange Icons`},`arrange`),(0,d.jsx)(s,{onClick:()=>h(`Line up Icons`),children:`Line up Icons`},`line-up`),(0,d.jsx)(c,{},`s1`),(0,d.jsx)(s,{disabled:!0,shortcut:`Ctrl+V`,children:`Paste`},`paste`),(0,d.jsx)(s,{submenu:(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(s,{onClick:()=>h(`New folder`),children:`Folder`}),(0,d.jsx)(s,{onClick:()=>h(`New shortcut`),children:`Shortcut`})]}),children:`New`},`new`),(0,d.jsx)(c,{},`s2`),(0,d.jsx)(s,{onClick:()=>h(`Properties`),children:`Properties`},`properties`)]},parameters:{docs:{description:{story:`Arrange Icons and New open submenus. Escape in a submenu closes only that submenu.`}}},render:e=>(0,d.jsx)(u,{...e,style:_,children:`Right click anywhere on the desktop, or focus it and press Shift+F10.`})},C={...S,parameters:{docs:{description:{story:`The same menu, opened from the keyboard with its first submenu.`}}},play:async({canvasElement:e})=>{m(e).getByLabelText(`Desktop`).focus(),await p.keyboard(`{Shift>}{F10}{/Shift}{ArrowRight}`)}},w=[`Default`,`OnAButton`,`NearTheEdge`,`Disabled`,`WithSubmenu`,`WithSubmenuOpen`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	args: { tabIndex: 0, 'aria-label': 'Desktop' },
	render: (args) => (
		<ContextMenu {...args} style={desktop}>
			Right click anywhere on the desktop, or focus it and press Shift+F10.
		</ContextMenu>
	),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	render: (args) => (
		<div style={{ padding: 16, background: '#c0c0c0', minHeight: 240 }}>
			<ContextMenu {...args} style={{ display: 'inline-block' }}>
				<Button variant="secondary" type="button">
					My Computer
				</Button>
			</ContextMenu>
		</div>
	),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
	args: { disabled: true },
	render: (args) => (
		<ContextMenu {...args} style={desktop}>
			Disabled: the browser menu appears instead.
		</ContextMenu>
	),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	args: {
		tabIndex: 0,
		'aria-label': 'Desktop',
		menu: [
			<MenuItem
				key="arrange"
				submenu={
					<>
						<MenuItem radio checked onClick={() => pick('by Name')}>
							by Name
						</MenuItem>
						<MenuItem radio onClick={() => pick('by Type')}>
							by Type
						</MenuItem>
						<MenuItem radio onClick={() => pick('by Size')}>
							by Size
						</MenuItem>
						<MenuSeparator />
						<MenuItem checked onClick={() => pick('Auto Arrange')}>
							Auto Arrange
						</MenuItem>
					</>
				}
			>
				Arrange Icons
			</MenuItem>,
			<MenuItem key="line-up" onClick={() => pick('Line up Icons')}>
				Line up Icons
			</MenuItem>,
			<MenuSeparator key="s1" />,
			<MenuItem key="paste" disabled shortcut="Ctrl+V">
				Paste
			</MenuItem>,
			<MenuItem
				key="new"
				submenu={
					<>
						<MenuItem onClick={() => pick('New folder')}>Folder</MenuItem>
						<MenuItem onClick={() => pick('New shortcut')}>Shortcut</MenuItem>
					</>
				}
			>
				New
			</MenuItem>,
			<MenuSeparator key="s2" />,
			<MenuItem key="properties" onClick={() => pick('Properties')}>
				Properties
			</MenuItem>,
		],
	},
	parameters: {
		docs: {
			description: {
				story:
					'Arrange Icons and New open submenus. Escape in a submenu closes only that submenu.',
			},
		},
	},
	render: (args) => (
		<ContextMenu {...args} style={desktop}>
			Right click anywhere on the desktop, or focus it and press Shift+F10.
		</ContextMenu>
	),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	...WithSubmenu,
	parameters: {
		docs: {
			description: {
				story:
					'The same menu, opened from the keyboard with its first submenu.',
			},
		},
	},
	play: async ({ canvasElement }) => {
		within(canvasElement).getByLabelText('Desktop').focus();
		await userEvent.keyboard('{Shift>}{F10}{/Shift}{ArrowRight}');
	},
}`,...C.parameters?.docs?.source}}}})))()}T();export{v as Default,x as Disabled,b as NearTheEdge,y as OnAButton,S as WithSubmenu,C as WithSubmenuOpen,w as __namedExportsOrder,g as default};