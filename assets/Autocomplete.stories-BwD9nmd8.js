import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,t as r}from"./Autocomplete-DR7suW1P.js";var i,a,o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),i=t(),a=[`Bell-bottom jeans`,`Vinyl records`,`Polaroid cameras`,`Disco balls`,`Roller skates`,`Jukeboxes`,`Cassette tapes`,`Tube televisions`,`Rotary phones`,`Typewriters`],o={title:`Form controls/Autocomplete`,id:`forms-autocomplete`,component:r,decorators:[e=>(0,i.jsx)(`div`,{style:{background:`#c0c0c0`,padding:16},children:(0,i.jsx)(e,{})})],argTypes:{variant:{control:{type:`radio`},options:[`filled`,`outlined`],description:`Visual style of the input.`},color:{control:{type:`select`},options:[`primary`,`secondary`,`success`,`error`,`warn`,`greyscale`],description:`Color scheme applied to the input and highlighted suggestion.`},size:{control:{type:`radio`},options:[`small`,`medium`,`large`],description:`Size of the input field.`},clearable:{control:`boolean`,description:`Shows a clear (×) button when the input has a value.`},noResultsMessage:{control:`text`,description:`Message shown when no suggestions match the input.`},disabled:{control:`boolean`,description:`Disables the input.`},placeholder:{control:`text`,description:`Placeholder text for the input.`}}},s=e=>(0,i.jsx)(`div`,{style:{width:300,minHeight:400},children:(0,i.jsx)(r,{...e})}),c=s.bind({}),c.args={suggestions:a,placeholder:`Search retro items...`,variant:`filled`,size:`medium`,clearable:!0},l=s.bind({}),l.args={...c.args,variant:`outlined`},u=s.bind({}),u.args={...c.args,disabled:!0,placeholder:`Disabled`},d=()=>(0,i.jsxs)(`div`,{style:{display:`grid`,gap:12,width:300,minHeight:400},children:[(0,i.jsx)(r,{suggestions:a,size:`small`,placeholder:`Small`}),(0,i.jsx)(r,{suggestions:a,size:`medium`,placeholder:`Medium`}),(0,i.jsx)(r,{suggestions:a,size:`large`,placeholder:`Large`})]}),f=s.bind({}),f.args={...c.args,defaultValue:`Vinyl records`},f.parameters={docs:{description:{story:`The list stays closed until the user types or presses an arrow key.`}}},p=s.bind({}),p.args={...c.args,defaultValue:`Jukeboxes`,clearable:!1},m=[`Default`,`Outlined`,`Disabled`,`Sizes`,`WithDefaultValue`,`NotClearable`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`(args) => (
	<div style={{ width: 300, minHeight: 400 }}>
		<Autocomplete {...args} />
	</div>
)`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`(args) => (
	<div style={{ width: 300, minHeight: 400 }}>
		<Autocomplete {...args} />
	</div>
)`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`(args) => (
	<div style={{ width: 300, minHeight: 400 }}>
		<Autocomplete {...args} />
	</div>
)`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => (
	<div style={{ display: 'grid', gap: 12, width: 300, minHeight: 400 }}>
		<Autocomplete suggestions={suggestions} size="small" placeholder="Small" />
		<Autocomplete
			suggestions={suggestions}
			size="medium"
			placeholder="Medium"
		/>
		<Autocomplete suggestions={suggestions} size="large" placeholder="Large" />
	</div>
)`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`(args) => (
	<div style={{ width: 300, minHeight: 400 }}>
		<Autocomplete {...args} />
	</div>
)`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(args) => (
	<div style={{ width: 300, minHeight: 400 }}>
		<Autocomplete {...args} />
	</div>
)`,...p.parameters?.docs?.source}}}})))()}h();export{c as Default,u as Disabled,p as NotClearable,l as Outlined,d as Sizes,f as WithDefaultValue,m as __namedExportsOrder,o as default};