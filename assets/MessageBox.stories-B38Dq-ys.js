import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{n,t as r}from"./runtime-hcWY2Y2d.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{n as a,t as o}from"./Button-Cr4Cl1H7.js";import{n as s,t as c}from"./MessageBox-D5s8bi-i.js";var l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{r(),l=t(),a(),s(),u=i(),n(),{action:d}=__STORYBOOK_MODULE_ACTIONS__,f={title:`Menus and dialogs/MessageBox`,id:`components-messagebox`,component:c,parameters:{layout:`fullscreen`},argTypes:{icon:{control:{type:`radio`},options:[`info`,`warning`,`error`,`question`]},buttons:{control:{type:`radio`},options:[`ok`,`okCancel`,`yesNo`,`yesNoCancel`,`retryCancel`]}},args:{open:!0,onAction:d(`onAction`),onClose:d(`onClose`)},decorators:[e=>(0,u.jsx)(`div`,{style:{minHeight:260,background:`#008080`},children:(0,u.jsx)(e,{})})]},p={args:{title:`Windows`,icon:`info`,children:`The operation completed successfully.`}},m={args:{title:`Notepad`,icon:`warning`,buttons:`yesNoCancel`,children:(0,u.jsxs)(u.Fragment,{children:[`The text in the Untitled file has changed.`,(0,u.jsx)(`br`,{}),(0,u.jsx)(`br`,{}),`Do you want to save the changes?`]})}},h={args:{title:`Error Copying File`,icon:`error`,buttons:`retryCancel`,children:`Cannot copy Setup: The disk is write-protected. Remove the write-protection or use another disk.`}},g={args:{title:`Confirm File Delete`,icon:`question`,buttons:`yesNo`,defaultButton:`no`,children:`Are you sure you want to send 'Readme.txt' to the Recycle Bin?`}},_={args:{title:`Format - 3½ Floppy (A:)`,icon:`warning`,buttons:`okCancel`,children:`Formatting will erase all data on this disk.`}},v={args:{title:`About`,children:`retro-react, a Windows 95 styled component library.`}},y={render:e=>{let[t,n]=(0,l.useState)(!1);return(0,u.jsxs)(`div`,{style:{padding:16},children:[(0,u.jsx)(o,{variant:`secondary`,type:`button`,onClick:()=>n(!0),children:`Shut Down...`}),(0,u.jsx)(c,{...e,open:t,onClose:()=>n(!1),title:`Shut Down Windows`,icon:`question`,buttons:`yesNo`,children:`Are you sure you want to shut down your computer?`})]})}},b=[`Default`,`Warning`,`Error`,`Question`,`OkCancel`,`WithoutIcon`,`OpenedFromButton`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
	args: {
		title: 'Windows',
		icon: 'info',
		children: 'The operation completed successfully.',
	},
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
	args: {
		title: 'Notepad',
		icon: 'warning',
		buttons: 'yesNoCancel',
		children: (
			<>
				The text in the Untitled file has changed.
				<br />
				<br />
				Do you want to save the changes?
			</>
		),
	},
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
	args: {
		title: 'Error Copying File',
		icon: 'error',
		buttons: 'retryCancel',
		children:
			'Cannot copy Setup: The disk is write-protected. Remove the write-protection or use another disk.',
	},
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
	args: {
		title: 'Confirm File Delete',
		icon: 'question',
		buttons: 'yesNo',
		defaultButton: 'no',
		children: "Are you sure you want to send 'Readme.txt' to the Recycle Bin?",
	},
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
	args: {
		title: 'Format - 3½ Floppy (A:)',
		icon: 'warning',
		buttons: 'okCancel',
		children: 'Formatting will erase all data on this disk.',
	},
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	args: {
		title: 'About',
		children: 'retro-react, a Windows 95 styled component library.',
	},
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	render: (args) => {
		const [open, setOpen] = useState(false);
		return (
			<div style={{ padding: 16 }}>
				<Button variant="secondary" type="button" onClick={() => setOpen(true)}>
					Shut Down...
				</Button>
				<MessageBox
					{...args}
					open={open}
					onClose={() => setOpen(false)}
					title="Shut Down Windows"
					icon="question"
					buttons="yesNo"
				>
					Are you sure you want to shut down your computer?
				</MessageBox>
			</div>
		);
	},
}`,...y.parameters?.docs?.source}}}})))()}x();export{p as Default,h as Error,_ as OkCancel,y as OpenedFromButton,g as Question,m as Warning,v as WithoutIcon,b as __namedExportsOrder,f as default};