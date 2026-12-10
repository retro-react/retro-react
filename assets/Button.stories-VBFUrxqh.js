import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-hcWY2Y2d.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,t as a}from"./Button-Cr4Cl1H7.js";var o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),i(),o=r(),t(),{action:s}=__STORYBOOK_MODULE_ACTIONS__,c={title:`Form controls/Button`,id:`components-button`,component:a,decorators:[e=>(0,o.jsx)(`div`,{style:{background:`#c0c0c0`,padding:16},children:(0,o.jsx)(e,{})})],argTypes:{variant:{control:{type:`select`},options:[`secondary`,`primary`,`success`,`warning`,`error`,`outline`,`flat`],description:`Visual style of the button.`},size:{control:{type:`radio`},options:[`small`,`medium`,`large`],description:`Size of the button.`},disabled:{control:`boolean`,description:`Disables interaction and applies a muted style.`},disableClickEffect:{control:`boolean`,description:`Turns off the pressed look while the button is held.`},children:{control:`text`,description:`Button label.`}}},l=e=>(0,o.jsx)(a,{...e}),u=l.bind({}),u.args={children:`Save`,variant:`secondary`,size:`medium`,onClick:s(`clicked`)},d=()=>(0,o.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:8},children:[(0,o.jsx)(a,{variant:`secondary`,children:`Secondary`}),(0,o.jsx)(a,{variant:`primary`,children:`Primary`}),(0,o.jsx)(a,{variant:`success`,children:`Success`}),(0,o.jsx)(a,{variant:`warning`,children:`Warning`}),(0,o.jsx)(a,{variant:`error`,children:`Error`}),(0,o.jsx)(a,{variant:`outline`,children:`Outline`}),(0,o.jsx)(a,{variant:`flat`,children:`Flat`})]}),f=()=>(0,o.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:8},children:[(0,o.jsx)(a,{size:`small`,children:`Small`}),(0,o.jsx)(a,{size:`medium`,children:`Medium`}),(0,o.jsx)(a,{size:`large`,children:`Large`})]}),p=()=>(0,o.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,o.jsx)(a,{disabled:!0,children:`Secondary`}),(0,o.jsx)(a,{variant:`primary`,disabled:!0,children:`Primary`}),(0,o.jsx)(a,{variant:`outline`,disabled:!0,children:`Outline`}),(0,o.jsx)(a,{variant:`flat`,disabled:!0,children:`Flat`})]}),m=()=>(0,o.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,o.jsx)(a,{variant:`secondary`,"aria-busy":`true`,children:`Saving`}),(0,o.jsx)(a,{variant:`primary`,"aria-busy":`true`,children:`Copying`})]}),m.parameters={docs:{description:{story:"Set `aria-busy` to show the animated dots. The animation stops under `prefers-reduced-motion`."}}},h=[`Default`,`Variants`,`Sizes`,`Disabled`,`Loading`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`(args) => <Button {...args} />`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => (
	<div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
		<Button variant="secondary">Secondary</Button>
		<Button variant="primary">Primary</Button>
		<Button variant="success">Success</Button>
		<Button variant="warning">Warning</Button>
		<Button variant="error">Error</Button>
		<Button variant="outline">Outline</Button>
		<Button variant="flat">Flat</Button>
	</div>
)`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`() => (
	<div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
		<Button size="small">Small</Button>
		<Button size="medium">Medium</Button>
		<Button size="large">Large</Button>
	</div>
)`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => (
	<div style={{ display: 'flex', gap: 8 }}>
		<Button disabled>Secondary</Button>
		<Button variant="primary" disabled>
			Primary
		</Button>
		<Button variant="outline" disabled>
			Outline
		</Button>
		<Button variant="flat" disabled>
			Flat
		</Button>
	</div>
)`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => (
	<div style={{ display: 'flex', gap: 8 }}>
		<Button variant="secondary" aria-busy="true">
			Saving
		</Button>
		<Button variant="primary" aria-busy="true">
			Copying
		</Button>
	</div>
)`,...m.parameters?.docs?.source}}}})))()}g();export{u as Default,p as Disabled,m as Loading,f as Sizes,d as Variants,h as __namedExportsOrder,c as default};