import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{n,t as r}from"./runtime-hcWY2Y2d.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{n as a,t as o}from"./NumberInput-_TuuAnbV.js";var s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{r(),s=t(),a(),c=i(),n(),{action:l}=__STORYBOOK_MODULE_ACTIONS__,u={title:`Form controls/NumberInput`,id:`components-numberinput`,component:o,argTypes:{size:{control:{type:`radio`},options:[`small`,`medium`,`large`]}},decorators:[e=>(0,c.jsx)(`div`,{style:{background:`#c0c0c0`,padding:16},children:(0,c.jsx)(e,{})})]},d={args:{label:`Copies`,defaultValue:1,min:1,max:99,onChange:l(`onChange`)}},f={args:{label:`Zoom`,defaultValue:1,min:.5,max:4,step:.25}},p={render:e=>(0,c.jsxs)(`div`,{style:{display:`flex`,gap:16,alignItems:`flex-end`},children:[(0,c.jsx)(o,{...e,size:`small`,label:`Small`}),(0,c.jsx)(o,{...e,size:`medium`,label:`Medium`}),(0,c.jsx)(o,{...e,size:`large`,label:`Large`})]}),args:{defaultValue:10}},m={render:e=>{let[t,n]=(0,s.useState)(1998);return(0,c.jsx)(o,{...e,label:`Year`,value:t,onChange:n,min:1980,max:2099})}},h={args:{label:`Copies`,defaultValue:1,disabled:!0}},g={args:{label:`Copies`,defaultValue:1,readOnly:!0}},_=[`Default`,`DecimalStep`,`Sizes`,`Controlled`,`Disabled`,`ReadOnly`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
	args: {
		label: 'Copies',
		defaultValue: 1,
		min: 1,
		max: 99,
		onChange: action('onChange'),
	},
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
	args: {
		label: 'Zoom',
		defaultValue: 1,
		min: 0.5,
		max: 4,
		step: 0.25,
	},
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
	render: (args) => (
		<div style={{ display: 'flex', gap: 16, alignItems: 'flex-end' }}>
			<NumberInput {...args} size="small" label="Small" />
			<NumberInput {...args} size="medium" label="Medium" />
			<NumberInput {...args} size="large" label="Large" />
		</div>
	),
	args: { defaultValue: 10 },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
	render: (args) => {
		const [value, setValue] = useState<number | null>(1998);
		return (
			<NumberInput
				{...args}
				label="Year"
				value={value}
				onChange={setValue}
				min={1980}
				max={2099}
			/>
		);
	},
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
	args: { label: 'Copies', defaultValue: 1, disabled: true },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
	args: { label: 'Copies', defaultValue: 1, readOnly: true },
}`,...g.parameters?.docs?.source}}}})))()}v();export{m as Controlled,f as DecimalStep,d as Default,h as Disabled,g as ReadOnly,p as Sizes,_ as __namedExportsOrder,u as default};