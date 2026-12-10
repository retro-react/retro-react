import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{a as r,l as i,n as a,r as o,u as s}from"./icons-BCK1bkHo.js";import{n as c,t as l}from"./Breadcrumbs-BTfRjL1M.js";var u=t({Default:()=>p,FilePath:()=>h,Separators:()=>m,Truncated:()=>g,WithDisabledItem:()=>_,__namedExportsOrder:()=>v,default:()=>f}),d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{s(),c(),d=n(),f={title:`More components/Breadcrumbs`,id:`components-breadcrumbs`,component:l,parameters:{layout:`padded`},argTypes:{items:{description:"Array of breadcrumb items. Each item supports `text`, `href`, `icon`, `active`, `disabled`, and `onClick`."},separator:{control:{type:`select`},options:[`arrow`,`backslash`,`dot`,`pipe`],description:`Visual separator between items.`},maxItems:{control:{type:`number`,min:2,max:10},description:`Maximum items shown before middle items collapse into an ellipsis.`},showCopyButton:{control:`boolean`,description:`Shows a button that copies the full path to the clipboard.`},onCopy:{action:`copied`,description:`Called with the joined path string after copy succeeds.`}}},p={args:{items:[{text:`Home`,href:`#`,icon:(0,d.jsx)(a,{size:16})},{text:`Products`,href:`#`,icon:(0,d.jsx)(r,{size:16})},{text:`Software`,href:`#`,icon:(0,d.jsx)(r,{size:16})},{text:`Utilities`,active:!0,icon:(0,d.jsx)(i,{size:16})}],separator:`arrow`,showCopyButton:!0}},m={render:e=>(0,d.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,d.jsx)(l,{...e,separator:`arrow`,"aria-label":`Breadcrumbs, arrow separator`}),(0,d.jsx)(l,{...e,separator:`backslash`,"aria-label":`Breadcrumbs, backslash separator`}),(0,d.jsx)(l,{...e,separator:`dot`,"aria-label":`Breadcrumbs, dot separator`}),(0,d.jsx)(l,{...e,separator:`pipe`,"aria-label":`Breadcrumbs, pipe separator`})]}),args:{items:[{text:`Home`,href:`#`},{text:`Category`,href:`#`},{text:`Current`,active:!0}]}},h={args:{items:[{text:`C:\\`,href:`#`,icon:(0,d.jsx)(a,{size:16})},{text:`Windows`,href:`#`,icon:(0,d.jsx)(r,{size:16})},{text:`System32`,href:`#`,icon:(0,d.jsx)(r,{size:16})},{text:`drivers`,active:!0,icon:(0,d.jsx)(r,{size:16})}],separator:`backslash`,showCopyButton:!0}},g={args:{items:[{text:`Root`,href:`#`},{text:`Category`,href:`#`},{text:`Subcategory`,href:`#`},{text:`Section`,href:`#`},{text:`Subsection`,href:`#`},{text:`Current Page`,active:!0}],maxItems:4,separator:`arrow`}},_={args:{items:[{text:`Home`,href:`#`,icon:(0,d.jsx)(a,{size:16})},{text:`Restricted`,disabled:!0,icon:(0,d.jsx)(r,{size:16})},{text:`Documents`,href:`#`,icon:(0,d.jsx)(r,{size:16})},{text:`Current`,active:!0,icon:(0,d.jsx)(o,{size:16})}],separator:`arrow`}},v=[`Default`,`Separators`,`FilePath`,`Truncated`,`WithDisabledItem`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
	render: (args) => (
		<div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
			<Breadcrumbs
				{...args}
				separator="arrow"
				aria-label="Breadcrumbs, arrow separator"
			/>
			<Breadcrumbs
				{...args}
				separator="backslash"
				aria-label="Breadcrumbs, backslash separator"
			/>
			<Breadcrumbs
				{...args}
				separator="dot"
				aria-label="Breadcrumbs, dot separator"
			/>
			<Breadcrumbs
				{...args}
				separator="pipe"
				aria-label="Breadcrumbs, pipe separator"
			/>
		</div>
	),
	args: {
		items: [
			{ text: 'Home', href: '#' },
			{ text: 'Category', href: '#' },
			{ text: 'Current', active: true },
		],
	},
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
	args: {
		items: [
			{ text: 'Home', href: '#', icon: <ComputerIcon size={16} /> },
			{ text: 'Restricted', disabled: true, icon: <FolderIcon size={16} /> },
			{ text: 'Documents', href: '#', icon: <FolderIcon size={16} /> },
			{ text: 'Current', active: true, icon: <DocumentIcon size={16} /> },
		],
		separator: 'arrow',
	},
}`,..._.parameters?.docs?.source}}}})))()}export{y as n,u as t};