import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,t as r}from"./Pager-BSS0Csv-.js";var i,a,o,s,c,l,u;function d(){return(d=e((()=>{n(),i=t(),a={title:`Retro extras/Pager`,id:`components-pager`,component:r,parameters:{docs:{description:{component:`A pager (beeper) display, like the ones people carried in the 80s and 90s. It cycles through a list of messages with PREV/NEXT buttons.`}}},argTypes:{variant:{control:{type:`select`},options:[`default`,`terminal`,`retro`,`amber`],description:`Display colour scheme.`},messages:{control:{type:`object`},description:`List of messages displayed on the pager screen.`},deviceLabel:{description:`Brand label shown above the screen.`},onButtonPress:{description:`Fired with the new message index when PREV/NEXT is pressed.`}}},o={args:{variant:`default`,messages:[`NEW MESSAGE`,`CALL HOME`,`MEETING @ 3PM`,`LOW BATTERY`]}},s={render:()=>(0,i.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(280px, 1fr))`,gap:`2rem`},children:[(0,i.jsx)(r,{variant:`default`,messages:[`NEW MESSAGE`,`CALL HOME`,`MEETING TODAY`]}),(0,i.jsx)(r,{variant:`terminal`,messages:[`SYSTEM READY`,`ACCESS GRANTED`,`PROCESSING...`]}),(0,i.jsx)(r,{variant:`retro`,messages:[`WELCOME TO 1990`,`CHECK EMAIL`,`HAVE A NICE DAY`]}),(0,i.jsx)(r,{variant:`amber`,messages:[`AMBER DISPLAY`,`CLASSIC LOOK`,`OLD SCHOOL`]})]})},c={args:{variant:`retro`,messages:[`NUEVO MENSAJE`,`LLAMAR A CASA`,`REUNIÓN @ 3PM`],deviceLabel:`RETROCOM-ES`,prevLabel:`◀ ANTERIOR`,nextLabel:`SIGUIENTE ▶`,renderPageIndicator:(e,t)=>`${e} de ${t}`},parameters:{docs:{description:{story:"Override `deviceLabel`, `prevLabel`, `nextLabel`, and `renderPageIndicator` for localization."}}}},l={args:{variant:`default`,messages:[]}},u=[`Default`,`Variants`,`Localized`,`Empty`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'default',
		messages: ['NEW MESSAGE', 'CALL HOME', 'MEETING @ 3PM', 'LOW BATTERY'],
	},
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div
			style={{
				display: 'grid',
				gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
				gap: '2rem',
			}}
		>
			<Pager
				variant="default"
				messages={['NEW MESSAGE', 'CALL HOME', 'MEETING TODAY']}
			/>
			<Pager
				variant="terminal"
				messages={['SYSTEM READY', 'ACCESS GRANTED', 'PROCESSING...']}
			/>
			<Pager
				variant="retro"
				messages={['WELCOME TO 1990', 'CHECK EMAIL', 'HAVE A NICE DAY']}
			/>
			<Pager
				variant="amber"
				messages={['AMBER DISPLAY', 'CLASSIC LOOK', 'OLD SCHOOL']}
			/>
		</div>
	),
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'retro',
		messages: ['NUEVO MENSAJE', 'LLAMAR A CASA', 'REUNIÓN @ 3PM'],
		deviceLabel: 'RETROCOM-ES',
		prevLabel: '◀ ANTERIOR',
		nextLabel: 'SIGUIENTE ▶',
		renderPageIndicator: (c, t) => \`\${c} de \${t}\`,
	},
	parameters: {
		docs: {
			description: {
				story:
					'Override \`deviceLabel\`, \`prevLabel\`, \`nextLabel\`, and \`renderPageIndicator\` for localization.',
			},
		},
	},
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'default',
		messages: [],
	},
}`,...l.parameters?.docs?.source}}}})))()}d();export{o as Default,l as Empty,c as Localized,s as Variants,u as __namedExportsOrder,a as default};