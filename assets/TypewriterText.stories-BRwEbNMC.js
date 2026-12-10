import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./TypewriterText-C0vgyb2G.js";var r,i,a,o,s;function c(){return(c=e((()=>{t(),r={title:`Retro extras/TypewriterText`,id:`components-typewritertext`,component:n,argTypes:{text:{description:`Text to be typed out character by character.`},typingSpeed:{control:{type:`number`,min:10,max:500,step:10},description:`Milliseconds between each typed character.`},erasingSpeed:{control:{type:`number`,min:10,max:300,step:10},description:`Milliseconds between each erased character when repeat is enabled.`},pauseDuration:{control:{type:`number`,min:500,max:5e3,step:100},description:`How long to wait after typing finishes before erasing begins.`},restartPause:{control:{type:`number`,min:100,max:3e3,step:100},description:`How long to wait after erasing finishes before typing starts again.`},showCursor:{control:`boolean`,description:`Display a blinking cursor at the end of the text.`},cursor:{control:`text`,description:`Character to use as the cursor.`},repeat:{control:`boolean`,description:`Loop the type/erase animation.`},color:{control:`color`,description:`Text color.`}}},i={args:{text:`Life is like a box of chocolates. You never know what you are going to get.`,typingSpeed:80,repeat:!1,showCursor:!0,color:`#000000`}},a={args:{text:`Welcome to the retro terminal...`,typingSpeed:80,erasingSpeed:40,repeat:!0,pauseDuration:2e3,restartPause:1e3,showCursor:!0,cursor:`_`,color:`#00ff00`}},o={args:{text:`Plain typewriter text without a cursor.`,typingSpeed:70,showCursor:!1,color:`#000000`}},s=[`Default`,`Looping`,`NoCursor`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
	args: {
		text: 'Life is like a box of chocolates. You never know what you are going to get.',
		typingSpeed: 80,
		repeat: false,
		showCursor: true,
		color: '#000000',
	},
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
	args: {
		text: 'Welcome to the retro terminal...',
		typingSpeed: 80,
		erasingSpeed: 40,
		repeat: true,
		pauseDuration: 2000,
		restartPause: 1000,
		showCursor: true,
		cursor: '_',
		color: '#00ff00',
	},
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
	args: {
		text: 'Plain typewriter text without a cursor.',
		typingSpeed: 70,
		showCursor: false,
		color: '#000000',
	},
}`,...o.parameters?.docs?.source}}}})))()}c();export{i as Default,a as Looping,o as NoCursor,s as __namedExportsOrder,r as default};