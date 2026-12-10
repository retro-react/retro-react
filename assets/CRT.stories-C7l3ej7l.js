import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./CRT-DE_dtse_.js";var r,i,a,o,s,c,l,u,d;function f(){return(f=e((()=>{t(),r={title:`Retro extras/CRT`,id:`components-crt`,component:n,parameters:{layout:`centered`},argTypes:{phosphor:{control:{type:`select`},options:[`green`,`amber`,`white`,`blue`],description:`Phosphor color of the simulated CRT tube.`},scanlines:{control:{type:`boolean`},description:`Overlay horizontal scanlines.`},curvature:{control:{type:`boolean`},description:`Apply a subtle CRT screen curvature.`},flicker:{control:{type:`boolean`},description:`Animate a faint screen flicker (use sparingly).`},glowIntensity:{control:{type:`range`,min:0,max:1,step:.1},description:`Strength of the phosphor glow halo (0–1).`}}},i=`> SYSTEM STARTUP...
> LOADING RETRO INTERFACE v1.0
> MEMORY: 640K OK
> GRAPHICS: VGA DETECTED
>
> C:\\> DIR
> RETRO.EXE    12,345   07-20-25   3:14p
> CONFIG.SYS      234   07-20-25   3:14p
> AUTOEXEC.BAT    456   07-20-25   3:14p
>
> C:\\> _`,a={args:{phosphor:`green`,scanlines:!0,curvature:!0,flicker:!1,glowIntensity:.5,children:i}},o={args:{...a.args,phosphor:`amber`,glowIntensity:.6}},s={args:{...a.args,phosphor:`white`,glowIntensity:.3}},c={args:{...a.args,phosphor:`blue`,flicker:!0,glowIntensity:.7}},l={args:{...a.args,phosphor:`blue`}},u={args:{...a.args,scanlines:!1,curvature:!1,glowIntensity:0}},d=[`Default`,`Amber`,`PaperWhite`,`WithFlicker`,`Blue`,`NoScreenEffects`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
	args: {
		phosphor: 'green',
		scanlines: true,
		curvature: true,
		flicker: false,
		glowIntensity: 0.5,
		children: terminalText,
	},
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
	args: {
		...Default.args,
		phosphor: 'amber',
		glowIntensity: 0.6,
	},
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
	args: {
		...Default.args,
		phosphor: 'white',
		glowIntensity: 0.3,
	},
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
	args: {
		...Default.args,
		phosphor: 'blue',
		flicker: true,
		glowIntensity: 0.7,
	},
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
	args: {
		...Default.args,
		phosphor: 'blue',
	},
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
	args: {
		...Default.args,
		scanlines: false,
		curvature: false,
		glowIntensity: 0,
	},
}`,...u.parameters?.docs?.source}}}})))()}f();export{o as Amber,l as Blue,a as Default,u as NoScreenEffects,s as PaperWhite,c as WithFlicker,d as __namedExportsOrder,r as default};