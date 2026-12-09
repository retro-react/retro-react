import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,t as r}from"./theme-ui-components.esm-CamlqOBZ.js";import{n as i,t as a}from"./Statistics-C90WsU3J.js";var o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),i(),o=t(),s={title:`Data Display/Statistics`,component:a,argTypes:{icon:{control:{disable:!0}},number:{description:`The primary numeric value to display.`},label:{description:`Caption shown beneath or beside the number.`},prefix:{description:`Small text rendered before the number (e.g. a currency symbol).`},suffix:{description:`Small text rendered after the number (e.g. a unit).`},size:{control:`select`,options:[`small`,`medium`,`large`],description:`Overall scale of number, label and icon.`},direction:{control:`inline-radio`,options:[`horizontal`,`vertical`],description:`Layout of label relative to the number.`}}},c=(0,o.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`currentColor`,height:`1em`,width:`1em`,children:[(0,o.jsx)(`path`,{fill:`none`,d:`M0 0h24v24H0z`}),(0,o.jsx)(`path`,{d:`M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0-2a8 8 0 100-16 8 8 0 000 16zm-3.5-6H14a.5.5 0 100-1h-4a2.5 2.5 0 110-5h1V6h2v2h2.5v2H10a.5.5 0 100 1h4a2.5 2.5 0 110 5h-1v2h-2v-2H8.5v-2z`})]}),l={args:{number:`42,500`,label:`Total Revenue`,prefix:`$`,size:`medium`,direction:`vertical`}},u={render:()=>(0,o.jsxs)(r,{sx:{gap:4},children:[(0,o.jsx)(a,{number:`42,500`,label:`Total Revenue`,prefix:`$`}),(0,o.jsx)(a,{number:`1,284`,label:`New Customers`}),(0,o.jsx)(a,{number:`98.6`,label:`Uptime`,suffix:`%`})]})},d={args:{number:`1,000`,label:`Total Investments`,prefix:`$`,icon:c}},f={args:{number:`256`,label:`Active Users`,direction:`horizontal`,icon:c}},p={render:()=>(0,o.jsxs)(r,{sx:{gap:4,alignItems:`center`},children:[(0,o.jsx)(a,{number:`120`,label:`Small`,size:`small`}),(0,o.jsx)(a,{number:`120`,label:`Medium`,size:`medium`}),(0,o.jsx)(a,{number:`120`,label:`Large`,size:`large`})]})},m={args:{number:`17`,label:`Unread messages`,onClick:()=>alert(`Opening inbox`)},parameters:{docs:{description:{story:"With `onClick`, the statistic is a focusable button that Enter and Space activate."}}}},h=[`Default`,`Dashboard`,`WithIcon`,`Horizontal`,`Sizes`,`Clickable`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
	args: {
		number: '42,500',
		label: 'Total Revenue',
		prefix: '$',
		size: 'medium',
		direction: 'vertical',
	},
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Flex sx={{ gap: 4 }}>
			<Statistics number="42,500" label="Total Revenue" prefix="$" />
			<Statistics number="1,284" label="New Customers" />
			<Statistics number="98.6" label="Uptime" suffix="%" />
		</Flex>
	),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
	args: {
		number: '1,000',
		label: 'Total Investments',
		prefix: '$',
		icon: DollarIcon,
	},
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
	args: {
		number: '256',
		label: 'Active Users',
		direction: 'horizontal',
		icon: DollarIcon,
	},
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Flex sx={{ gap: 4, alignItems: 'center' }}>
			<Statistics number="120" label="Small" size="small" />
			<Statistics number="120" label="Medium" size="medium" />
			<Statistics number="120" label="Large" size="large" />
		</Flex>
	),
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
	args: {
		number: '17',
		label: 'Unread messages',
		onClick: () => alert('Opening inbox'),
	},
	parameters: {
		docs: {
			description: {
				story:
					'With \`onClick\`, the statistic is a focusable button that Enter and Space activate.',
			},
		},
	},
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as Clickable,u as Dashboard,l as Default,f as Horizontal,p as Sizes,d as WithIcon,h as __namedExportsOrder,s as default};