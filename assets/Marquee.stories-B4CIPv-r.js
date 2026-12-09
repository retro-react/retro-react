import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./Marquee-BhAEzrv2.js";var r,i,a,o,s;function c(){return(c=e((()=>{t(),r={title:`Components/Marquee`,component:n,argTypes:{size:{control:{type:`radio`},options:[`small`,`medium`,`large`],description:`Font size preset for the scrolling content.`},color:{control:{type:`color`},description:`Text color (any valid CSS color).`},speed:{control:{type:`text`},description:`Animation duration as a CSS time value (e.g. "10s"). Lower = faster.`},gap:{control:{type:`text`},description:`Spacing between the two repeated text tracks.`},pauseOnHover:{description:`Pause the scroll animation while the user hovers the marquee.`}}},i={args:{children:`★ Breaking news, retro is back! ★ Tune in for more updates.`,color:`#000000`,speed:`20s`,size:`medium`,gap:`2rem`,pauseOnHover:!1}},a={args:{...i.args,pauseOnHover:!0,children:`Hover me to pause the scroll →`}},o={args:{...i.args,speed:`6s`,size:`large`,color:`#d2042d`,children:`⚠ URGENT BULLETIN ⚠`}},s=[`Default`,`PauseOnHover`,`Fast`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
	args: {
		children: '★ Breaking news, retro is back! ★ Tune in for more updates.',
		color: '#000000',
		speed: '20s',
		size: 'medium',
		gap: '2rem',
		pauseOnHover: false,
	},
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
	args: {
		...Default.args,
		pauseOnHover: true,
		children: 'Hover me to pause the scroll →',
	},
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
	args: {
		...Default.args,
		speed: '6s',
		size: 'large',
		color: '#d2042d',
		children: '⚠ URGENT BULLETIN ⚠',
	},
}`,...o.parameters?.docs?.source}}}})))()}c();export{i as Default,o as Fast,a as PauseOnHover,s as __namedExportsOrder,r as default};