import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./theme-ui-components.esm-CamlqOBZ.js";import{n as a,t as o}from"./Alert-Re3F6oB7.js";var s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{s=t(),r(),a(),c=n(),l={title:`Components/Alert`,component:o,argTypes:{color:{control:{type:`select`},options:[`primary`,`secondary`,`success`,`warn`,`error`],description:`Semantic color of the alert.`},title:{control:`text`,description:`Alert heading text.`},showCloseButton:{control:`boolean`,description:`Renders a close button in the top-right corner.`},open:{control:`boolean`,description:"If provided, the Alert renders into a Portal positioned via `position`. Leave undefined for inline rendering."},position:{control:{type:`select`},options:[`bottom-left`,`bottom-right`,`top-left`,`top-right`],description:"Portal position when `open` is set."},onClose:{control:!1}}},u=e=>(0,c.jsx)(o,{...e}),d=u.bind({}),d.args={color:`success`,title:`Account created`,showCloseButton:!0,children:`Your account has been created successfully.`},f=()=>(0,c.jsxs)(i,{sx:{flexDirection:`column`,gap:`1rem`,width:`320px`},children:[(0,c.jsx)(o,{color:`primary`,title:`Information`,children:`A new update is available for download.`}),(0,c.jsx)(o,{color:`success`,title:`Success`,children:`Your changes have been saved.`}),(0,c.jsx)(o,{color:`warn`,title:`Warning`,children:`Your session will expire in 5 minutes.`}),(0,c.jsx)(o,{color:`error`,title:`Error`,children:`Unable to connect to the server.`})]}),p=u.bind({}),p.args={color:`warn`,title:`Unsaved changes`,showCloseButton:!0,children:`You have unsaved changes. They will be lost if you leave this page.`},m=e=>{let[t,n]=(0,s.useState)(!0);return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(`button`,{type:`button`,onClick:()=>n(!0),children:`Show alert`}),(0,c.jsx)(o,{...e,open:t,showCloseButton:!0,onClose:()=>n(!1)})]})},m.args={color:`primary`,position:`bottom-right`,title:`Download complete`,children:`setup.exe was saved to C:\\Downloads.`},m.parameters={docs:{description:{story:"With `open`, the Alert renders in a Portal at `position`. It does not close itself: set `open` to false from `onClose`."}}},h=[`Default`,`Variants`,`Dismissible`,`Floating`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`(args) => <Alert {...args} />`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`() => (
	<Flex sx={{ flexDirection: 'column', gap: '1rem', width: '320px' }}>
		<Alert color="primary" title="Information">
			A new update is available for download.
		</Alert>
		<Alert color="success" title="Success">
			Your changes have been saved.
		</Alert>
		<Alert color="warn" title="Warning">
			Your session will expire in 5 minutes.
		</Alert>
		<Alert color="error" title="Error">
			Unable to connect to the server.
		</Alert>
	</Flex>
)`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(args) => <Alert {...args} />`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(args) => {
	const [open, setOpen] = useState(true);
	return (
		<>
			<button type="button" onClick={() => setOpen(true)}>
				Show alert
			</button>
			<Alert
				{...args}
				open={open}
				showCloseButton
				onClose={() => setOpen(false)}
			/>
		</>
	);
}`,...m.parameters?.docs?.source}}}})))()}g();export{d as Default,p as Dismissible,m as Floating,f as Variants,h as __namedExportsOrder,l as default};