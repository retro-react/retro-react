import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as r}from"./iframe-Dh0sGHMO.js";import{n as i,t as a}from"./runtime-hcWY2Y2d.js";import{t as o}from"./jsx-runtime-DclU3Yl9.js";import{n as s,t as c}from"./Select-Dloysper.js";var l=n({Default:()=>g,Disabled:()=>b,Sizes:()=>v,Variants:()=>_,WithError:()=>y,__namedExportsOrder:()=>x,default:()=>p}),u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=t((()=>{a(),u=e(r()),s(),d=o(),i(),{action:f}=__STORYBOOK_MODULE_ACTIONS__,p={title:`Form controls/Select`,id:`forms-select`,component:c,decorators:[e=>(0,d.jsx)(`div`,{style:{background:`#c0c0c0`,padding:16},children:(0,d.jsx)(e,{})})],argTypes:{variant:{options:[`classic`,`filled`,`outlined`,`terminal`],control:{type:`radio`},description:`Visual style of the dropdown.`},size:{options:[`small`,`medium`,`large`],control:{type:`radio`}},label:{description:`Label rendered above the select.`},required:{control:{type:`boolean`}},disabled:{control:{type:`boolean`}},errorMessage:{control:{type:`text`},description:`Error message displayed below the select.`},children:{control:!1}}},m=(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(`option`,{value:``,children:`Select a country...`}),(0,d.jsx)(`option`,{value:`us`,children:`United States`}),(0,d.jsx)(`option`,{value:`uk`,children:`United Kingdom`}),(0,d.jsx)(`option`,{value:`de`,children:`Germany`}),(0,d.jsx)(`option`,{value:`jp`,children:`Japan`}),(0,d.jsx)(`option`,{value:`br`,children:`Brazil`})]}),h=e=>{let[t,n]=u.useState(``);return(0,d.jsx)(`div`,{style:{width:280},children:(0,d.jsx)(c,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange?.(t)},children:m})})},g=h.bind({}),g.args={variant:`classic`,size:`medium`,label:`Country`,required:!1,disabled:!1,onChange:f(`onChange`)},_=()=>(0,d.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:16,maxWidth:320},children:[(0,d.jsx)(c,{variant:`classic`,label:`Classic`,children:m}),(0,d.jsx)(c,{variant:`filled`,label:`Filled`,children:m}),(0,d.jsx)(c,{variant:`outlined`,label:`Outlined`,children:m}),(0,d.jsx)(`div`,{style:{background:`#000000`,padding:8},children:(0,d.jsx)(c,{variant:`terminal`,label:`Terminal`,children:m})})]}),v=()=>(0,d.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:16,maxWidth:320},children:[(0,d.jsx)(c,{size:`small`,label:`Small`,children:m}),(0,d.jsx)(c,{size:`medium`,label:`Medium`,children:m}),(0,d.jsx)(c,{size:`large`,label:`Large`,children:m})]}),y=h.bind({}),y.args={variant:`classic`,label:`Country`,required:!0,errorMessage:`Please select a country.`},b=h.bind({}),b.args={variant:`classic`,label:`Country`,disabled:!0},x=[`Default`,`Variants`,`Sizes`,`WithError`,`Disabled`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`(args) => {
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
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`() => (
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
		{/* The terminal look is drawn for a dark screen, label included. */}
		<div style={{ background: '#000000', padding: 8 }}>
			<Select variant="terminal" label="Terminal">
				{countries}
			</Select>
		</div>
	</div>
)`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`() => (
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
)`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`(args) => {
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
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`(args) => {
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
}`,...b.parameters?.docs?.source}}}})))()}export{S as n,l as t};