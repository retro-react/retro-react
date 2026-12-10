import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,t as r}from"./Spinner-CWG0xpsS.js";var i,a,o,s,c,l;function u(){return(u=e((()=>{n(),i=t(),a={title:`Data and feedback/Spinner`,id:`components-spinner`,component:r,parameters:{docs:{description:{component:`Windows 95 style spinner for loading states.`}}},argTypes:{variant:{control:`select`,options:[`hourglass`,`dots`,`bars`,`rotating`],description:`Visual style of the loading indicator.`},size:{control:`select`,options:[`small`,`medium`,`large`],description:`Overall size of the spinner.`}}},o={args:{variant:`hourglass`,size:`medium`}},s={render:()=>(0,i.jsxs)(`div`,{style:{display:`flex`,gap:32,alignItems:`center`},children:[(0,i.jsx)(r,{variant:`hourglass`}),(0,i.jsx)(r,{variant:`dots`}),(0,i.jsx)(r,{variant:`bars`}),(0,i.jsx)(r,{variant:`rotating`})]})},c={render:()=>(0,i.jsxs)(`div`,{style:{display:`flex`,gap:32,alignItems:`center`},children:[(0,i.jsx)(r,{variant:`hourglass`,size:`small`}),(0,i.jsx)(r,{variant:`hourglass`,size:`medium`}),(0,i.jsx)(r,{variant:`hourglass`,size:`large`})]})},l=[`Default`,`Variants`,`Sizes`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'hourglass',
		size: 'medium',
	},
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
			<Spinner variant="hourglass" />
			<Spinner variant="dots" />
			<Spinner variant="bars" />
			<Spinner variant="rotating" />
		</div>
	),
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
			<Spinner variant="hourglass" size="small" />
			<Spinner variant="hourglass" size="medium" />
			<Spinner variant="hourglass" size="large" />
		</div>
	),
}`,...c.parameters?.docs?.source}}}})))()}u();export{o as Default,c as Sizes,s as Variants,l as __namedExportsOrder,a as default};