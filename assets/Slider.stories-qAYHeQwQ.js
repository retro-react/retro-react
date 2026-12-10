import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Dh0sGHMO.js";import{n as r,t as i}from"./runtime-hcWY2Y2d.js";import{t as a}from"./jsx-runtime-DclU3Yl9.js";import{n as o,t as s}from"./Text-CrqeenS6.js";import{n as c,t as l}from"./Slider-C58gDuYT.js";var u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=t((()=>{i(),u=e(n()),o(),c(),d=a(),r(),{useArgs:f}=__STORYBOOK_MODULE_PREVIEW_API__,p={title:`Form controls/Slider`,id:`forms-slider`,component:l,decorators:[e=>(0,d.jsx)(`div`,{style:{background:`#c0c0c0`,padding:16},children:(0,d.jsx)(e,{})})],argTypes:{value:{description:`Current value (controlled).`},min:{description:`Minimum allowed value.`},max:{description:`Maximum allowed value.`},step:{description:`Increment between selectable values.`},showTooltip:{control:{type:`boolean`},description:`Show the value tooltip while hovering or dragging.`},showTicks:{control:{type:`boolean`},description:`Render tick marks along the track.`},marks:{description:'Object mapping values to labels, e.g. `{ 0: "Low", 100: "High" }`.'},disabled:{control:{type:`boolean`}}}},m=e=>{let[,t]=f();return(0,d.jsxs)(`div`,{style:{width:360,padding:20},children:[(0,d.jsxs)(s,{variant:`paragraph`,style:{marginBottom:10},children:[`Volume: `,e.value,`%`]}),(0,d.jsx)(l,{"aria-label":`Volume`,...e,onChange:e=>t({value:e})})]})},h=m.bind({}),h.args={value:50,min:0,max:100,step:1,showTooltip:!0,showTicks:!1,disabled:!1},g=m.bind({}),g.args={value:30,min:0,max:100,step:10,showTooltip:!0,showTicks:!0},_=()=>{let[e,t]=u.useState(2);return(0,d.jsxs)(`div`,{style:{width:360,padding:20},children:[(0,d.jsxs)(s,{variant:`paragraph`,style:{marginBottom:10},children:[`Graphics quality: `,[`Low`,`Medium`,`High`,`Ultra`][e]]}),(0,d.jsx)(l,{"aria-label":`Graphics quality`,value:e,min:0,max:3,step:1,onChange:t,showTooltip:!0,showTicks:!0,marks:{0:`Low`,1:`Medium`,2:`High`,3:`Ultra`}})]})},v=m.bind({}),v.args={value:25,min:0,max:100,disabled:!0,showTooltip:!1},y=()=>(0,d.jsx)(`div`,{style:{width:300},children:(0,d.jsx)(l,{label:`Speaker volume:`,defaultValue:60,showTicks:!0,step:10})}),b=[`Default`,`WithTicks`,`WithMarks`,`Disabled`,`WithLabel`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`(args) => {
	const [, updateArgs] = useArgs();
	return (
		<div style={{ width: 360, padding: 20 }}>
			<Text variant="paragraph" style={{ marginBottom: 10 }}>
				Volume: {args.value}%
			</Text>
			<Slider
				aria-label="Volume"
				{...args}
				onChange={(value) => updateArgs({ value })}
			/>
		</div>
	);
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`(args) => {
	const [, updateArgs] = useArgs();
	return (
		<div style={{ width: 360, padding: 20 }}>
			<Text variant="paragraph" style={{ marginBottom: 10 }}>
				Volume: {args.value}%
			</Text>
			<Slider
				aria-label="Volume"
				{...args}
				onChange={(value) => updateArgs({ value })}
			/>
		</div>
	);
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`() => {
	const [value, setValue] = React.useState(2);
	const labels = ['Low', 'Medium', 'High', 'Ultra'];
	return (
		<div style={{ width: 360, padding: 20 }}>
			<Text variant="paragraph" style={{ marginBottom: 10 }}>
				Graphics quality: {labels[value]}
			</Text>
			<Slider
				aria-label="Graphics quality"
				value={value}
				min={0}
				max={3}
				step={1}
				onChange={setValue}
				showTooltip
				showTicks
				marks={{ 0: 'Low', 1: 'Medium', 2: 'High', 3: 'Ultra' }}
			/>
		</div>
	);
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`(args) => {
	const [, updateArgs] = useArgs();
	return (
		<div style={{ width: 360, padding: 20 }}>
			<Text variant="paragraph" style={{ marginBottom: 10 }}>
				Volume: {args.value}%
			</Text>
			<Slider
				aria-label="Volume"
				{...args}
				onChange={(value) => updateArgs({ value })}
			/>
		</div>
	);
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`() => (
	<div style={{ width: 300 }}>
		<Slider label="Speaker volume:" defaultValue={60} showTicks step={10} />
	</div>
)`,...y.parameters?.docs?.source},description:{story:"`label` renders a `label` element above the track that names the input.",...y.parameters?.docs?.description}}}})))()}x();export{h as Default,v as Disabled,y as WithLabel,_ as WithMarks,g as WithTicks,b as __namedExportsOrder,p as default};