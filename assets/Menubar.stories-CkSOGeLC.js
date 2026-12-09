import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{n,t as r}from"./runtime-hcWY2Y2d.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{n as a,t as o}from"./Modal-DeiOa7vl.js";import{i as s,n as c,r as l}from"./Menu-DWM7mSBG.js";import{n as u,r as d,t as f}from"./Menubar-C--hrzrH.js";var p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{r(),p=t(),s(),a(),d(),m=i(),n(),{action:h}=__STORYBOOK_MODULE_ACTIONS__,g={title:`Components/Menubar`,component:f,subcomponents:{MenubarMenu:u},parameters:{layout:`fullscreen`},decorators:[e=>(0,m.jsx)(`div`,{style:{minHeight:280,background:`#ffffff`},children:(0,m.jsx)(e,{})})]},_=h(`pick`),v={render:e=>(0,m.jsxs)(f,{...e,children:[(0,m.jsxs)(u,{label:`File`,children:[(0,m.jsx)(c,{onClick:()=>_(`New`),children:`New`}),(0,m.jsx)(c,{onClick:()=>_(`Open`),children:`Open...`}),(0,m.jsx)(c,{onClick:()=>_(`Save`),children:`Save`}),(0,m.jsx)(c,{disabled:!0,children:`Print...`}),(0,m.jsx)(l,{}),(0,m.jsx)(c,{onClick:()=>_(`Exit`),children:`Exit`})]}),(0,m.jsxs)(u,{label:`Edit`,children:[(0,m.jsx)(c,{disabled:!0,children:`Undo`}),(0,m.jsx)(c,{onClick:()=>_(`Cut`),children:`Cut`}),(0,m.jsx)(c,{onClick:()=>_(`Copy`),children:`Copy`}),(0,m.jsx)(c,{onClick:()=>_(`Paste`),children:`Paste`})]}),(0,m.jsxs)(u,{label:`Search`,children:[(0,m.jsx)(c,{onClick:()=>_(`Find`),children:`Find...`}),(0,m.jsx)(c,{onClick:()=>_(`Find Next`),children:`Find Next`})]}),(0,m.jsxs)(u,{label:`Help`,children:[(0,m.jsx)(c,{onClick:()=>_(`Help Topics`),children:`Help Topics`}),(0,m.jsx)(c,{onClick:()=>_(`About`),children:`About Notepad`})]})]})},y={render:e=>(0,m.jsxs)(f,{...e,children:[(0,m.jsxs)(u,{label:`File`,mnemonic:`F`,children:[(0,m.jsx)(c,{onClick:()=>_(`New`),children:`New`}),(0,m.jsx)(c,{onClick:()=>_(`Open`),children:`Open...`})]}),(0,m.jsxs)(u,{label:`Edit`,mnemonic:`E`,children:[(0,m.jsx)(c,{onClick:()=>_(`Cut`),children:`Cut`}),(0,m.jsx)(c,{onClick:()=>_(`Copy`),children:`Copy`})]}),(0,m.jsxs)(u,{label:`Format`,mnemonic:`o`,children:[(0,m.jsx)(c,{onClick:()=>_(`Word Wrap`),children:`Word Wrap`}),(0,m.jsx)(c,{onClick:()=>_(`Font`),children:`Font...`})]}),(0,m.jsx)(u,{label:`Help`,mnemonic:`H`,children:(0,m.jsx)(c,{onClick:()=>_(`About`),children:`About Notepad`})})]})},b={render:e=>(0,m.jsxs)(f,{...e,children:[(0,m.jsxs)(u,{label:`File`,mnemonic:`F`,defaultOpen:!0,children:[(0,m.jsx)(c,{onClick:()=>_(`New`),children:`New`}),(0,m.jsx)(c,{onClick:()=>_(`Open`),children:`Open...`}),(0,m.jsx)(c,{onClick:()=>_(`Save`),children:`Save`}),(0,m.jsx)(c,{disabled:!0,children:`Print...`}),(0,m.jsx)(l,{}),(0,m.jsx)(c,{onClick:()=>_(`Exit`),children:`Exit`})]}),(0,m.jsxs)(u,{label:`Edit`,mnemonic:`E`,children:[(0,m.jsx)(c,{onClick:()=>_(`Cut`),children:`Cut`}),(0,m.jsx)(c,{onClick:()=>_(`Copy`),children:`Copy`})]})]})},x={render:e=>(0,m.jsxs)(f,{...e,children:[(0,m.jsx)(u,{label:`File`,children:(0,m.jsx)(c,{onClick:()=>_(`New`),children:`New`})}),(0,m.jsx)(u,{label:`Edit`,disabled:!0,children:(0,m.jsx)(c,{children:`Cut`})}),(0,m.jsx)(u,{label:`Help`,children:(0,m.jsx)(c,{onClick:()=>_(`About`),children:`About Notepad`})})]})},S=()=>{let[e,t]=(0,p.useState)(!0);return(0,m.jsxs)(`div`,{style:{padding:16},children:[(0,m.jsx)(`button`,{type:`button`,onClick:()=>t(!0),children:`Open dialog`}),(0,m.jsxs)(o,{open:e,onClose:()=>t(!1),title:`Notepad`,children:[(0,m.jsxs)(f,{children:[(0,m.jsxs)(u,{label:`File`,mnemonic:`F`,children:[(0,m.jsx)(c,{onClick:()=>_(`New`),children:`New`}),(0,m.jsx)(c,{onClick:()=>_(`Open`),children:`Open...`}),(0,m.jsx)(l,{}),(0,m.jsx)(c,{onClick:()=>t(!1),children:`Exit`})]}),(0,m.jsxs)(u,{label:`Edit`,mnemonic:`E`,children:[(0,m.jsx)(c,{onClick:()=>_(`Cut`),children:`Cut`}),(0,m.jsx)(c,{onClick:()=>_(`Copy`),children:`Copy`})]})]}),(0,m.jsx)(`p`,{style:{margin:`12px 4px`},children:`Escape closes an open menu first, then the dialog.`})]})]})},C={parameters:{docs:{description:{story:`The dropdown opens under its entry inside a Modal, which is a transformed element, and Escape closes the menu before the dialog.`}}},render:()=>(0,m.jsx)(S,{})},w=[`Default`,`WithMnemonics`,`OpenByDefault`,`DisabledMenu`,`InsideModal`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			description: {
				story:
					'The dropdown opens under its entry inside a Modal, which is a transformed element, and Escape closes the menu before the dialog.',
			},
		},
	},
	render: () => <MenubarInModal />,
}`,...C.parameters?.docs?.source}}}})))()}T();export{v as Default,x as DisabledMenu,C as InsideModal,b as OpenByDefault,y as WithMnemonics,w as __namedExportsOrder,g as default};