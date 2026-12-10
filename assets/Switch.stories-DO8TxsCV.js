import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Dh0sGHMO.js";import{n as r,t as i}from"./runtime-hcWY2Y2d.js";import{t as a}from"./jsx-runtime-DclU3Yl9.js";import{n as o,t as s}from"./Switch-BApjKc_F.js";var c=t({Colors:()=>h,Default:()=>f,Disabled:()=>g,Sizes:()=>m,Variants:()=>p,__namedExportsOrder:()=>_,default:()=>d}),l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{i(),n(),o(),l=a(),r(),{useArgs:u}=__STORYBOOK_MODULE_PREVIEW_API__,d={title:`Form controls/Switch`,id:`forms-switch`,component:s,decorators:[e=>(0,l.jsx)(`div`,{style:{background:`#c0c0c0`,padding:16},children:(0,l.jsx)(e,{})})],argTypes:{variant:{control:`inline-radio`,options:[`rounded`,`square`],description:`Visual shape of the switch track and thumb.`},size:{control:`inline-radio`,options:[`small`,`medium`,`large`]},color:{control:`select`,options:[`primary`,`secondary`,`success`,`error`,`warn`,`greyscale`],description:`Theme color applied when the switch is toggled on.`},toggled:{control:`boolean`,description:`Controlled checked state. Omit to use uncontrolled mode.`},disabled:{control:`boolean`},onChange:{action:`changed`}}},f={args:{variant:`square`,size:`medium`,color:`primary`,toggled:!1,disabled:!1},render:e=>{let[,t]=u(),n=n=>{t({toggled:n.target.checked}),e.onChange?.(n)};return(0,l.jsx)(s,{...e,onChange:n})}},p={render:()=>(0,l.jsxs)(`div`,{style:{display:`flex`,gap:24,alignItems:`center`},children:[(0,l.jsx)(s,{variant:`square`,defaultToggled:!0}),(0,l.jsx)(s,{variant:`rounded`,defaultToggled:!0})]})},m={render:()=>(0,l.jsxs)(`div`,{style:{display:`flex`,gap:24,alignItems:`center`},children:[(0,l.jsx)(s,{size:`small`,defaultToggled:!0}),(0,l.jsx)(s,{size:`medium`,defaultToggled:!0}),(0,l.jsx)(s,{size:`large`,defaultToggled:!0})]})},h={render:()=>(0,l.jsxs)(`div`,{style:{display:`flex`,gap:16,alignItems:`center`},children:[(0,l.jsx)(s,{color:`primary`,defaultToggled:!0}),(0,l.jsx)(s,{color:`secondary`,defaultToggled:!0}),(0,l.jsx)(s,{color:`success`,defaultToggled:!0}),(0,l.jsx)(s,{color:`warn`,defaultToggled:!0}),(0,l.jsx)(s,{color:`error`,defaultToggled:!0}),(0,l.jsx)(s,{color:`greyscale`,defaultToggled:!0})]})},g={render:()=>(0,l.jsxs)(`div`,{style:{display:`flex`,gap:16,alignItems:`center`},children:[(0,l.jsx)(s,{disabled:!0}),(0,l.jsx)(s,{disabled:!0,defaultToggled:!0})]})},_=[`Default`,`Variants`,`Sizes`,`Colors`,`Disabled`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'square',
		size: 'medium',
		color: 'primary',
		toggled: false,
		disabled: false,
	},
	render: (args) => {
		const [, updateArgs] = useArgs();
		const handleToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
			updateArgs({ toggled: e.target.checked });
			args.onChange?.(e);
		};
		return <Switch {...args} onChange={handleToggle} />;
	},
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
			<Switch variant="square" defaultToggled />
			<Switch variant="rounded" defaultToggled />
		</div>
	),
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
			<Switch size="small" defaultToggled />
			<Switch size="medium" defaultToggled />
			<Switch size="large" defaultToggled />
		</div>
	),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
			<Switch color="primary" defaultToggled />
			<Switch color="secondary" defaultToggled />
			<Switch color="success" defaultToggled />
			<Switch color="warn" defaultToggled />
			<Switch color="error" defaultToggled />
			<Switch color="greyscale" defaultToggled />
		</div>
	),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
			<Switch disabled />
			<Switch disabled defaultToggled />
		</div>
	),
}`,...g.parameters?.docs?.source}}}})))()}export{v as n,c as t};