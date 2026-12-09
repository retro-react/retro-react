import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{a as n,l as r,n as i,r as a,u as o}from"./icons-BCK1bkHo.js";import{n as s,t as c}from"./Breadcrumbs-D87fvYR5.js";var l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{o(),s(),l=t(),u={title:`Components/Breadcrumbs`,component:c,parameters:{layout:`padded`},argTypes:{items:{description:"Array of breadcrumb items. Each item supports `text`, `href`, `icon`, `active`, `disabled`, and `onClick`."},separator:{control:{type:`select`},options:[`arrow`,`backslash`,`dot`,`pipe`],description:`Visual separator between items.`},maxItems:{control:{type:`number`,min:2,max:10},description:`Maximum items shown before middle items collapse into an ellipsis.`},showCopyButton:{control:`boolean`,description:`Shows a button that copies the full path to the clipboard.`},onCopy:{action:`copied`,description:`Called with the joined path string after copy succeeds.`}}},d={args:{items:[{text:`Home`,href:`#`,icon:(0,l.jsx)(i,{size:16})},{text:`Products`,href:`#`,icon:(0,l.jsx)(n,{size:16})},{text:`Software`,href:`#`,icon:(0,l.jsx)(n,{size:16})},{text:`Utilities`,active:!0,icon:(0,l.jsx)(r,{size:16})}],separator:`arrow`,showCopyButton:!0}},f={render:e=>(0,l.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,l.jsx)(c,{...e,separator:`arrow`}),(0,l.jsx)(c,{...e,separator:`backslash`}),(0,l.jsx)(c,{...e,separator:`dot`}),(0,l.jsx)(c,{...e,separator:`pipe`})]}),args:{items:[{text:`Home`,href:`#`},{text:`Category`,href:`#`},{text:`Current`,active:!0}]}},p={args:{items:[{text:`C:\\`,href:`#`,icon:(0,l.jsx)(i,{size:16})},{text:`Windows`,href:`#`,icon:(0,l.jsx)(n,{size:16})},{text:`System32`,href:`#`,icon:(0,l.jsx)(n,{size:16})},{text:`drivers`,active:!0,icon:(0,l.jsx)(n,{size:16})}],separator:`backslash`,showCopyButton:!0}},m={args:{items:[{text:`Root`,href:`#`},{text:`Category`,href:`#`},{text:`Subcategory`,href:`#`},{text:`Section`,href:`#`},{text:`Subsection`,href:`#`},{text:`Current Page`,active:!0}],maxItems:4,separator:`arrow`}},h={args:{items:[{text:`Home`,href:`#`,icon:(0,l.jsx)(i,{size:16})},{text:`Restricted`,disabled:!0,icon:(0,l.jsx)(n,{size:16})},{text:`Documents`,href:`#`,icon:(0,l.jsx)(n,{size:16})},{text:`Current`,active:!0,icon:(0,l.jsx)(a,{size:16})}],separator:`arrow`}},g=[`Default`,`Separators`,`FilePath`,`Truncated`,`WithDisabledItem`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
	args: {
		items: [
			{ text: 'Home', href: '#', icon: <ComputerIcon size={16} /> },
			{ text: 'Products', href: '#', icon: <FolderIcon size={16} /> },
			{ text: 'Software', href: '#', icon: <FolderIcon size={16} /> },
			{ text: 'Utilities', active: true, icon: <SettingsIcon size={16} /> },
		],
		separator: 'arrow',
		showCopyButton: true,
	},
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
	render: (args) => (
		<div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
			<Breadcrumbs {...args} separator="arrow" />
			<Breadcrumbs {...args} separator="backslash" />
			<Breadcrumbs {...args} separator="dot" />
			<Breadcrumbs {...args} separator="pipe" />
		</div>
	),
	args: {
		items: [
			{ text: 'Home', href: '#' },
			{ text: 'Category', href: '#' },
			{ text: 'Current', active: true },
		],
	},
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
	args: {
		items: [
			{ text: 'C:\\\\', href: '#', icon: <ComputerIcon size={16} /> },
			{ text: 'Windows', href: '#', icon: <FolderIcon size={16} /> },
			{ text: 'System32', href: '#', icon: <FolderIcon size={16} /> },
			{ text: 'drivers', active: true, icon: <FolderIcon size={16} /> },
		],
		separator: 'backslash',
		showCopyButton: true,
	},
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
	args: {
		items: [
			{ text: 'Root', href: '#' },
			{ text: 'Category', href: '#' },
			{ text: 'Subcategory', href: '#' },
			{ text: 'Section', href: '#' },
			{ text: 'Subsection', href: '#' },
			{ text: 'Current Page', active: true },
		],
		maxItems: 4,
		separator: 'arrow',
	},
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
	args: {
		items: [
			{ text: 'Home', href: '#', icon: <ComputerIcon size={16} /> },
			{ text: 'Restricted', disabled: true, icon: <FolderIcon size={16} /> },
			{ text: 'Documents', href: '#', icon: <FolderIcon size={16} /> },
			{ text: 'Current', active: true, icon: <DocumentIcon size={16} /> },
		],
		separator: 'arrow',
	},
}`,...h.parameters?.docs?.source}}}})))()}_();export{d as Default,p as FilePath,f as Separators,m as Truncated,h as WithDisabledItem,g as __namedExportsOrder,u as default};