import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{a as r,c as i,i as a,l as o,n as s,o as c,r as l,s as u,t as d,u as f}from"./icons-BCK1bkHo.js";import{n as p,t as m}from"./Window-BgDkfGi3.js";import{a as h,c as g,i as _,l as v,n as y,o as b,r as x,s as S,t as C}from"./Taskbar-C0vUu3tV.js";import{n as w,t as T}from"./DesktopIcon-DGRP-0co.js";import{i as E,n as D,r as O,t as k}from"./Toolbar-Bt-AmrHi.js";import{n as A,r as j,t as M}from"./StatusBar-ByOT9ky3.js";import{n as N,t as P}from"./ListView-DdlqFZeI.js";var F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{F=t(),w(),N(),j(),E(),p(),v(),f(),I=n(),L={title:`Components/Taskbar`,component:h,parameters:{layout:`fullscreen`}},R=new Date(1998,5,25,16,20),z=({children:e,height:t=360})=>(0,I.jsx)(`div`,{style:{position:`relative`,height:t,background:`#008080`,overflow:`hidden`},children:e}),B=(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(x,{icon:(0,I.jsx)(r,{}),children:`Programs`}),(0,I.jsx)(x,{icon:(0,I.jsx)(l,{}),children:`Documents`}),(0,I.jsx)(x,{icon:(0,I.jsx)(o,{}),children:`Settings`}),(0,I.jsx)(x,{icon:(0,I.jsx)(a,{}),children:`Find`}),(0,I.jsx)(x,{icon:(0,I.jsx)(c,{}),children:`Help`}),(0,I.jsx)(x,{icon:(0,I.jsx)(i,{}),children:`Run...`}),(0,I.jsx)(_,{}),(0,I.jsx)(x,{icon:(0,I.jsx)(s,{screen:`#000`}),children:`Shut Down...`})]}),V={args:{position:`absolute`},render:e=>(0,I.jsx)(z,{children:(0,I.jsxs)(h,{...e,children:[(0,I.jsx)(y,{banner:`retro-react`,children:B}),(0,I.jsx)(b,{icon:(0,I.jsx)(s,{size:16}),active:!0,children:`My Computer`}),(0,I.jsx)(b,{icon:(0,I.jsx)(u,{size:16}),children:`Untitled - Notepad`}),(0,I.jsx)(g,{children:(0,I.jsx)(S,{date:R})})]})})},H={args:{position:`absolute`},render:e=>(0,I.jsx)(z,{height:420,children:(0,I.jsxs)(h,{...e,children:[(0,I.jsx)(y,{banner:`retro-react`,defaultOpen:!0,children:B}),(0,I.jsx)(g,{children:(0,I.jsx)(S,{date:R})})]})})},U={args:{position:`absolute`},render:e=>(0,I.jsx)(z,{children:(0,I.jsx)(h,{...e,children:(0,I.jsxs)(y,{defaultOpen:!0,children:[(0,I.jsx)(x,{icon:(0,I.jsx)(r,{}),children:`Programs`}),(0,I.jsx)(x,{icon:(0,I.jsx)(l,{}),disabled:!0,children:`Documents`}),(0,I.jsx)(_,{}),(0,I.jsx)(x,{icon:(0,I.jsx)(i,{}),children:`Run...`})]})})})},W={args:{position:`absolute`},render:e=>{let[t,n]=(0,F.useState)(!1),[r,a]=(0,F.useState)(`nothing yet`);return(0,I.jsx)(z,{children:(0,I.jsxs)(h,{...e,children:[(0,I.jsxs)(y,{banner:`retro-react`,open:t,onOpenChange:n,children:[(0,I.jsx)(x,{icon:(0,I.jsx)(i,{}),onClick:()=>a(`Run...`),children:`Run...`}),(0,I.jsx)(x,{icon:(0,I.jsx)(c,{}),onClick:()=>a(`Help`),children:`Help`})]}),(0,I.jsxs)(g,{children:[`Menu is `,t?`open`:`closed`,`, last picked: `,r]})]})})}},G={args:{position:`absolute`},render:e=>(0,I.jsx)(z,{height:120,children:(0,I.jsxs)(h,{...e,children:[(0,I.jsx)(C,{}),(0,I.jsx)(C,{icon:(0,I.jsx)(s,{size:16}),children:`Go`}),(0,I.jsx)(C,{disabled:!0})]})})},K={args:{position:`absolute`},render:e=>{let t=[`My Computer`,`Untitled - Notepad`,`A very long document title that does not fit - WordPad`,`Control Panel`,`Recycle Bin`,`Exploring - C:\\`],[n,i]=(0,F.useState)(t[2]);return(0,I.jsx)(z,{height:120,children:(0,I.jsxs)(h,{...e,children:[(0,I.jsx)(y,{children:B}),t.map(e=>(0,I.jsx)(b,{icon:(0,I.jsx)(r,{size:16}),active:e===n,onClick:()=>i(e),children:e},e)),(0,I.jsx)(g,{children:(0,I.jsx)(S,{date:R})})]})})}},q={args:{position:`absolute`},render:e=>(0,I.jsx)(z,{height:120,children:(0,I.jsxs)(h,{...e,children:[(0,I.jsx)(C,{}),(0,I.jsx)(g,{children:(0,I.jsx)(S,{})})]})})},J=[{id:`floppy`,label:`3½ Floppy (A:)`,icon:(0,I.jsx)(l,{})},{id:`c`,label:`System (C:)`,icon:(0,I.jsx)(s,{})},{id:`d`,label:`Games (D:)`,icon:(0,I.jsx)(r,{})},{id:`settings`,label:`Control Panel`,icon:(0,I.jsx)(o,{})},{id:`docs`,label:`My Documents`,icon:(0,I.jsx)(r,{})},{id:`bin`,label:`Recycle Bin`,icon:(0,I.jsx)(d,{})}],Y=[{id:`computer`,label:`My Computer`,icon:(0,I.jsx)(s,{})},{id:`documents`,label:`My Documents`,icon:(0,I.jsx)(r,{})},{id:`notepad`,label:`Notepad`,icon:(0,I.jsx)(u,{})},{id:`bin`,label:`Recycle Bin`,icon:(0,I.jsx)(d,{})}],X=()=>{let[e,t]=(0,F.useState)(`computer`),[n,r]=(0,F.useState)([`c`]),i=J.find(e=>e.id===n[0]);return(0,I.jsxs)(z,{height:`100vh`,children:[(0,I.jsx)(`div`,{style:{position:`absolute`,top:16,left:12,display:`flex`,flexDirection:`column`,gap:20},children:Y.map(e=>(0,I.jsx)(T,{icon:e.icon,label:e.label,defaultSelected:e.id===`documents`},e.id))}),(0,I.jsx)(m,{title:`Untitled - Notepad`,icon:(0,I.jsx)(u,{size:16}),defaultPosition:{x:800,y:150},defaultSize:{width:420,height:320},active:e===`notepad`,onActivate:()=>t(`notepad`),children:(0,I.jsx)(`textarea`,{"aria-label":`Notepad text`,defaultValue:`retro-react

Windows 95 style components for React.

- Taskbar and Start menu
- Desktop icons
- Toolbar, status bar and list view`,style:{display:`block`,boxSizing:`border-box`,width:`calc(100% + 16px)`,height:`calc(100% + 16px)`,margin:-8,padding:4,border:`1px solid`,borderColor:`#808080 #fff #fff #808080`,boxShadow:`inset 1px 1px 0 #000, inset -1px -1px 0 #dfdfdf`,borderRadius:0,background:`#fff`,font:`13px "Courier New", monospace`,resize:`none`}})}),(0,I.jsx)(m,{title:`My Computer`,icon:(0,I.jsx)(s,{size:16}),defaultPosition:{x:250,y:60},defaultSize:{width:520,height:360},active:e===`computer`,onActivate:()=>t(`computer`),children:(0,I.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,height:`calc(100% + 16px)`,margin:-8},children:[(0,I.jsxs)(k,{"aria-label":`Navigation`,children:[(0,I.jsx)(D,{children:`Back`}),(0,I.jsx)(D,{disabled:!0,children:`Forward`}),(0,I.jsx)(D,{children:`Up`}),(0,I.jsx)(O,{}),(0,I.jsx)(D,{children:`Cut`}),(0,I.jsx)(D,{children:`Copy`}),(0,I.jsx)(D,{children:`Paste`}),(0,I.jsx)(O,{}),(0,I.jsx)(D,{active:!0,children:`Large Icons`}),(0,I.jsx)(D,{children:`Details`})]}),(0,I.jsx)(P,{"aria-label":`My Computer`,items:J,selectedIds:n,onSelectionChange:r,sx:{flex:1,minHeight:0}}),(0,I.jsxs)(M,{sizeGrip:!0,children:[(0,I.jsxs)(A,{grow:!0,children:[n.length,` object(s) selected`]}),(0,I.jsx)(A,{sx:{width:160},children:i?.label})]})]})}),(0,I.jsxs)(h,{position:`absolute`,children:[(0,I.jsx)(y,{banner:`retro-react`,defaultOpen:!0,children:B}),(0,I.jsx)(b,{icon:(0,I.jsx)(s,{size:16}),active:e===`computer`,onClick:()=>t(`computer`),children:`My Computer`}),(0,I.jsx)(b,{icon:(0,I.jsx)(u,{size:16}),active:e===`notepad`,onClick:()=>t(`notepad`),children:`Untitled - Notepad`}),(0,I.jsx)(g,{children:(0,I.jsx)(S,{date:R})})]})]})},Z={render:()=>(0,I.jsx)(X,{})},Q=[`Default`,`StartMenuOpen`,`StartMenuWithoutBanner`,`ControlledStartMenu`,`StartButtonOnly`,`ManyWindows`,`LiveClock`,`Desktop`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
	render: () => <DesktopScene />,
}`,...Z.parameters?.docs?.source},description:{story:`Taskbar, Start menu, desktop icons and windows put together.`,...Z.parameters?.docs?.description}}}})))()}$();export{W as ControlledStartMenu,V as Default,Z as Desktop,q as LiveClock,K as ManyWindows,G as StartButtonOnly,H as StartMenuOpen,U as StartMenuWithoutBanner,Q as __namedExportsOrder,L as default};