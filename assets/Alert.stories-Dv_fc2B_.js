import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Dh0sGHMO.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,t as a}from"./theme-ui-components.esm-BGuP0Z8X.js";import{n as o,t as s}from"./Alert-CXSI_5G5.js";var c=t({Default:()=>p,Dismissible:()=>h,Floating:()=>g,Variants:()=>m,__namedExportsOrder:()=>_,default:()=>d}),l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{l=n(),i(),o(),u=r(),d={title:`Data and feedback/Alert`,id:`components-alert`,component:s,argTypes:{color:{control:{type:`select`},options:[`primary`,`secondary`,`success`,`warn`,`error`],description:`Semantic color of the alert.`},title:{control:`text`,description:`Alert heading text.`},showCloseButton:{control:`boolean`,description:`Renders a close button in the top-right corner.`},open:{control:`boolean`,description:"If provided, the Alert renders into a Portal positioned via `position`. Leave undefined for inline rendering."},position:{control:{type:`select`},options:[`bottom-left`,`bottom-right`,`top-left`,`top-right`],description:"Portal position when `open` is set."},onClose:{control:!1}}},f=e=>(0,u.jsx)(s,{...e}),p=f.bind({}),p.args={color:`success`,title:`Account created`,showCloseButton:!0,children:`Your account has been created successfully.`},m=()=>(0,u.jsxs)(a,{sx:{flexDirection:`column`,gap:`1rem`,width:`320px`},children:[(0,u.jsx)(s,{color:`primary`,title:`Information`,children:`A new update is available for download.`}),(0,u.jsx)(s,{color:`success`,title:`Success`,children:`Your changes have been saved.`}),(0,u.jsx)(s,{color:`warn`,title:`Warning`,children:`Your session will expire in 5 minutes.`}),(0,u.jsx)(s,{color:`error`,title:`Error`,children:`Unable to connect to the server.`})]}),h=f.bind({}),h.args={color:`warn`,title:`Unsaved changes`,showCloseButton:!0,children:`You have unsaved changes. They will be lost if you leave this page.`},g=e=>{let[t,n]=(0,l.useState)(!0);return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(`button`,{type:`button`,onClick:()=>n(!0),children:`Show alert`}),(0,u.jsx)(s,{...e,open:t,showCloseButton:!0,onClose:()=>n(!1)})]})},g.args={color:`primary`,position:`bottom-right`,title:`Download complete`,children:`setup.exe was saved to C:\\Downloads.`},g.parameters={docs:{description:{story:"With `open`, the Alert renders in a Portal at `position`. It does not close itself: set `open` to false from `onClose`."}}},_=[`Default`,`Variants`,`Dismissible`,`Floating`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(args) => <Alert {...args} />`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => (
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
)`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`(args) => <Alert {...args} />`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`(args) => {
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
}`,...g.parameters?.docs?.source}}}})))()}export{v as n,c as t};