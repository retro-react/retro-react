import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{a as r,n as i,t as a,u as o}from"./icons-BCK1bkHo.js";import{n as s,t as c}from"./DesktopIcon-Cb7HFyVb.js";var l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{l=t(),o(),s(),u=n(),d={title:`Desktop shell/DesktopIcon`,id:`components-desktopicon`,component:c,parameters:{layout:`fullscreen`},decorators:[e=>(0,u.jsx)(`div`,{style:{display:`flex`,alignItems:`flex-start`,gap:16,minHeight:160,padding:16,background:`#008080`},children:(0,u.jsx)(e,{})})]},f={args:{icon:(0,u.jsx)(i,{}),label:`My Computer`}},p={args:{icon:(0,u.jsx)(r,{}),label:`My Documents`,selected:!0}},m={args:{icon:(0,u.jsx)(r,{}),label:`Shortcut to Holiday Photos 1998`}},h={args:{icon:(0,u.jsx)(a,{}),label:`Recycle Bin`,disabled:!0}},g=[{id:`computer`,label:`My Computer`,icon:(0,u.jsx)(i,{})},{id:`documents`,label:`My Documents`,icon:(0,u.jsx)(r,{})},{id:`bin`,label:`Recycle Bin`,icon:(0,u.jsx)(a,{})}],_={render:()=>{let[e,t]=(0,l.useState)(null),[n,r]=(0,l.useState)(`nothing yet`);return(0,u.jsxs)(u.Fragment,{children:[g.map(n=>(0,u.jsx)(c,{icon:n.icon,label:n.label,selected:e===n.id,onSelectionChange:e=>t(t=>e?n.id:t===n.id?null:t),onOpen:()=>r(n.label)},n.id)),(0,u.jsxs)(`span`,{style:{color:`#fff`,font:`11px sans-serif`},children:[`Opened: `,n]})]})}},v=[`Default`,`Selected`,`LongLabel`,`Disabled`,`Group`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
	args: {
		icon: <ComputerIcon />,
		label: 'My Computer',
	},
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
	args: {
		icon: <FolderIcon />,
		label: 'My Documents',
		selected: true,
	},
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
	args: {
		icon: <FolderIcon />,
		label: 'Shortcut to Holiday Photos 1998',
	},
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
	args: {
		icon: <BinIcon />,
		label: 'Recycle Bin',
		disabled: true,
	},
}`,...h.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [selectedId, setSelectedId] = useState<string | null>(null);
		const [opened, setOpened] = useState('nothing yet');
		return (
			<>
				{shortcuts.map((shortcut) => (
					<DesktopIcon
						key={shortcut.id}
						icon={shortcut.icon}
						label={shortcut.label}
						selected={selectedId === shortcut.id}
						onSelectionChange={(selected) =>
							setSelectedId((current) =>
								selected
									? shortcut.id
									: current === shortcut.id
										? null
										: current,
							)
						}
						onOpen={() => setOpened(shortcut.label)}
					/>
				))}
				<span style={{ color: '#fff', font: '11px sans-serif' }}>
					Opened: {opened}
				</span>
			</>
		);
	},
}`,..._.parameters?.docs?.source},description:{story:`One selection shared by a group of icons. Double click or press Enter to
open one.`,..._.parameters?.docs?.description}}}})))()}y();export{f as Default,h as Disabled,_ as Group,m as LongLabel,p as Selected,v as __namedExportsOrder,d as default};