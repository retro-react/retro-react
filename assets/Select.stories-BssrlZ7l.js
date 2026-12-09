import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Ch6ambxs.js";import{n as r,t as i}from"./runtime-hcWY2Y2d.js";import{t as a}from"./jsx-runtime-DclU3Yl9.js";import{n as o,t as s}from"./Select-CjdEYaDp.js";var c,l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=t((()=>{i(),c=e(n()),o(),l=a(),r(),{action:u}=__STORYBOOK_MODULE_ACTIONS__,d={title:`Forms/Select`,component:s,decorators:[e=>(0,l.jsx)(`div`,{style:{background:`#c0c0c0`,padding:16},children:(0,l.jsx)(e,{})})],argTypes:{variant:{options:[`classic`,`filled`,`outlined`,`terminal`],control:{type:`radio`},description:`Visual style of the dropdown.`},size:{options:[`small`,`medium`,`large`],control:{type:`radio`}},label:{description:`Label rendered above the select.`},required:{control:{type:`boolean`}},disabled:{control:{type:`boolean`}},errorMessage:{control:{type:`text`},description:`Error message displayed below the select.`},children:{control:!1}}},f=(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(`option`,{value:``,children:`Select a country...`}),(0,l.jsx)(`option`,{value:`us`,children:`United States`}),(0,l.jsx)(`option`,{value:`uk`,children:`United Kingdom`}),(0,l.jsx)(`option`,{value:`de`,children:`Germany`}),(0,l.jsx)(`option`,{value:`jp`,children:`Japan`}),(0,l.jsx)(`option`,{value:`br`,children:`Brazil`})]}),p=e=>{let[t,n]=c.useState(``);return(0,l.jsx)(`div`,{style:{width:280},children:(0,l.jsx)(s,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange?.(t)},children:f})})},m=p.bind({}),m.args={variant:`classic`,size:`medium`,label:`Country`,required:!1,disabled:!1,onChange:u(`onChange`)},h=()=>(0,l.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:16,maxWidth:320},children:[(0,l.jsx)(s,{variant:`classic`,label:`Classic`,children:f}),(0,l.jsx)(s,{variant:`filled`,label:`Filled`,children:f}),(0,l.jsx)(s,{variant:`outlined`,label:`Outlined`,children:f}),(0,l.jsx)(s,{variant:`terminal`,label:`Terminal`,children:f})]}),g=()=>(0,l.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:16,maxWidth:320},children:[(0,l.jsx)(s,{size:`small`,label:`Small`,children:f}),(0,l.jsx)(s,{size:`medium`,label:`Medium`,children:f}),(0,l.jsx)(s,{size:`large`,label:`Large`,children:f})]}),_=p.bind({}),_.args={variant:`classic`,label:`Country`,required:!0,errorMessage:`Please select a country.`},v=p.bind({}),v.args={variant:`classic`,label:`Country`,disabled:!0},y=[`Default`,`Variants`,`Sizes`,`WithError`,`Disabled`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(args) => {
	const [value, setValue] = React.useState('');
	return (
		<div style={{ width: 280 }}>
			<Select
				{...args}
				value={value}
				onChange={(e) => {
					setValue(e.target.value);
					args.onChange?.(e);
				}}
			>
				{countries}
			</Select>
		</div>
	);
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => (
	<div
		style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 320 }}
	>
		<Select variant="classic" label="Classic">
			{countries}
		</Select>
		<Select variant="filled" label="Filled">
			{countries}
		</Select>
		<Select variant="outlined" label="Outlined">
			{countries}
		</Select>
		<Select variant="terminal" label="Terminal">
			{countries}
		</Select>
	</div>
)`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => (
	<div
		style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 320 }}
	>
		<Select size="small" label="Small">
			{countries}
		</Select>
		<Select size="medium" label="Medium">
			{countries}
		</Select>
		<Select size="large" label="Large">
			{countries}
		</Select>
	</div>
)`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`(args) => {
	const [value, setValue] = React.useState('');
	return (
		<div style={{ width: 280 }}>
			<Select
				{...args}
				value={value}
				onChange={(e) => {
					setValue(e.target.value);
					args.onChange?.(e);
				}}
			>
				{countries}
			</Select>
		</div>
	);
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`(args) => {
	const [value, setValue] = React.useState('');
	return (
		<div style={{ width: 280 }}>
			<Select
				{...args}
				value={value}
				onChange={(e) => {
					setValue(e.target.value);
					args.onChange?.(e);
				}}
			>
				{countries}
			</Select>
		</div>
	);
}`,...v.parameters?.docs?.source}}}})))()}b();export{m as Default,v as Disabled,g as Sizes,h as Variants,_ as WithError,y as __namedExportsOrder,d as default};