import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,r as i,t as a}from"./ToggleButton-DbdWORm8.js";var o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{o=t(),i(),s=n(),c={title:`Form controls/ToggleButtonGroup`,id:`components-togglebuttongroup`,component:r,decorators:[e=>(0,s.jsx)(`div`,{style:{background:`#c0c0c0`,padding:16},children:(0,s.jsx)(e,{})})],parameters:{docs:{description:{component:`A group of toggle buttons used to pick one or many values from a small fixed set, similar to a segmented control.`}}},argTypes:{children:{control:{disable:!0}},size:{control:`inline-radio`,options:[`small`,`medium`,`large`],description:`Size of each toggle button in the group.`},value:{control:{disable:!0}},onValueChange:{control:{disable:!0}},multiple:{control:`boolean`,description:`Allow more than one option to be selected at the same time.`},color:{control:`select`,options:[`primary`,`secondary`,`success`,`error`,`warn`,`greyscale`,`greyscale-dark`]}}},l={args:{size:`medium`,color:`greyscale`,multiple:!1},render:e=>(0,s.jsxs)(r,{...e,children:[(0,s.jsx)(a,{value:`left`,children:`Left`}),(0,s.jsx)(a,{value:`center`,children:`Center`}),(0,s.jsx)(a,{value:`right`,children:`Right`})]})},u={args:{size:`medium`,color:`primary`,multiple:!0},render:e=>(0,s.jsxs)(r,{...e,children:[(0,s.jsx)(a,{value:`bold`,children:`B`}),(0,s.jsx)(a,{value:`italic`,children:`I`}),(0,s.jsx)(a,{value:`underline`,children:`U`})]})},d={render:()=>(0,s.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,s.jsxs)(r,{size:`small`,children:[(0,s.jsx)(a,{value:`a`,children:`A`}),(0,s.jsx)(a,{value:`b`,children:`B`}),(0,s.jsx)(a,{value:`c`,children:`C`})]}),(0,s.jsxs)(r,{size:`medium`,children:[(0,s.jsx)(a,{value:`a`,children:`A`}),(0,s.jsx)(a,{value:`b`,children:`B`}),(0,s.jsx)(a,{value:`c`,children:`C`})]}),(0,s.jsxs)(r,{size:`large`,children:[(0,s.jsx)(a,{value:`a`,children:`A`}),(0,s.jsx)(a,{value:`b`,children:`B`}),(0,s.jsx)(a,{value:`c`,children:`C`})]})]})},f={render:()=>{let[e,t]=(0,o.useState)([`left`]);return(0,s.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,s.jsxs)(r,{value:e,onValueChange:t,"aria-label":`Text alignment`,children:[(0,s.jsx)(a,{value:`left`,children:`Left`}),(0,s.jsx)(a,{value:`center`,children:`Center`}),(0,s.jsx)(a,{value:`right`,children:`Right`})]}),(0,s.jsxs)(`span`,{children:[`Selected: `,e.join(`, `)]})]})}},p={render:()=>(0,s.jsxs)(r,{value:[`a`],children:[(0,s.jsx)(a,{value:`a`,disabled:!0,children:`A`}),(0,s.jsx)(a,{value:`b`,disabled:!0,children:`B`}),(0,s.jsx)(a,{value:`c`,children:`C`})]})},m=[`Default`,`Multiple`,`Sizes`,`Controlled`,`Disabled`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
	args: {
		size: 'medium',
		color: 'greyscale',
		multiple: false,
	},
	render: (args) => (
		<ToggleButtonGroup {...args}>
			<ToggleButton value="left">Left</ToggleButton>
			<ToggleButton value="center">Center</ToggleButton>
			<ToggleButton value="right">Right</ToggleButton>
		</ToggleButtonGroup>
	),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
	args: {
		size: 'medium',
		color: 'primary',
		multiple: true,
	},
	render: (args) => (
		<ToggleButtonGroup {...args}>
			<ToggleButton value="bold">B</ToggleButton>
			<ToggleButton value="italic">I</ToggleButton>
			<ToggleButton value="underline">U</ToggleButton>
		</ToggleButtonGroup>
	),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
			<ToggleButtonGroup size="small">
				<ToggleButton value="a">A</ToggleButton>
				<ToggleButton value="b">B</ToggleButton>
				<ToggleButton value="c">C</ToggleButton>
			</ToggleButtonGroup>
			<ToggleButtonGroup size="medium">
				<ToggleButton value="a">A</ToggleButton>
				<ToggleButton value="b">B</ToggleButton>
				<ToggleButton value="c">C</ToggleButton>
			</ToggleButtonGroup>
			<ToggleButtonGroup size="large">
				<ToggleButton value="a">A</ToggleButton>
				<ToggleButton value="b">B</ToggleButton>
				<ToggleButton value="c">C</ToggleButton>
			</ToggleButtonGroup>
		</div>
	),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [value, setValue] = useState<string[]>(['left']);
		return (
			<div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
				<ToggleButtonGroup
					value={value}
					onValueChange={setValue}
					aria-label="Text alignment"
				>
					<ToggleButton value="left">Left</ToggleButton>
					<ToggleButton value="center">Center</ToggleButton>
					<ToggleButton value="right">Right</ToggleButton>
				</ToggleButtonGroup>
				<span>Selected: {value.join(', ')}</span>
			</div>
		);
	},
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
	render: () => (
		<ToggleButtonGroup value={['a']}>
			<ToggleButton value="a" disabled>
				A
			</ToggleButton>
			<ToggleButton value="b" disabled>
				B
			</ToggleButton>
			<ToggleButton value="c">C</ToggleButton>
		</ToggleButtonGroup>
	),
}`,...p.parameters?.docs?.source}}}})))()}h();export{f as Controlled,l as Default,p as Disabled,u as Multiple,d as Sizes,m as __namedExportsOrder,c as default};