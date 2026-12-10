import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{n,t as r}from"./runtime-hcWY2Y2d.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{a,c as o,i as s,l as c,n as l,o as u,r as d,s as f,t as p,u as ee}from"./icons-BCK1bkHo.js";import{n as te,t as m}from"./Window-D4UEfEED.js";import{i as ne,n as h}from"./Menu-D3RJeU1e.js";import{a as g,c as _,i as v,l as re,n as y,o as b,r as x,s as S,t as C}from"./Taskbar-BL1Z8eAR.js";import{n as ie,t as ae}from"./DesktopIcon-Cb7HFyVb.js";import{i as oe,n as w,r as T,t as se}from"./Toolbar-o4tx2v0M.js";import{n as E,r as ce,t as le}from"./StatusBar-n58ED7w9.js";import{n as ue,t as de}from"./ListView-CUAl0Xxe.js";var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function fe(){return(fe=e((()=>{r(),D=t(),ie(),ue(),ne(),ce(),oe(),te(),re(),ee(),O=i(),n(),{action:k}=__STORYBOOK_MODULE_ACTIONS__,{userEvent:A,within:j}=__STORYBOOK_MODULE_TEST__,M={title:`Desktop shell/Taskbar`,id:`components-taskbar`,component:g,parameters:{layout:`fullscreen`,docs:{story:{inline:!1,height:`480px`}}}},N=new Date(1998,5,25,16,20),P=({children:e,height:t=360})=>(0,O.jsx)(`div`,{style:{position:`relative`,height:t,background:`#008080`,overflow:`hidden`},children:e}),F=(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(x,{icon:(0,O.jsx)(a,{}),children:`Programs`}),(0,O.jsx)(x,{icon:(0,O.jsx)(d,{}),children:`Documents`}),(0,O.jsx)(x,{icon:(0,O.jsx)(c,{}),children:`Settings`}),(0,O.jsx)(x,{icon:(0,O.jsx)(s,{}),children:`Find`}),(0,O.jsx)(x,{icon:(0,O.jsx)(u,{}),children:`Help`}),(0,O.jsx)(x,{icon:(0,O.jsx)(o,{}),children:`Run...`}),(0,O.jsx)(v,{}),(0,O.jsx)(x,{icon:(0,O.jsx)(l,{screen:`#000`}),children:`Shut Down...`})]}),I={args:{position:`absolute`},render:e=>(0,O.jsx)(P,{children:(0,O.jsxs)(g,{...e,children:[(0,O.jsx)(y,{banner:`retro-react`,children:F}),(0,O.jsx)(b,{icon:(0,O.jsx)(l,{size:16}),active:!0,children:`My Computer`}),(0,O.jsx)(b,{icon:(0,O.jsx)(f,{size:16}),children:`Untitled - Notepad`}),(0,O.jsx)(_,{children:(0,O.jsx)(S,{date:N})})]})})},L={args:{position:`absolute`},render:e=>(0,O.jsx)(P,{height:420,children:(0,O.jsxs)(g,{...e,children:[(0,O.jsx)(y,{banner:`retro-react`,defaultOpen:!0,children:F}),(0,O.jsx)(_,{children:(0,O.jsx)(S,{date:N})})]})})},R={args:{position:`absolute`},render:e=>(0,O.jsx)(P,{children:(0,O.jsx)(g,{...e,children:(0,O.jsxs)(y,{defaultOpen:!0,children:[(0,O.jsx)(x,{icon:(0,O.jsx)(a,{}),children:`Programs`}),(0,O.jsx)(x,{icon:(0,O.jsx)(d,{}),disabled:!0,children:`Documents`}),(0,O.jsx)(v,{}),(0,O.jsx)(x,{icon:(0,O.jsx)(o,{}),children:`Run...`})]})})})},z={args:{position:`absolute`},render:e=>{let[t,n]=(0,D.useState)(!1),[r,i]=(0,D.useState)(`nothing yet`);return(0,O.jsx)(P,{children:(0,O.jsxs)(g,{...e,children:[(0,O.jsxs)(y,{banner:`retro-react`,open:t,onOpenChange:n,children:[(0,O.jsx)(x,{icon:(0,O.jsx)(o,{}),onClick:()=>i(`Run...`),children:`Run...`}),(0,O.jsx)(x,{icon:(0,O.jsx)(u,{}),onClick:()=>i(`Help`),children:`Help`})]}),(0,O.jsxs)(_,{children:[`Menu is `,t?`open`:`closed`,`, last picked: `,r]})]})})}},B={args:{position:`absolute`},render:e=>(0,O.jsx)(P,{height:120,children:(0,O.jsxs)(g,{...e,children:[(0,O.jsx)(C,{}),(0,O.jsx)(C,{icon:(0,O.jsx)(l,{size:16}),children:`Go`}),(0,O.jsx)(C,{disabled:!0})]})})},V={args:{position:`absolute`},render:e=>{let t=[`My Computer`,`Untitled - Notepad`,`A very long document title that does not fit - WordPad`,`Control Panel`,`Recycle Bin`,`Exploring - C:\\`],[n,r]=(0,D.useState)(t[2]);return(0,O.jsx)(P,{height:120,children:(0,O.jsxs)(g,{...e,children:[(0,O.jsx)(y,{children:F}),t.map(e=>(0,O.jsx)(b,{icon:(0,O.jsx)(a,{size:16}),active:e===n,onClick:()=>r(e),children:e},e)),(0,O.jsx)(_,{children:(0,O.jsx)(S,{date:N})})]})})}},H={args:{position:`absolute`},render:e=>(0,O.jsx)(P,{height:120,children:(0,O.jsxs)(g,{...e,children:[(0,O.jsx)(C,{}),(0,O.jsx)(_,{children:(0,O.jsx)(S,{})})]})})},U=[{id:`floppy`,label:`3½ Floppy (A:)`,icon:(0,O.jsx)(d,{})},{id:`c`,label:`System (C:)`,icon:(0,O.jsx)(l,{})},{id:`d`,label:`Games (D:)`,icon:(0,O.jsx)(a,{})},{id:`settings`,label:`Control Panel`,icon:(0,O.jsx)(c,{})},{id:`docs`,label:`My Documents`,icon:(0,O.jsx)(a,{})},{id:`bin`,label:`Recycle Bin`,icon:(0,O.jsx)(p,{})}],W=[{id:`computer`,label:`My Computer`,icon:(0,O.jsx)(l,{})},{id:`documents`,label:`My Documents`,icon:(0,O.jsx)(a,{})},{id:`notepad`,label:`Notepad`,icon:(0,O.jsx)(f,{})},{id:`bin`,label:`Recycle Bin`,icon:(0,O.jsx)(p,{})}],G=()=>{let[e,t]=(0,D.useState)(`computer`),[n,r]=(0,D.useState)([`c`]),i=U.find(e=>e.id===n[0]);return(0,O.jsxs)(P,{height:`100vh`,children:[(0,O.jsx)(`div`,{style:{position:`absolute`,top:16,left:12,display:`flex`,flexDirection:`column`,gap:20},children:W.map(e=>(0,O.jsx)(ae,{icon:e.icon,label:e.label,defaultSelected:e.id===`documents`},e.id))}),(0,O.jsx)(m,{title:`Untitled - Notepad`,icon:(0,O.jsx)(f,{size:16}),defaultPosition:{x:800,y:150},defaultSize:{width:420,height:320},active:e===`notepad`,onActivate:()=>t(`notepad`),children:(0,O.jsx)(`textarea`,{"aria-label":`Notepad text`,defaultValue:`retro-react

Windows 95 style components for React.

- Taskbar and Start menu
- Desktop icons
- Toolbar, status bar and list view`,style:{display:`block`,boxSizing:`border-box`,width:`calc(100% + 16px)`,height:`calc(100% + 16px)`,margin:-8,padding:4,border:`1px solid`,borderColor:`#808080 #fff #fff #808080`,boxShadow:`inset 1px 1px 0 #000, inset -1px -1px 0 #dfdfdf`,borderRadius:0,background:`#fff`,font:`13px "Courier New", monospace`,resize:`none`}})}),(0,O.jsx)(m,{title:`My Computer`,icon:(0,O.jsx)(l,{size:16}),defaultPosition:{x:250,y:60},defaultSize:{width:520,height:360},active:e===`computer`,onActivate:()=>t(`computer`),children:(0,O.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,height:`calc(100% + 16px)`,margin:-8},children:[(0,O.jsxs)(se,{"aria-label":`Navigation`,children:[(0,O.jsx)(w,{children:`Back`}),(0,O.jsx)(w,{disabled:!0,children:`Forward`}),(0,O.jsx)(w,{children:`Up`}),(0,O.jsx)(T,{}),(0,O.jsx)(w,{children:`Cut`}),(0,O.jsx)(w,{children:`Copy`}),(0,O.jsx)(w,{children:`Paste`}),(0,O.jsx)(T,{}),(0,O.jsx)(w,{active:!0,children:`Large Icons`}),(0,O.jsx)(w,{children:`Details`})]}),(0,O.jsx)(de,{"aria-label":`My Computer`,items:U,selectedIds:n,onSelectionChange:r,sx:{flex:1,minHeight:0}}),(0,O.jsxs)(le,{sizeGrip:!0,children:[(0,O.jsxs)(E,{grow:!0,children:[n.length,` object(s) selected`]}),(0,O.jsx)(E,{sx:{width:160},children:i?.label})]})]})}),(0,O.jsxs)(g,{position:`absolute`,children:[(0,O.jsx)(y,{banner:`retro-react`,defaultOpen:!0,children:F}),(0,O.jsx)(b,{icon:(0,O.jsx)(l,{size:16}),active:e===`computer`,onClick:()=>t(`computer`),children:`My Computer`}),(0,O.jsx)(b,{icon:(0,O.jsx)(f,{size:16}),active:e===`notepad`,onClick:()=>t(`notepad`),children:`Untitled - Notepad`}),(0,O.jsx)(_,{children:(0,O.jsx)(S,{date:N})})]})]})},K={render:()=>(0,O.jsx)(G,{})},q=k(`start`),J=e=>()=>q(e),Y=(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(h,{icon:(0,O.jsx)(a,{size:16}),submenu:(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(h,{icon:(0,O.jsx)(f,{size:16}),onClick:J(`Notepad`),children:`Notepad`}),(0,O.jsx)(h,{icon:(0,O.jsx)(d,{size:16}),onClick:J(`WordPad`),children:`WordPad`})]}),children:`Accessories`}),(0,O.jsx)(h,{icon:(0,O.jsx)(a,{size:16}),submenu:(0,O.jsx)(h,{children:`Solitaire`}),children:`Games`}),(0,O.jsx)(h,{icon:(0,O.jsx)(s,{size:16}),onClick:J(`Explorer`),children:`Explorer`})]}),X=(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(x,{icon:(0,O.jsx)(a,{}),submenu:Y,children:`Programs`}),(0,O.jsx)(x,{icon:(0,O.jsx)(c,{}),submenu:(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(h,{icon:(0,O.jsx)(c,{size:16}),children:`Control Panel`}),(0,O.jsx)(h,{icon:(0,O.jsx)(l,{size:16}),children:`Printers`})]}),children:`Settings`}),(0,O.jsx)(x,{icon:(0,O.jsx)(u,{}),children:`Help`}),(0,O.jsx)(x,{icon:(0,O.jsx)(o,{}),children:`Run...`}),(0,O.jsx)(v,{}),(0,O.jsx)(x,{icon:(0,O.jsx)(l,{screen:`#000`}),children:`Shut Down...`})]}),Z={args:{position:`absolute`},parameters:{docs:{description:{story:"Programs and Settings open submenus of `MenuItem`s with 16px icons. Hover an entry or press Right to open its submenu, and Left or Escape to close it. Choosing an item in any submenu closes the Start menu."}}},render:e=>(0,O.jsx)(P,{height:420,children:(0,O.jsxs)(g,{...e,children:[(0,O.jsx)(y,{banner:`retro-react`,children:X}),(0,O.jsx)(_,{children:(0,O.jsx)(S,{date:N})})]})})},Q={...Z,parameters:{docs:{description:{story:`The same Start menu, opened from the keyboard down to Accessories.`}}},play:async({canvasElement:e})=>{j(e).getByRole(`button`,{name:`Start`}).focus(),await A.keyboard(`{ArrowDown}{ArrowRight}{ArrowRight}`)}},$=[`Default`,`StartMenuOpen`,`StartMenuWithoutBanner`,`ControlledStartMenu`,`StartButtonOnly`,`ManyWindows`,`LiveClock`,`Desktop`,`StartMenuWithSubmenus`,`StartMenuWithSubmenusOpen`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	args: { position: 'absolute' },
	render: (args) => (
		<Stage>
			<Taskbar {...args}>
				<StartMenu banner="retro-react">{menuItems}</StartMenu>
				<TaskbarButton icon={<ComputerIcon size={16} />} active>
					My Computer
				</TaskbarButton>
				<TaskbarButton icon={<NotepadIcon size={16} />}>
					Untitled - Notepad
				</TaskbarButton>
				<TaskbarTray>
					<TaskbarClock date={FOUR_TWENTY} />
				</TaskbarTray>
			</Taskbar>
		</Stage>
	),
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	args: { position: 'absolute' },
	render: (args) => (
		<Stage height={420}>
			<Taskbar {...args}>
				<StartMenu banner="retro-react" defaultOpen>
					{menuItems}
				</StartMenu>
				<TaskbarTray>
					<TaskbarClock date={FOUR_TWENTY} />
				</TaskbarTray>
			</Taskbar>
		</Stage>
	),
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	args: { position: 'absolute' },
	render: (args) => (
		<Stage>
			<Taskbar {...args}>
				<StartMenu defaultOpen>
					<StartMenuItem icon={<FolderIcon />}>Programs</StartMenuItem>
					<StartMenuItem icon={<DocumentIcon />} disabled>
						Documents
					</StartMenuItem>
					<StartMenuSeparator />
					<StartMenuItem icon={<RunIcon />}>Run...</StartMenuItem>
				</StartMenu>
			</Taskbar>
		</Stage>
	),
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	args: { position: 'absolute' },
	render: (args) => {
		const [open, setOpen] = useState(false);
		const [last, setLast] = useState('nothing yet');
		return (
			<Stage>
				<Taskbar {...args}>
					<StartMenu banner="retro-react" open={open} onOpenChange={setOpen}>
						<StartMenuItem icon={<RunIcon />} onClick={() => setLast('Run...')}>
							Run...
						</StartMenuItem>
						<StartMenuItem icon={<HelpIcon />} onClick={() => setLast('Help')}>
							Help
						</StartMenuItem>
					</StartMenu>
					<TaskbarTray>
						Menu is {open ? 'open' : 'closed'}, last picked: {last}
					</TaskbarTray>
				</Taskbar>
			</Stage>
		);
	},
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
	args: { position: 'absolute' },
	render: (args) => (
		<Stage height={120}>
			<Taskbar {...args}>
				<StartButton />
				<StartButton icon={<ComputerIcon size={16} />}>Go</StartButton>
				<StartButton disabled />
			</Taskbar>
		</Stage>
	),
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
	args: { position: 'absolute' },
	render: (args) => {
		const titles = [
			'My Computer',
			'Untitled - Notepad',
			'A very long document title that does not fit - WordPad',
			'Control Panel',
			'Recycle Bin',
			'Exploring - C:\\\\',
		];
		const [active, setActive] = useState(titles[2]);
		return (
			<Stage height={120}>
				<Taskbar {...args}>
					<StartMenu>{menuItems}</StartMenu>
					{titles.map((title) => (
						<TaskbarButton
							key={title}
							icon={<FolderIcon size={16} />}
							active={title === active}
							onClick={() => setActive(title)}
						>
							{title}
						</TaskbarButton>
					))}
					<TaskbarTray>
						<TaskbarClock date={FOUR_TWENTY} />
					</TaskbarTray>
				</Taskbar>
			</Stage>
		);
	},
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
	args: { position: 'absolute' },
	render: (args) => (
		<Stage height={120}>
			<Taskbar {...args}>
				<StartButton />
				<TaskbarTray>
					<TaskbarClock />
				</TaskbarTray>
			</Taskbar>
		</Stage>
	),
}`,...H.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
	render: () => <DesktopScene />,
}`,...K.parameters?.docs?.source},description:{story:`Taskbar, Start menu, desktop icons and windows put together.`,...K.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
	args: { position: 'absolute' },
	parameters: {
		docs: {
			description: {
				story:
					'Programs and Settings open submenus of \`MenuItem\`s with 16px icons. Hover an entry or press Right to open its submenu, and Left or Escape to close it. Choosing an item in any submenu closes the Start menu.',
			},
		},
	},
	render: (args) => (
		<Stage height={420}>
			<Taskbar {...args}>
				<StartMenu banner="retro-react">{startMenuWithSubmenus}</StartMenu>
				<TaskbarTray>
					<TaskbarClock date={FOUR_TWENTY} />
				</TaskbarTray>
			</Taskbar>
		</Stage>
	),
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
	...StartMenuWithSubmenus,
	parameters: {
		docs: {
			description: {
				story:
					'The same Start menu, opened from the keyboard down to Accessories.',
			},
		},
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		canvas.getByRole('button', { name: 'Start' }).focus();
		await userEvent.keyboard('{ArrowDown}{ArrowRight}{ArrowRight}');
	},
}`,...Q.parameters?.docs?.source}}}})))()}fe();export{z as ControlledStartMenu,I as Default,K as Desktop,H as LiveClock,V as ManyWindows,B as StartButtonOnly,L as StartMenuOpen,Z as StartMenuWithSubmenus,Q as StartMenuWithSubmenusOpen,R as StartMenuWithoutBanner,$ as __namedExportsOrder,M as default};