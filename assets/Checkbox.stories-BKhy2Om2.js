import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Dh0sGHMO.js";import{n as r,t as i}from"./runtime-hcWY2Y2d.js";import{t as a}from"./jsx-runtime-DclU3Yl9.js";import{n as o,t as s}from"./Checkbox-C9OQCVjg.js";var c,l,u,d,f,p,m,h,g,_;function v(){return(v=t((()=>{i(),c=e(n()),o(),l=a(),r(),{action:u}=__STORYBOOK_MODULE_ACTIONS__,d={title:`Form controls/Checkbox`,id:`forms-checkbox`,component:s,decorators:[e=>(0,l.jsx)(`div`,{style:{background:`#c0c0c0`,padding:16},children:(0,l.jsx)(e,{})})],argTypes:{color:{control:{type:`select`},options:[`primary`,`secondary`,`success`,`error`,`warn`,`greyscale`,`greyscale-dark`],description:`Color used for the checked state.`},label:{control:`text`,description:`Optional label rendered next to the checkbox.`},checked:{control:`boolean`,description:`Controlled checked state.`},indeterminate:{control:`boolean`,description:`Renders the checkbox in an indeterminate state.`},disabled:{control:`boolean`,description:`Disables interaction.`}}},f=e=>{let[t,n]=c.useState(e.checked??!1);return(0,l.jsx)(s,{...e,checked:t,onChange:e=>{n(e.target.checked),u(`changed`)(e.target.checked)}})},p=f.bind({}),p.args={color:`primary`,label:`Accept terms and conditions`},m=()=>(0,l.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:8},children:[(0,l.jsx)(s,{color:`primary`,label:`Primary`,defaultChecked:!0}),(0,l.jsx)(s,{color:`secondary`,label:`Secondary`,defaultChecked:!0}),(0,l.jsx)(s,{color:`success`,label:`Success`,defaultChecked:!0}),(0,l.jsx)(s,{color:`warn`,label:`Warning`,defaultChecked:!0}),(0,l.jsx)(s,{color:`error`,label:`Error`,defaultChecked:!0})]}),h=()=>(0,l.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:8},children:[(0,l.jsx)(s,{label:`Unchecked`}),(0,l.jsx)(s,{label:`Checked`,defaultChecked:!0}),(0,l.jsx)(s,{label:`Indeterminate`,indeterminate:!0}),(0,l.jsx)(s,{label:`Disabled`,disabled:!0}),(0,l.jsx)(s,{label:`Disabled & checked`,disabled:!0,defaultChecked:!0})]}),g=()=>(0,l.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,l.jsx)(s,{"aria-label":`Primary`,color:`primary`,defaultChecked:!0}),(0,l.jsx)(s,{"aria-label":`Success`,color:`success`,defaultChecked:!0}),(0,l.jsx)(s,{"aria-label":`Error`,color:`error`,defaultChecked:!0})]}),_=[`Default`,`Variants`,`States`,`WithoutLabel`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(args) => {
	const [checked, setChecked] = React.useState(args.checked ?? false);
	return (
		<Checkbox
			{...args}
			checked={checked}
			onChange={(e) => {
				setChecked(e.target.checked);
				action('changed')(e.target.checked);
			}}
		/>
	);
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => (
	<div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
		<Checkbox color="primary" label="Primary" defaultChecked />
		<Checkbox color="secondary" label="Secondary" defaultChecked />
		<Checkbox color="success" label="Success" defaultChecked />
		<Checkbox color="warn" label="Warning" defaultChecked />
		<Checkbox color="error" label="Error" defaultChecked />
	</div>
)`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => (
	<div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
		<Checkbox label="Unchecked" />
		<Checkbox label="Checked" defaultChecked />
		<Checkbox label="Indeterminate" indeterminate />
		<Checkbox label="Disabled" disabled />
		<Checkbox label="Disabled & checked" disabled defaultChecked />
	</div>
)`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => (
	<div style={{ display: 'flex', gap: 8 }}>
		<Checkbox aria-label="Primary" color="primary" defaultChecked />
		<Checkbox aria-label="Success" color="success" defaultChecked />
		<Checkbox aria-label="Error" color="error" defaultChecked />
	</div>
)`,...g.parameters?.docs?.source}}}})))()}v();export{p as Default,h as States,m as Variants,g as WithoutLabel,_ as __namedExportsOrder,d as default};