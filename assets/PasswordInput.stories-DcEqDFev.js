import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Dh0sGHMO.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,t as a}from"./PasswordInput-DmKIXIF2.js";var o,s,c,l,u,d,f,p,m,h;function g(){return(g=t((()=>{o=e(n()),i(),s=r(),c={title:`Form controls/PasswordInput`,id:`forms-passwordinput`,component:a,decorators:[e=>(0,s.jsx)(`div`,{style:{background:`#c0c0c0`,padding:16},children:(0,s.jsx)(e,{})})],argTypes:{variant:{control:{type:`radio`},options:[`classic`,`filled`,`outlined`,`terminal`],description:`Visual style of the input.`},size:{control:{type:`radio`},options:[`small`,`medium`,`large`],description:`Preset size, or any CSS font-size string.`},showToggle:{control:{type:`boolean`},description:`Show the show/hide password toggle button.`},disabled:{control:{type:`boolean`}},placeholder:{control:{type:`text`}},children:{control:!1}}},l=e=>{let[t,n]=o.useState(``);return(0,s.jsx)(a,{...e,value:t,onPasswordChange:n})},u=l.bind({}),u.args={variant:`classic`,size:`medium`,showToggle:!0,placeholder:`Enter password...`},d=()=>(0,s.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1rem`,maxWidth:320},children:[(0,s.jsx)(a,{variant:`classic`,placeholder:`Classic (sunken white)`}),(0,s.jsx)(a,{variant:`filled`,placeholder:`Filled (raised grey)`}),(0,s.jsx)(a,{variant:`outlined`,placeholder:`Outlined (flat)`}),(0,s.jsx)(a,{variant:`terminal`,placeholder:`terminal:// passphrase`})]}),f=()=>(0,s.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1rem`,maxWidth:320},children:[(0,s.jsx)(a,{size:`small`,placeholder:`Small`}),(0,s.jsx)(a,{size:`medium`,placeholder:`Medium`}),(0,s.jsx)(a,{size:`large`,placeholder:`Large`})]}),p=l.bind({}),p.args={variant:`classic`,disabled:!0,placeholder:`Disabled`},m=l.bind({}),m.args={variant:`classic`,showToggle:!1,placeholder:`No visibility toggle`},h=[`Default`,`Variants`,`Sizes`,`Disabled`,`WithoutToggle`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`(args) => {
	const [value, setValue] = React.useState('');
	return <PasswordInput {...args} value={value} onPasswordChange={setValue} />;
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => (
	<div
		style={{
			display: 'flex',
			flexDirection: 'column',
			gap: '1rem',
			maxWidth: 320,
		}}
	>
		<PasswordInput variant="classic" placeholder="Classic (sunken white)" />
		<PasswordInput variant="filled" placeholder="Filled (raised grey)" />
		<PasswordInput variant="outlined" placeholder="Outlined (flat)" />
		<PasswordInput variant="terminal" placeholder="terminal:// passphrase" />
	</div>
)`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`() => (
	<div
		style={{
			display: 'flex',
			flexDirection: 'column',
			gap: '1rem',
			maxWidth: 320,
		}}
	>
		<PasswordInput size="small" placeholder="Small" />
		<PasswordInput size="medium" placeholder="Medium" />
		<PasswordInput size="large" placeholder="Large" />
	</div>
)`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(args) => {
	const [value, setValue] = React.useState('');
	return <PasswordInput {...args} value={value} onPasswordChange={setValue} />;
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(args) => {
	const [value, setValue] = React.useState('');
	return <PasswordInput {...args} value={value} onPasswordChange={setValue} />;
}`,...m.parameters?.docs?.source}}}})))()}g();export{u as Default,p as Disabled,f as Sizes,d as Variants,m as WithoutToggle,h as __namedExportsOrder,c as default};