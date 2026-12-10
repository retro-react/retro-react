import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./Terminal-iHf1TmJe.js";var r,i,a,o,s;function c(){return(c=e((()=>{t(),r={title:`Retro extras/Terminal`,id:`experimental-terminal`,component:n,argTypes:{prompt:{description:`String shown before each input line (e.g. "C:\\>" or "$").`},onCommandSubmit:{description:`Called with the submitted command. Returning a string or string array appends them as output.`},getCurrentText:{description:`Called on every keystroke with the current input value.`}}},i={args:{prompt:`C:\\>`}},a={args:{prompt:`$`,onCommandSubmit:e=>e.trim()===`help`?[`Available commands:`,`  help`,`  about`,`  clear`]:e.trim()===`about`?`retro-react Terminal v1.0`:`Unknown command: ${e}`}},o={args:{prompt:`C:\\>`,autoFocus:!1,inputLabel:`Command`}},s=[`Default`,`WithEcho`,`WithoutAutoFocus`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
	args: {
		prompt: 'C:\\\\>',
	},
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
	args: {
		prompt: '$',
		onCommandSubmit: (cmd) => {
			if (cmd.trim() === 'help') {
				return ['Available commands:', '  help', '  about', '  clear'];
			}
			if (cmd.trim() === 'about') {
				return 'retro-react Terminal v1.0';
			}
			return \`Unknown command: \${cmd}\`;
		},
	},
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
	args: {
		prompt: 'C:\\\\>',
		autoFocus: false,
		inputLabel: 'Command',
	},
}`,...o.parameters?.docs?.source}}}})))()}c();export{i as Default,a as WithEcho,o as WithoutAutoFocus,s as __namedExportsOrder,r as default};