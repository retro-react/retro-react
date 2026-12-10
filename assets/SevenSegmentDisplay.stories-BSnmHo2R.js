import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,t as r}from"./SevenSegmentDisplay-CrD7g-YI.js";var i,a,o,s,c,l,u,d,f;function p(){return(p=e((()=>{n(),i=t(),a={title:`Retro extras/SevenSegmentDisplay`,id:`components-sevensegmentdisplay`,component:r,parameters:{docs:{description:{component:`A pure-CSS seven-segment numeric display. Useful for visitor counters, scores, clocks, and digital readouts.`}}},argTypes:{value:{control:{type:`number`},description:`Numeric value to display.`},color:{control:{type:`color`},description:`Segment colour, any library colour name or CSS colour.`},size:{control:{type:`radio`},options:[`small`,`medium`,`large`]},segmentThickness:{control:{type:`radio`},options:[`none`,`thin`,`thick`],description:`Segment border thickness.`}}},o={args:{value:1946,color:`black`,size:`medium`,segmentThickness:`none`}},s={args:{value:8088,color:`#ff3333`,size:`large`,segmentThickness:`none`},render:e=>(0,i.jsx)(`div`,{style:{background:`black`,padding:`2rem`,display:`inline-block`},children:(0,i.jsx)(r,{...e})})},c={render:()=>(0,i.jsxs)(`div`,{style:{display:`flex`,alignItems:`flex-end`,gap:24},children:[(0,i.jsx)(r,{value:123,size:`small`}),(0,i.jsx)(r,{value:123,size:`medium`}),(0,i.jsx)(r,{value:123,size:`large`})]})},l={args:{...o.args,value:42,digits:6}},u={render:()=>(0,i.jsxs)(`div`,{style:{display:`flex`,alignItems:`flex-end`,gap:24},children:[(0,i.jsx)(r,{value:-12}),(0,i.jsx)(r,{value:3.14}),(0,i.jsx)(r,{value:-.5})]})},d={render:()=>(0,i.jsxs)(`div`,{style:{display:`flex`,alignItems:`flex-end`,gap:24},children:[(0,i.jsx)(r,{value:88,segmentThickness:`none`}),(0,i.jsx)(r,{value:88,segmentThickness:`thin`}),(0,i.jsx)(r,{value:88,segmentThickness:`thick`})]})},f=[`Default`,`OnBlackBackground`,`Sizes`,`LeadingZeros`,`NegativeAndDecimal`,`Thickness`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
	args: {
		value: 1946,
		color: 'black',
		size: 'medium',
		segmentThickness: 'none',
	},
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
	args: {
		value: 8088,
		color: '#ff3333',
		size: 'large',
		segmentThickness: 'none',
	},
	render: (args) => (
		<div
			style={{
				background: 'black',
				padding: '2rem',
				display: 'inline-block',
			}}
		>
			<SevenSegmentDisplay {...args} />
		</div>
	),
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', alignItems: 'flex-end', gap: 24 }}>
			<SevenSegmentDisplay value={123} size="small" />
			<SevenSegmentDisplay value={123} size="medium" />
			<SevenSegmentDisplay value={123} size="large" />
		</div>
	),
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
	args: {
		...Default.args,
		value: 42,
		digits: 6,
	},
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', alignItems: 'flex-end', gap: 24 }}>
			<SevenSegmentDisplay value={-12} />
			<SevenSegmentDisplay value={3.14} />
			<SevenSegmentDisplay value={-0.5} />
		</div>
	),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', alignItems: 'flex-end', gap: 24 }}>
			<SevenSegmentDisplay value={88} segmentThickness="none" />
			<SevenSegmentDisplay value={88} segmentThickness="thin" />
			<SevenSegmentDisplay value={88} segmentThickness="thick" />
		</div>
	),
}`,...d.parameters?.docs?.source}}}})))()}p();export{o as Default,l as LeadingZeros,u as NegativeAndDecimal,s as OnBlackBackground,c as Sizes,d as Thickness,f as __namedExportsOrder,a as default};