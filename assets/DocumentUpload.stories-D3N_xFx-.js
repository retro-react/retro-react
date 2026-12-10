import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./DocumentUpload-DmmYF0E7.js";var a,o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{a=t(),r(),o=n(),s={title:`Form controls/DocumentUpload`,id:`forms-documentupload`,component:i,decorators:[e=>(0,o.jsx)(`div`,{style:{background:`#c0c0c0`,padding:16},children:(0,o.jsx)(e,{})})],argTypes:{color:{control:{type:`select`},options:[`primary`,`secondary`,`success`,`error`,`warn`,`greyscale`,`greyscale-dark`],description:`Color of the dotted rectangle shown while a file is dragged over the well.`},accept:{description:`Comma-separated list of accepted file types, e.g. ".pdf,.png,image/*".`},isUploading:{description:`When true, replaces the prompt with an indeterminate progress bar.`},onChange:{description:"Fired with the selected `File` (or `null` when cleared)."}}},c={args:{color:`primary`,accept:`.pdf,.png,.jpg,.doc,.docx`}},l={args:{color:`primary`,isUploading:!0}},u={render:()=>(0,o.jsxs)(`div`,{style:{display:`grid`,gap:16,gridTemplateColumns:`1fr 1fr`},children:[(0,o.jsx)(i,{color:`primary`}),(0,o.jsx)(i,{color:`success`}),(0,o.jsx)(i,{color:`warn`}),(0,o.jsx)(i,{color:`error`})]})},d={args:{color:`primary`,disabled:!0}},f={render:e=>{let t=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let e=t.current;if(!e)return;let n=new DataTransfer;n.items.add(new File([`hello`],`readme.txt`,{type:`text/plain`,lastModified:new Date(1998,5,25).getTime()})),e.files=n.files,e.dispatchEvent(new Event(`change`,{bubbles:!0}))},[]),(0,o.jsx)(i,{ref:t,...e})}},p=[`Default`,`Uploading`,`Colors`,`Disabled`,`WithFile`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
	args: {
		color: 'primary',
		accept: '.pdf,.png,.jpg,.doc,.docx',
	},
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
	args: {
		color: 'primary',
		isUploading: true,
	},
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'grid', gap: 16, gridTemplateColumns: '1fr 1fr' }}>
			<DocumentUpload color="primary" />
			<DocumentUpload color="success" />
			<DocumentUpload color="warn" />
			<DocumentUpload color="error" />
		</div>
	),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
	args: {
		color: 'primary',
		disabled: true,
	},
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
	render: (args) => {
		const ref = useRef<HTMLInputElement>(null);
		// Picks a file the way a user would, so the selected state shows.
		useEffect(() => {
			const input = ref.current;
			if (!input) return;
			const transfer = new DataTransfer();
			transfer.items.add(
				new File(['hello'], 'readme.txt', {
					type: 'text/plain',
					lastModified: new Date(1998, 5, 25).getTime(),
				}),
			);
			input.files = transfer.files;
			input.dispatchEvent(new Event('change', { bubbles: true }));
		}, []);
		return <DocumentUpload ref={ref} {...args} />;
	},
}`,...f.parameters?.docs?.source}}}})))()}m();export{u as Colors,c as Default,d as Disabled,l as Uploading,f as WithFile,p as __namedExportsOrder,s as default};