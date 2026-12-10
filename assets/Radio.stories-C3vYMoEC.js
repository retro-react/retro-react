import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./Text-CrqeenS6.js";import{n as a,r as o,t as s}from"./Radio-Q1PEUdeo.js";var c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{c=t(),r(),o(),l=n(),u={title:`Form controls/RadioGroup`,id:`forms-radiogroup`,component:a,decorators:[e=>(0,l.jsx)(`div`,{style:{background:`#c0c0c0`,padding:16},children:(0,l.jsx)(e,{})})],parameters:{docs:{description:{component:"Windows 95 style radio buttons for single-selection forms. Wrap `Radio` children inside a `RadioGroup` and share a `name`."}}},argTypes:{defaultValue:{description:`Initial selected value (uncontrolled).`},value:{description:`Selected value when controlled.`},disabled:{control:{type:`boolean`},description:`Disable every radio in the group.`}}},d={fontFamily:`MS Sans Serif, sans-serif`,fontSize:`11px`},f={args:{defaultValue:`card`},render:e=>{let[t,n]=(0,c.useState)(e.defaultValue);return(0,l.jsxs)(`div`,{style:{maxWidth:320},children:[(0,l.jsx)(i,{sx:{...d,mb:2,fontWeight:`bold`},children:`Choose payment method:`}),(0,l.jsxs)(a,{...e,onChange:n,children:[(0,l.jsx)(s,{label:`Credit card`,name:`payment`,value:`card`}),(0,l.jsx)(s,{label:`PayPal`,name:`payment`,value:`paypal`}),(0,l.jsx)(s,{label:`Bank transfer`,name:`payment`,value:`bank`}),(0,l.jsx)(s,{label:`Cash on delivery`,name:`payment`,value:`cod`})]}),(0,l.jsxs)(i,{sx:{...d,mt:2},children:[`Selected: `,t]})]})}},p={args:{defaultValue:`windows`,disabled:!0},render:e=>(0,l.jsxs)(`div`,{style:{maxWidth:320},children:[(0,l.jsx)(i,{sx:{...d,mb:2,fontWeight:`bold`},children:`Operating system:`}),(0,l.jsxs)(a,{...e,children:[(0,l.jsx)(s,{label:`Windows 3.1`,name:`os`,value:`windows`}),(0,l.jsx)(s,{label:`MS-DOS 6.22`,name:`os`,value:`msdos`}),(0,l.jsx)(s,{label:`OS/2 Warp`,name:`os`,value:`os2`})]})]})},m={args:{defaultValue:`balanced`},render:e=>{let[t,n]=(0,c.useState)(e.defaultValue);return(0,l.jsxs)(`div`,{style:{maxWidth:420},children:[(0,l.jsx)(i,{sx:{...d,mb:2,fontWeight:`bold`},children:`Power plan:`}),(0,l.jsxs)(a,{...e,onChange:n,children:[(0,l.jsx)(s,{label:`High Performance, maximum speed and responsiveness`,name:`config`,value:`performance`}),(0,l.jsx)(s,{label:`Balanced, good performance with power efficiency`,name:`config`,value:`balanced`}),(0,l.jsx)(s,{label:`Power Saver, extended battery life on laptops`,name:`config`,value:`powersaver`})]}),(0,l.jsxs)(i,{sx:{...d,mt:2},children:[`Selected: `,t]})]})}},h={render:()=>{let[e,t]=(0,c.useState)(`tile`);return(0,l.jsxs)(`div`,{style:{maxWidth:320},children:[(0,l.jsxs)(a,{value:e,onChange:t,name:`wallpaper`,children:[(0,l.jsx)(s,{label:`Tile`,value:`tile`}),(0,l.jsx)(s,{label:`Center`,value:`center`}),(0,l.jsx)(s,{label:`Stretch`,value:`stretch`})]}),(0,l.jsx)(`button`,{type:`button`,onClick:()=>t(`tile`),children:`Reset to Tile`})]})}},g={args:{defaultValue:`lpt1`,name:`port`},render:e=>(0,l.jsxs)(a,{...e,children:[(0,l.jsx)(s,{label:`LPT1`,value:`lpt1`}),(0,l.jsx)(s,{label:`COM1`,value:`com1`}),(0,l.jsx)(s,{label:`COM2 (in use)`,value:`com2`,disabled:!0})]})},_=[`Default`,`Disabled`,`WithLongLabels`,`Controlled`,`DisabledOption`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
	args: { defaultValue: 'card' },
	render: (args) => {
		const [value, setValue] = useState(args.defaultValue);
		return (
			<div style={{ maxWidth: 320 }}>
				<Text sx={{ ...label, mb: 2, fontWeight: 'bold' }}>
					Choose payment method:
				</Text>
				<RadioGroup {...args} onChange={setValue}>
					<Radio label="Credit card" name="payment" value="card" />
					<Radio label="PayPal" name="payment" value="paypal" />
					<Radio label="Bank transfer" name="payment" value="bank" />
					<Radio label="Cash on delivery" name="payment" value="cod" />
				</RadioGroup>
				<Text sx={{ ...label, mt: 2 }}>Selected: {value}</Text>
			</div>
		);
	},
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
	args: { defaultValue: 'windows', disabled: true },
	render: (args) => (
		<div style={{ maxWidth: 320 }}>
			<Text sx={{ ...label, mb: 2, fontWeight: 'bold' }}>
				Operating system:
			</Text>
			<RadioGroup {...args}>
				<Radio label="Windows 3.1" name="os" value="windows" />
				<Radio label="MS-DOS 6.22" name="os" value="msdos" />
				<Radio label="OS/2 Warp" name="os" value="os2" />
			</RadioGroup>
		</div>
	),
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
	args: { defaultValue: 'balanced' },
	render: (args) => {
		const [value, setValue] = useState(args.defaultValue);
		return (
			<div style={{ maxWidth: 420 }}>
				<Text sx={{ ...label, mb: 2, fontWeight: 'bold' }}>Power plan:</Text>
				<RadioGroup {...args} onChange={setValue}>
					<Radio
						label="High Performance, maximum speed and responsiveness"
						name="config"
						value="performance"
					/>
					<Radio
						label="Balanced, good performance with power efficiency"
						name="config"
						value="balanced"
					/>
					<Radio
						label="Power Saver, extended battery life on laptops"
						name="config"
						value="powersaver"
					/>
				</RadioGroup>
				<Text sx={{ ...label, mt: 2 }}>Selected: {value}</Text>
			</div>
		);
	},
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [value, setValue] = useState('tile');
		return (
			<div style={{ maxWidth: 320 }}>
				<RadioGroup value={value} onChange={setValue} name="wallpaper">
					<Radio label="Tile" value="tile" />
					<Radio label="Center" value="center" />
					<Radio label="Stretch" value="stretch" />
				</RadioGroup>
				<button type="button" onClick={() => setValue('tile')}>
					Reset to Tile
				</button>
			</div>
		);
	},
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
	args: { defaultValue: 'lpt1', name: 'port' },
	render: (args) => (
		<RadioGroup {...args}>
			<Radio label="LPT1" value="lpt1" />
			<Radio label="COM1" value="com1" />
			<Radio label="COM2 (in use)" value="com2" disabled />
		</RadioGroup>
	),
}`,...g.parameters?.docs?.source}}}})))()}v();export{h as Controlled,f as Default,p as Disabled,g as DisabledOption,m as WithLongLabels,_ as __namedExportsOrder,u as default};