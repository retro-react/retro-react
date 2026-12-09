import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{i as r,n as i,r as a,t as o}from"./Tabs-C0ypxR0N.js";var s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{s=t(),r(),c=n(),l={title:`Components/Tabs`,component:a,argTypes:{children:{control:!1},defaultActiveTabLabel:{description:`Label of the tab selected initially in uncontrolled mode.`},activeTabLabel:{description:`Currently selected tab label when used in controlled mode.`},onTabChange:{description:`Called with the new label whenever the active tab changes.`}}},u={args:{defaultActiveTabLabel:`general`},render:e=>(0,c.jsxs)(a,{...e,children:[(0,c.jsx)(o,{label:`general`,children:`General`}),(0,c.jsx)(o,{label:`advanced`,children:`Advanced`}),(0,c.jsx)(o,{label:`about`,children:`About`}),(0,c.jsx)(i,{label:`general`,children:`Configure the basic settings for your application here.`}),(0,c.jsx)(i,{label:`advanced`,children:`Fine-tune performance, caching and experimental flags.`}),(0,c.jsx)(i,{label:`about`,children:`retro-react v1.0, a React component library with a 90s flair.`})]})},d=()=>{let[e,t]=(0,s.useState)(`display`);return(0,c.jsxs)(`div`,{children:[(0,c.jsxs)(a,{activeTabLabel:e,onTabChange:t,children:[(0,c.jsx)(o,{label:`display`,children:`Display`}),(0,c.jsx)(o,{label:`sound`,children:`Sound`}),(0,c.jsx)(o,{label:`network`,children:`Network`}),(0,c.jsx)(i,{label:`display`,children:`Screen resolution and colours.`}),(0,c.jsx)(i,{label:`sound`,children:`Volume and system sounds.`}),(0,c.jsx)(i,{label:`network`,children:`Dial-up and LAN settings.`})]}),(0,c.jsxs)(`p`,{style:{fontFamily:`sans-serif`,fontSize:12},children:[`Active tab: `,e,` `,(0,c.jsx)(`button`,{type:`button`,onClick:()=>t(`network`),children:`Go to Network`})]})]})},f={parameters:{docs:{description:{story:"The parent owns the active tab through `activeTabLabel` and `onTabChange`."}}},render:()=>(0,c.jsx)(d,{})},p={parameters:{docs:{description:{story:"A `Tab` `onClick` runs before the tab is activated. Calling `event.preventDefault()` keeps the current tab, as the Locked tab does here."}}},render:()=>(0,c.jsxs)(a,{children:[(0,c.jsx)(o,{label:`open`,children:`Open`}),(0,c.jsx)(o,{label:`locked`,onClick:e=>e.preventDefault(),children:`Locked`}),(0,c.jsx)(i,{label:`open`,children:`This tab can be selected.`}),(0,c.jsx)(i,{label:`locked`,children:`This content is never shown.`})]})},m=[`Default`,`Controlled`,`WithClickHandler`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
	args: {
		defaultActiveTabLabel: 'general',
	},
	render: (args) => (
		<Tabs {...args}>
			<Tab label="general">General</Tab>
			<Tab label="advanced">Advanced</Tab>
			<Tab label="about">About</Tab>
			<TabContent label="general">
				Configure the basic settings for your application here.
			</TabContent>
			<TabContent label="advanced">
				Fine-tune performance, caching and experimental flags.
			</TabContent>
			<TabContent label="about">
				retro-react v1.0, a React component library with a 90s flair.
			</TabContent>
		</Tabs>
	),
}`,...u.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			description: {
				story:
					'The parent owns the active tab through \`activeTabLabel\` and \`onTabChange\`.',
			},
		},
	},
	render: () => <ControlledTabs />,
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			description: {
				story:
					'A \`Tab\` \`onClick\` runs before the tab is activated. Calling \`event.preventDefault()\` keeps the current tab, as the Locked tab does here.',
			},
		},
	},
	render: () => (
		<Tabs>
			<Tab label="open">Open</Tab>
			<Tab label="locked" onClick={(event) => event.preventDefault()}>
				Locked
			</Tab>
			<TabContent label="open">This tab can be selected.</TabContent>
			<TabContent label="locked">This content is never shown.</TabContent>
		</Tabs>
	),
}`,...p.parameters?.docs?.source}}}})))()}h();export{f as Controlled,u as Default,p as WithClickHandler,m as __namedExportsOrder,l as default};