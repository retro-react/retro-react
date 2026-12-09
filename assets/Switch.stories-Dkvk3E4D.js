import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{n,t as r}from"./runtime-hcWY2Y2d.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{n as a,t as o}from"./Switch-MMedRgq9.js";var s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{r(),t(),a(),s=i(),n(),{useArgs:c}=__STORYBOOK_MODULE_PREVIEW_API__,l={title:`Forms/Switch`,component:o,decorators:[e=>(0,s.jsx)(`div`,{style:{background:`#c0c0c0`,padding:16},children:(0,s.jsx)(e,{})})],argTypes:{variant:{control:`inline-radio`,options:[`rounded`,`square`],description:`Visual shape of the switch track and thumb.`},size:{control:`inline-radio`,options:[`small`,`medium`,`large`]},color:{control:`select`,options:[`primary`,`secondary`,`success`,`error`,`warn`,`greyscale`],description:`Theme color applied when the switch is toggled on.`},toggled:{control:`boolean`,description:`Controlled checked state. Omit to use uncontrolled mode.`},disabled:{control:`boolean`},onChange:{action:`changed`}}},u={args:{variant:`square`,size:`medium`,color:`primary`,toggled:!1,disabled:!1},render:e=>{let[,t]=c(),n=n=>{t({toggled:n.target.checked}),e.onChange?.(n)};return(0,s.jsx)(o,{...e,onChange:n})}},d={render:()=>(0,s.jsxs)(`div`,{style:{display:`flex`,gap:24,alignItems:`center`},children:[(0,s.jsx)(o,{variant:`square`,defaultToggled:!0}),(0,s.jsx)(o,{variant:`rounded`,defaultToggled:!0})]})},f={render:()=>(0,s.jsxs)(`div`,{style:{display:`flex`,gap:24,alignItems:`center`},children:[(0,s.jsx)(o,{size:`small`,defaultToggled:!0}),(0,s.jsx)(o,{size:`medium`,defaultToggled:!0}),(0,s.jsx)(o,{size:`large`,defaultToggled:!0})]})},p={render:()=>(0,s.jsxs)(`div`,{style:{display:`flex`,gap:16,alignItems:`center`},children:[(0,s.jsx)(o,{color:`primary`,defaultToggled:!0}),(0,s.jsx)(o,{color:`secondary`,defaultToggled:!0}),(0,s.jsx)(o,{color:`success`,defaultToggled:!0}),(0,s.jsx)(o,{color:`warn`,defaultToggled:!0}),(0,s.jsx)(o,{color:`error`,defaultToggled:!0}),(0,s.jsx)(o,{color:`greyscale`,defaultToggled:!0})]})},m={render:()=>(0,s.jsxs)(`div`,{style:{display:`flex`,gap:16,alignItems:`center`},children:[(0,s.jsx)(o,{disabled:!0}),(0,s.jsx)(o,{disabled:!0,defaultToggled:!0})]})},h=[`Default`,`Variants`,`Sizes`,`Colors`,`Disabled`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
			<Switch variant="square" defaultToggled />
			<Switch variant="rounded" defaultToggled />
		</div>
	),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
			<Switch size="small" defaultToggled />
			<Switch size="medium" defaultToggled />
			<Switch size="large" defaultToggled />
		</div>
	),
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
			<Switch disabled />
			<Switch disabled defaultToggled />
		</div>
	),
}`,...m.parameters?.docs?.source}}}})))()}g();export{p as Colors,u as Default,m as Disabled,f as Sizes,d as Variants,h as __namedExportsOrder,l as default};