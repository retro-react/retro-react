import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-hcWY2Y2d.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,t as a}from"./Autocomplete-CGoLbDOD.js";import{n as o,t as s}from"./Button-bwgY7iBi.js";import{n as c,t as l}from"./Input-9CqLVKZh.js";import{n as u,t as d}from"./Select-CjdEYaDp.js";import{n as f,t as p}from"./PasswordInput-RXQr9MM5.js";import{n as m,t as h}from"./NumberInput-CAVld70P.js";var g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{n(),i(),o(),m(),f(),u(),c(),g=r(),t(),{action:_}=__STORYBOOK_MODULE_ACTIONS__,v={title:`Forms/Input`,component:l,decorators:[e=>(0,g.jsx)(`div`,{style:{background:`#c0c0c0`,padding:16},children:(0,g.jsx)(e,{})})],argTypes:{variant:{control:{type:`radio`},options:[`classic`,`filled`,`outlined`,`terminal`]},size:{control:{type:`radio`},options:[`small`,`medium`,`large`]},label:{description:`Optional label rendered above the input.`},helperText:{description:`Optional helper text rendered below the input.`},error:{description:`Marks the input invalid and shows the helper text as an error message with a warning sign.`},multiline:{description:"When true, renders a textarea instead of an input. Use the `rows` prop to size it."}}},y={args:{placeholder:`Enter your username`,variant:`classic`,size:`medium`,sx:{width:260},onChange:_(`onChange`)}},b={args:{label:`Email address`,helperText:`We'll never share your email.`,placeholder:`you@example.com`,variant:`classic`,sx:{width:260}}},x={args:{label:`Password`,type:`password`,error:!0,helperText:`Password must be at least 8 characters.`,defaultValue:`abc`,variant:`classic`,sx:{width:260}}},S={render:()=>(0,g.jsxs)(`div`,{style:{display:`grid`,gap:12,width:320},children:[(0,g.jsx)(l,{variant:`classic`,placeholder:`Classic, sunken white`}),(0,g.jsx)(l,{variant:`filled`,placeholder:`Filled, raised grey`}),(0,g.jsx)(l,{variant:`outlined`,placeholder:`Outlined, flat border`}),(0,g.jsx)(l,{variant:`terminal`,placeholder:`Terminal, C:\\> _`})]})},C={args:{multiline:!0,rows:4,placeholder:`Write a longer message...`,variant:`classic`,sx:{width:320}}},w={render:()=>(0,g.jsxs)(`div`,{style:{display:`grid`,gap:12,width:320},children:[(0,g.jsx)(l,{variant:`classic`,size:`small`,placeholder:`Small, 21px`}),(0,g.jsx)(l,{variant:`classic`,size:`medium`,placeholder:`Medium, 23px`}),(0,g.jsx)(l,{variant:`classic`,size:`large`,placeholder:`Large, 26px`})]})},T={render:()=>(0,g.jsxs)(`div`,{style:{display:`grid`,gap:12,width:320},children:[(0,g.jsx)(l,{variant:`classic`,disabled:!0,defaultValue:`Classic`}),(0,g.jsx)(l,{variant:`filled`,disabled:!0,defaultValue:`Filled`}),(0,g.jsx)(l,{variant:`outlined`,disabled:!0,defaultValue:`Outlined`}),(0,g.jsx)(l,{variant:`terminal`,disabled:!0,defaultValue:`Terminal`})]})},E={args:{label:`Computer name`,readOnly:!0,defaultValue:`DESKTOP-95`,variant:`classic`,sx:{width:260}}},D={render:()=>(0,g.jsx)(`div`,{style:{display:`grid`,gap:8},children:[`small`,`medium`,`large`].map(e=>(0,g.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:6},children:[(0,g.jsx)(l,{size:e,defaultValue:`Input`,sx:{minWidth:90,width:90}}),(0,g.jsx)(p,{size:e,defaultValue:`secret`,sx:{input:{minWidth:90,width:90}}}),(0,g.jsx)(d,{size:e,defaultValue:`a`,clearable:!1,sx:{select:{minWidth:90}},children:(0,g.jsx)(`option`,{value:`a`,children:`Select`})}),(0,g.jsx)(a,{size:e,defaultValue:`Autocomplete`,clearable:!1,sx:{input:{minWidth:100,width:100}}}),(0,g.jsx)(h,{size:e,defaultValue:95,sx:{width:60}}),(0,g.jsx)(s,{size:e,children:`Button`})]},e))}),parameters:{docs:{description:{story:`Fields of one size share a height and a text baseline, so they line up when placed side by side.`}}}},O=[`Default`,`WithLabel`,`Error`,`Variants`,`Multiline`,`Sizes`,`Disabled`,`ReadOnly`,`InARow`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	args: {
		placeholder: 'Enter your username',
		variant: 'classic',
		size: 'medium',
		sx: { width: 260 },
		onChange: action('onChange'),
	},
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	args: {
		label: 'Email address',
		helperText: "We'll never share your email.",
		placeholder: 'you@example.com',
		variant: 'classic',
		sx: { width: 260 },
	},
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
	args: {
		label: 'Password',
		type: 'password',
		error: true,
		helperText: 'Password must be at least 8 characters.',
		defaultValue: 'abc',
		variant: 'classic',
		sx: { width: 260 },
	},
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'grid', gap: 12, width: 320 }}>
			<Input variant="classic" placeholder="Classic, sunken white" />
			<Input variant="filled" placeholder="Filled, raised grey" />
			<Input variant="outlined" placeholder="Outlined, flat border" />
			<Input variant="terminal" placeholder="Terminal, C:\\> _" />
		</div>
	),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	args: {
		multiline: true,
		rows: 4,
		placeholder: 'Write a longer message...',
		variant: 'classic',
		sx: { width: 320 },
	},
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'grid', gap: 12, width: 320 }}>
			<Input variant="classic" size="small" placeholder="Small, 21px" />
			<Input variant="classic" size="medium" placeholder="Medium, 23px" />
			<Input variant="classic" size="large" placeholder="Large, 26px" />
		</div>
	),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'grid', gap: 12, width: 320 }}>
			<Input variant="classic" disabled defaultValue="Classic" />
			<Input variant="filled" disabled defaultValue="Filled" />
			<Input variant="outlined" disabled defaultValue="Outlined" />
			<Input variant="terminal" disabled defaultValue="Terminal" />
		</div>
	),
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	args: {
		label: 'Computer name',
		readOnly: true,
		defaultValue: 'DESKTOP-95',
		variant: 'classic',
		sx: { width: 260 },
	},
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'grid', gap: 8 }}>
			{(['small', 'medium', 'large'] as const).map((size) => (
				<div
					key={size}
					style={{ display: 'flex', alignItems: 'center', gap: 6 }}
				>
					<Input
						size={size}
						defaultValue="Input"
						sx={{ minWidth: 90, width: 90 }}
					/>
					<PasswordInput
						size={size}
						defaultValue="secret"
						sx={{ input: { minWidth: 90, width: 90 } }}
					/>
					<Select
						size={size}
						defaultValue="a"
						clearable={false}
						sx={{ select: { minWidth: 90 } }}
					>
						<option value="a">Select</option>
					</Select>
					<Autocomplete
						size={size}
						defaultValue="Autocomplete"
						clearable={false}
						sx={{ input: { minWidth: 100, width: 100 } }}
					/>
					<NumberInput size={size} defaultValue={95} sx={{ width: 60 }} />
					<Button size={size}>Button</Button>
				</div>
			))}
		</div>
	),
	parameters: {
		docs: {
			description: {
				story:
					'Fields of one size share a height and a text baseline, so they line up when placed side by side.',
			},
		},
	},
}`,...D.parameters?.docs?.source}}}})))()}k();export{y as Default,T as Disabled,x as Error,D as InARow,C as Multiline,E as ReadOnly,w as Sizes,S as Variants,b as WithLabel,O as __namedExportsOrder,v as default};