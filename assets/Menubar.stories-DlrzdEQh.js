import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{n,t as r}from"./runtime-hcWY2Y2d.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{n as a,t as o}from"./Modal-JGHdNKlm.js";import{n as s,t as c}from"./Window-D4UEfEED.js";import{i as l,n as u,r as d}from"./Menu-D3RJeU1e.js";import{n as f,r as p,t as m}from"./Menubar-Bb9qTUKs.js";import{n as h,t as g}from"./TextArea-DlBz_46Y.js";var _,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{r(),_=t(),l(),a(),h(),s(),p(),v=i(),n(),{action:y}=__STORYBOOK_MODULE_ACTIONS__,{userEvent:b,within:x}=__STORYBOOK_MODULE_TEST__,S={title:`Menus and dialogs/Menubar`,id:`components-menubar`,component:m,subcomponents:{MenubarMenu:f},parameters:{layout:`fullscreen`},decorators:[e=>(0,v.jsx)(`div`,{style:{minHeight:280,background:`#ffffff`},children:(0,v.jsx)(e,{})})]},C=y(`pick`),w={render:e=>(0,v.jsxs)(m,{...e,children:[(0,v.jsxs)(f,{label:`File`,children:[(0,v.jsx)(u,{onClick:()=>C(`New`),children:`New`}),(0,v.jsx)(u,{onClick:()=>C(`Open`),children:`Open...`}),(0,v.jsx)(u,{onClick:()=>C(`Save`),children:`Save`}),(0,v.jsx)(u,{disabled:!0,children:`Print...`}),(0,v.jsx)(d,{}),(0,v.jsx)(u,{onClick:()=>C(`Exit`),children:`Exit`})]}),(0,v.jsxs)(f,{label:`Edit`,children:[(0,v.jsx)(u,{disabled:!0,children:`Undo`}),(0,v.jsx)(u,{onClick:()=>C(`Cut`),children:`Cut`}),(0,v.jsx)(u,{onClick:()=>C(`Copy`),children:`Copy`}),(0,v.jsx)(u,{onClick:()=>C(`Paste`),children:`Paste`})]}),(0,v.jsxs)(f,{label:`Search`,children:[(0,v.jsx)(u,{onClick:()=>C(`Find`),children:`Find...`}),(0,v.jsx)(u,{onClick:()=>C(`Find Next`),children:`Find Next`})]}),(0,v.jsxs)(f,{label:`Help`,children:[(0,v.jsx)(u,{onClick:()=>C(`Help Topics`),children:`Help Topics`}),(0,v.jsx)(u,{onClick:()=>C(`About`),children:`About Notepad`})]})]})},T={render:e=>(0,v.jsxs)(m,{...e,children:[(0,v.jsxs)(f,{label:`File`,mnemonic:`F`,children:[(0,v.jsx)(u,{onClick:()=>C(`New`),children:`New`}),(0,v.jsx)(u,{onClick:()=>C(`Open`),children:`Open...`})]}),(0,v.jsxs)(f,{label:`Edit`,mnemonic:`E`,children:[(0,v.jsx)(u,{onClick:()=>C(`Cut`),children:`Cut`}),(0,v.jsx)(u,{onClick:()=>C(`Copy`),children:`Copy`})]}),(0,v.jsxs)(f,{label:`Format`,mnemonic:`o`,children:[(0,v.jsx)(u,{onClick:()=>C(`Word Wrap`),children:`Word Wrap`}),(0,v.jsx)(u,{onClick:()=>C(`Font`),children:`Font...`})]}),(0,v.jsx)(f,{label:`Help`,mnemonic:`H`,children:(0,v.jsx)(u,{onClick:()=>C(`About`),children:`About Notepad`})})]})},E={render:e=>(0,v.jsxs)(m,{...e,children:[(0,v.jsxs)(f,{label:`File`,mnemonic:`F`,defaultOpen:!0,children:[(0,v.jsx)(u,{onClick:()=>C(`New`),children:`New`}),(0,v.jsx)(u,{onClick:()=>C(`Open`),children:`Open...`}),(0,v.jsx)(u,{onClick:()=>C(`Save`),children:`Save`}),(0,v.jsx)(u,{disabled:!0,children:`Print...`}),(0,v.jsx)(d,{}),(0,v.jsx)(u,{onClick:()=>C(`Exit`),children:`Exit`})]}),(0,v.jsxs)(f,{label:`Edit`,mnemonic:`E`,children:[(0,v.jsx)(u,{onClick:()=>C(`Cut`),children:`Cut`}),(0,v.jsx)(u,{onClick:()=>C(`Copy`),children:`Copy`})]})]})},D={render:e=>(0,v.jsxs)(m,{...e,children:[(0,v.jsx)(f,{label:`File`,children:(0,v.jsx)(u,{onClick:()=>C(`New`),children:`New`})}),(0,v.jsx)(f,{label:`Edit`,disabled:!0,children:(0,v.jsx)(u,{children:`Cut`})}),(0,v.jsx)(f,{label:`Help`,children:(0,v.jsx)(u,{onClick:()=>C(`About`),children:`About Notepad`})})]})},O=()=>{let[e,t]=(0,_.useState)(!0);return(0,v.jsxs)(`div`,{style:{padding:16},children:[(0,v.jsx)(`button`,{type:`button`,onClick:()=>t(!0),children:`Open dialog`}),(0,v.jsxs)(o,{open:e,onClose:()=>t(!1),title:`Notepad`,children:[(0,v.jsxs)(m,{children:[(0,v.jsxs)(f,{label:`File`,mnemonic:`F`,children:[(0,v.jsx)(u,{onClick:()=>C(`New`),children:`New`}),(0,v.jsx)(u,{onClick:()=>C(`Open`),children:`Open...`}),(0,v.jsx)(d,{}),(0,v.jsx)(u,{onClick:()=>t(!1),children:`Exit`})]}),(0,v.jsxs)(f,{label:`Edit`,mnemonic:`E`,children:[(0,v.jsx)(u,{onClick:()=>C(`Cut`),children:`Cut`}),(0,v.jsx)(u,{onClick:()=>C(`Copy`),children:`Copy`})]})]}),(0,v.jsx)(`p`,{style:{margin:`12px 4px`},children:`Escape closes an open menu first, then the dialog.`})]})]})},k={parameters:{docs:{description:{story:`The dropdown opens under its entry inside a Modal, which is a transformed element, and Escape closes the menu before the dialog.`}}},render:()=>(0,v.jsx)(O,{})},A=()=>(0,v.jsxs)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 16 16`,shapeRendering:`crispEdges`,"aria-hidden":`true`,children:[(0,v.jsx)(`path`,{fill:`#000`,d:`M1 1h14v14H1z`}),(0,v.jsx)(`path`,{fill:`#808080`,d:`M2 2h12v12H2z`}),(0,v.jsx)(`path`,{fill:`#fff`,d:`M4 2h8v5H4z`}),(0,v.jsx)(`path`,{fill:`#c0c0c0`,d:`M4 10h8v4H4z`}),(0,v.jsx)(`path`,{fill:`#000`,d:`M9 11h2v2H9z`})]}),j=()=>(0,v.jsxs)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 16 16`,shapeRendering:`crispEdges`,"aria-hidden":`true`,children:[(0,v.jsx)(`path`,{fill:`#000`,d:`M1 3h5v1h8v10H1z`}),(0,v.jsx)(`path`,{fill:`#ffff80`,d:`M2 4h3v1h8v8H2z`}),(0,v.jsx)(`path`,{fill:`#808000`,d:`M2 12h11v1H2z`})]}),M={parameters:{docs:{description:{story:`Items with icons, shortcuts, check marks, a radio group, access keys and two levels of submenu. Hover or press Right on Zoom to open its submenu, and Left or Escape to close it.`}}},render:e=>{let[t,n]=(0,_.useState)(!0),[r,i]=(0,_.useState)(!1),[a,o]=(0,_.useState)(`details`),[s,c]=(0,_.useState)(100);return(0,v.jsxs)(m,{...e,children:[(0,v.jsxs)(f,{label:`File`,mnemonic:`F`,children:[(0,v.jsx)(u,{mnemonic:`N`,shortcut:`Ctrl+N`,onClick:()=>C(`New`),children:`New`}),(0,v.jsx)(u,{icon:(0,v.jsx)(j,{}),mnemonic:`O`,shortcut:`Ctrl+O`,onClick:()=>C(`Open`),children:`Open...`}),(0,v.jsx)(u,{icon:(0,v.jsx)(A,{}),mnemonic:`S`,shortcut:`Ctrl+S`,onClick:()=>C(`Save`),children:`Save`}),(0,v.jsx)(u,{mnemonic:`A`,onClick:()=>C(`Save As`),children:`Save As...`}),(0,v.jsx)(d,{}),(0,v.jsx)(u,{mnemonic:`x`,onClick:()=>C(`Exit`),children:`Exit`})]}),(0,v.jsxs)(f,{label:`View`,mnemonic:`V`,children:[(0,v.jsx)(u,{mnemonic:`S`,checked:t,onClick:()=>n(!t),children:`Status Bar`}),(0,v.jsx)(u,{mnemonic:`W`,checked:r,onClick:()=>i(!r),children:`Word Wrap`}),(0,v.jsx)(d,{}),[`Large Icons`,`List`,`Details`].map(e=>(0,v.jsx)(u,{radio:!0,checked:a===e.toLowerCase(),onClick:()=>o(e.toLowerCase()),children:e},e)),(0,v.jsx)(d,{}),(0,v.jsx)(u,{mnemonic:`Z`,submenu:(0,v.jsxs)(v.Fragment,{children:[[50,100,200].map(e=>(0,v.jsx)(u,{radio:!0,checked:s===e,onClick:()=>c(e),children:`${e}%`},e)),(0,v.jsx)(d,{}),(0,v.jsx)(u,{submenu:(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(u,{onClick:()=>C(`Fit width`),children:`Fit Width`}),(0,v.jsx)(u,{onClick:()=>C(`Fit page`),children:`Fit Page`})]}),children:`Fit`})]}),children:`Zoom`}),(0,v.jsx)(u,{disabled:!0,submenu:(0,v.jsx)(u,{children:`Unavailable`}),children:`Toolbars`})]})]})}},N={...M,parameters:{docs:{description:{story:`The same menubar, opened from the keyboard down to the second submenu.`}}},play:async({canvasElement:e})=>{let t=x(e);await b.click(t.getByRole(`menuitem`,{name:`View`})),await b.keyboard(`{ArrowDown}{End}{ArrowRight}{End}{ArrowRight}`)}},P=({title:e,x:t})=>(0,v.jsx)(c,{title:e,defaultPosition:{x:t,y:16},defaultSize:{width:240,height:180},draggable:!1,bounds:!1,children:(0,v.jsxs)(`div`,{style:{margin:-8},children:[(0,v.jsxs)(m,{mnemonicScope:`window`,children:[(0,v.jsxs)(f,{label:`File`,mnemonic:`F`,children:[(0,v.jsx)(u,{onClick:()=>C(`${e}: New`),children:`New`}),(0,v.jsx)(u,{onClick:()=>C(`${e}: Open`),children:`Open...`})]}),(0,v.jsx)(f,{label:`Help`,mnemonic:`H`,children:(0,v.jsx)(u,{onClick:()=>C(`${e}: About`),children:`About`})})]}),(0,v.jsx)(g,{"aria-label":`${e} text`,rows:5,sx:{display:`block`,width:`100%`,resize:`none`}})]})}),F={render:()=>(0,v.jsxs)(`div`,{style:{position:`relative`,transform:`translate(0)`,height:220},children:[(0,v.jsx)(P,{title:`Notes 1`,x:16}),(0,v.jsx)(P,{title:`Notes 2`,x:272})]})},I=[`Default`,`WithMnemonics`,`OpenByDefault`,`DisabledMenu`,`InsideModal`,`WithItemParts`,`WithItemPartsOpen`,`MnemonicsInTwoWindows`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	render: (args) => (
		<Menubar {...args}>
			<MenubarMenu label="File">
				<MenuItem onClick={() => pick('New')}>New</MenuItem>
				<MenuItem onClick={() => pick('Open')}>Open...</MenuItem>
				<MenuItem onClick={() => pick('Save')}>Save</MenuItem>
				<MenuItem disabled>Print...</MenuItem>
				<MenuSeparator />
				<MenuItem onClick={() => pick('Exit')}>Exit</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="Edit">
				<MenuItem disabled>Undo</MenuItem>
				<MenuItem onClick={() => pick('Cut')}>Cut</MenuItem>
				<MenuItem onClick={() => pick('Copy')}>Copy</MenuItem>
				<MenuItem onClick={() => pick('Paste')}>Paste</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="Search">
				<MenuItem onClick={() => pick('Find')}>Find...</MenuItem>
				<MenuItem onClick={() => pick('Find Next')}>Find Next</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="Help">
				<MenuItem onClick={() => pick('Help Topics')}>Help Topics</MenuItem>
				<MenuItem onClick={() => pick('About')}>About Notepad</MenuItem>
			</MenubarMenu>
		</Menubar>
	),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	render: (args) => (
		<Menubar {...args}>
			<MenubarMenu label="File" mnemonic="F">
				<MenuItem onClick={() => pick('New')}>New</MenuItem>
				<MenuItem onClick={() => pick('Open')}>Open...</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="Edit" mnemonic="E">
				<MenuItem onClick={() => pick('Cut')}>Cut</MenuItem>
				<MenuItem onClick={() => pick('Copy')}>Copy</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="Format" mnemonic="o">
				<MenuItem onClick={() => pick('Word Wrap')}>Word Wrap</MenuItem>
				<MenuItem onClick={() => pick('Font')}>Font...</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="Help" mnemonic="H">
				<MenuItem onClick={() => pick('About')}>About Notepad</MenuItem>
			</MenubarMenu>
		</Menubar>
	),
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	render: (args) => (
		<Menubar {...args}>
			<MenubarMenu label="File" mnemonic="F" defaultOpen>
				<MenuItem onClick={() => pick('New')}>New</MenuItem>
				<MenuItem onClick={() => pick('Open')}>Open...</MenuItem>
				<MenuItem onClick={() => pick('Save')}>Save</MenuItem>
				<MenuItem disabled>Print...</MenuItem>
				<MenuSeparator />
				<MenuItem onClick={() => pick('Exit')}>Exit</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="Edit" mnemonic="E">
				<MenuItem onClick={() => pick('Cut')}>Cut</MenuItem>
				<MenuItem onClick={() => pick('Copy')}>Copy</MenuItem>
			</MenubarMenu>
		</Menubar>
	),
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	render: (args) => (
		<Menubar {...args}>
			<MenubarMenu label="File">
				<MenuItem onClick={() => pick('New')}>New</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="Edit" disabled>
				<MenuItem>Cut</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="Help">
				<MenuItem onClick={() => pick('About')}>About Notepad</MenuItem>
			</MenubarMenu>
		</Menubar>
	),
}`,...D.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			description: {
				story:
					'The dropdown opens under its entry inside a Modal, which is a transformed element, and Escape closes the menu before the dialog.',
			},
		},
	},
	render: () => <MenubarInModal />,
}`,...k.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			description: {
				story:
					'Items with icons, shortcuts, check marks, a radio group, access keys and two levels of submenu. Hover or press Right on Zoom to open its submenu, and Left or Escape to close it.',
			},
		},
	},
	render: (args) => {
		const [statusBar, setStatusBar] = useState(true);
		const [wrap, setWrap] = useState(false);
		const [view, setView] = useState('details');
		const [zoom, setZoom] = useState(100);
		return (
			<Menubar {...args}>
				<MenubarMenu label="File" mnemonic="F">
					<MenuItem mnemonic="N" shortcut="Ctrl+N" onClick={() => pick('New')}>
						New
					</MenuItem>
					<MenuItem
						icon={<OpenIcon />}
						mnemonic="O"
						shortcut="Ctrl+O"
						onClick={() => pick('Open')}
					>
						Open...
					</MenuItem>
					<MenuItem
						icon={<SaveIcon />}
						mnemonic="S"
						shortcut="Ctrl+S"
						onClick={() => pick('Save')}
					>
						Save
					</MenuItem>
					<MenuItem mnemonic="A" onClick={() => pick('Save As')}>
						Save As...
					</MenuItem>
					<MenuSeparator />
					<MenuItem mnemonic="x" onClick={() => pick('Exit')}>
						Exit
					</MenuItem>
				</MenubarMenu>
				<MenubarMenu label="View" mnemonic="V">
					<MenuItem
						mnemonic="S"
						checked={statusBar}
						onClick={() => setStatusBar(!statusBar)}
					>
						Status Bar
					</MenuItem>
					<MenuItem mnemonic="W" checked={wrap} onClick={() => setWrap(!wrap)}>
						Word Wrap
					</MenuItem>
					<MenuSeparator />
					{['Large Icons', 'List', 'Details'].map((name) => (
						<MenuItem
							key={name}
							radio
							checked={view === name.toLowerCase()}
							onClick={() => setView(name.toLowerCase())}
						>
							{name}
						</MenuItem>
					))}
					<MenuSeparator />
					<MenuItem
						mnemonic="Z"
						submenu={
							<>
								{[50, 100, 200].map((level) => (
									<MenuItem
										key={level}
										radio
										checked={zoom === level}
										onClick={() => setZoom(level)}
									>
										{\`\${level}%\`}
									</MenuItem>
								))}
								<MenuSeparator />
								<MenuItem
									submenu={
										<>
											<MenuItem onClick={() => pick('Fit width')}>
												Fit Width
											</MenuItem>
											<MenuItem onClick={() => pick('Fit page')}>
												Fit Page
											</MenuItem>
										</>
									}
								>
									Fit
								</MenuItem>
							</>
						}
					>
						Zoom
					</MenuItem>
					<MenuItem disabled submenu={<MenuItem>Unavailable</MenuItem>}>
						Toolbars
					</MenuItem>
				</MenubarMenu>
			</Menubar>
		);
	},
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	...WithItemParts,
	parameters: {
		docs: {
			description: {
				story:
					'The same menubar, opened from the keyboard down to the second submenu.',
			},
		},
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await userEvent.click(canvas.getByRole('menuitem', { name: 'View' }));
		await userEvent.keyboard('{ArrowDown}{End}{ArrowRight}{End}{ArrowRight}');
	},
}`,...N.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div
			style={{
				position: 'relative',
				// Makes the fixed windows position themselves inside this box.
				transform: 'translate(0)',
				height: 220,
			}}
		>
			<ScopedWindow title="Notes 1" x={16} />
			<ScopedWindow title="Notes 2" x={272} />
		</div>
	),
}`,...F.parameters?.docs?.source},description:{story:`Two windows with a menubar each. With \`mnemonicScope="window"\`, Alt+F
opens the File menu of the window that has focus. Without a scope every
menubar on the page answers Alt plus its letters.`,...F.parameters?.docs?.description}}}})))()}L();export{w as Default,D as DisabledMenu,k as InsideModal,F as MnemonicsInTwoWindows,E as OpenByDefault,M as WithItemParts,N as WithItemPartsOpen,T as WithMnemonics,I as __namedExportsOrder,S as default};