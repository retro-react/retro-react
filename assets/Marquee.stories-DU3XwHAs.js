import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n,t as r}from"./Marquee-CuH8loEF.js";var i=t({Default:()=>o,Fast:()=>c,PauseOnHover:()=>s,__namedExportsOrder:()=>l,default:()=>a}),a,o,s,c,l;function u(){return(u=e((()=>{n(),a={title:`Retro extras/Marquee`,id:`components-marquee`,component:r,argTypes:{size:{control:{type:`radio`},options:[`small`,`medium`,`large`],description:`Font size preset for the scrolling content.`},color:{control:{type:`color`},description:`Text color (any valid CSS color).`},speed:{control:{type:`text`},description:`Animation duration as a CSS time value (e.g. "10s"). Lower = faster.`},gap:{control:{type:`text`},description:`Spacing between the two repeated text tracks.`},pauseOnHover:{description:`Pause the scroll animation while the user hovers the marquee.`}}},o={args:{children:`★ Breaking news, retro is back! ★ Tune in for more updates.`,color:`#000000`,speed:`20s`,size:`medium`,gap:`2rem`,pauseOnHover:!1}},s={args:{...o.args,pauseOnHover:!0,children:`Hover me to pause the scroll →`}},c={args:{...o.args,speed:`6s`,size:`large`,color:`#d2042d`,children:`⚠ URGENT BULLETIN ⚠`}},l=[`Default`,`PauseOnHover`,`Fast`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
	args: {
		children: '★ Breaking news, retro is back! ★ Tune in for more updates.',
		color: '#000000',
		speed: '20s',
		size: 'medium',
		gap: '2rem',
		pauseOnHover: false,
	},
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
	args: {
		...Default.args,
		pauseOnHover: true,
		children: 'Hover me to pause the scroll →',
	},
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
	args: {
		...Default.args,
		speed: '6s',
		size: 'large',
		color: '#d2042d',
		children: '⚠ URGENT BULLETIN ⚠',
	},
}`,...c.parameters?.docs?.source}}}})))()}export{u as n,i as t};