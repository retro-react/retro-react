import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,t as r}from"./Container-C-orMIeh.js";import{n as i,t as a}from"./Stepper-C56pGdkj.js";var o,s,c,l,u,d,f;function p(){return(p=e((()=>{n(),i(),o=t(),s={title:`More components/Stepper`,id:`components-stepper`,component:a,parameters:{docs:{description:{component:`Step-by-step progress indicator with Windows 95 styling, used to visualize multi-step flows such as checkout, onboarding or wizards.`}}},argTypes:{variant:{control:`select`,options:[`default`,`process`,`warning`,`success`],description:`Visual treatment for the step state colors (e.g. process is blue, warning is red).`},activeStep:{control:{type:`number`,min:0,max:4},description:`Zero-based index of the current step. Steps before it are marked completed.`},showLabels:{control:`boolean`,description:`Show the step text underneath each circle.`},steps:{description:`Ordered list of step labels.`}}},c=[`Cart`,`Address`,`Payment`,`Confirm`],l={args:{variant:`default`,showLabels:!0,activeStep:1,steps:c},render:e=>(0,o.jsx)(r,{sx:{width:`100%`,maxWidth:700},children:(0,o.jsx)(a,{...e})})},u={render:()=>(0,o.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:24},children:[(0,o.jsx)(a,{variant:`default`,activeStep:1,steps:[`Cart`,`Address`,`Payment`,`Confirm`]}),(0,o.jsx)(a,{variant:`process`,activeStep:2,steps:[`Queued`,`Building`,`Deploying`,`Live`]}),(0,o.jsx)(a,{variant:`warning`,activeStep:1,steps:[`Detected`,`Review`,`Mitigate`,`Resolved`]}),(0,o.jsx)(a,{variant:`success`,activeStep:3,steps:[`Upload`,`Scan`,`Verify`,`Done`]})]})},d={args:{variant:`default`,showLabels:!1,activeStep:2,steps:[`1`,`2`,`3`,`4`,`5`]},render:e=>(0,o.jsx)(r,{sx:{width:`100%`,maxWidth:400},children:(0,o.jsx)(a,{...e})})},f=[`Default`,`Variants`,`WithoutLabels`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'default',
		showLabels: true,
		activeStep: 1,
		steps: checkoutSteps,
	},
	render: (args) => (
		<Container sx={{ width: '100%', maxWidth: 700 }}>
			<Stepper {...args} />
		</Container>
	),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
			<Stepper
				variant="default"
				activeStep={1}
				steps={['Cart', 'Address', 'Payment', 'Confirm']}
			/>
			<Stepper
				variant="process"
				activeStep={2}
				steps={['Queued', 'Building', 'Deploying', 'Live']}
			/>
			<Stepper
				variant="warning"
				activeStep={1}
				steps={['Detected', 'Review', 'Mitigate', 'Resolved']}
			/>
			<Stepper
				variant="success"
				activeStep={3}
				steps={['Upload', 'Scan', 'Verify', 'Done']}
			/>
		</div>
	),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'default',
		showLabels: false,
		activeStep: 2,
		steps: ['1', '2', '3', '4', '5'],
	},
	render: (args) => (
		<Container sx={{ width: '100%', maxWidth: 400 }}>
			<Stepper {...args} />
		</Container>
	),
}`,...d.parameters?.docs?.source}}}})))()}p();export{l as Default,u as Variants,d as WithoutLabels,f as __namedExportsOrder,s as default};