import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Dh0sGHMO.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{i,n as a,r as o,t as s}from"./Tabs-Dt0rE02X.js";var c=t({Controlled:()=>m,Default:()=>f,FromAnArray:()=>_,WithClickHandler:()=>h,__namedExportsOrder:()=>v,default:()=>d}),l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{l=n(),i(),u=r(),d={title:`App chrome/Tabs`,id:`components-tabs`,component:o,argTypes:{children:{control:!1},defaultActiveTabLabel:{description:`Label of the tab selected initially in uncontrolled mode.`},activeTabLabel:{description:`Currently selected tab label when used in controlled mode.`},onTabChange:{description:`Called with the new label whenever the active tab changes.`}}},f={args:{defaultActiveTabLabel:`general`},render:e=>(0,u.jsxs)(o,{...e,children:[(0,u.jsx)(s,{label:`general`,children:`General`}),(0,u.jsx)(s,{label:`advanced`,children:`Advanced`}),(0,u.jsx)(s,{label:`about`,children:`About`}),(0,u.jsx)(a,{label:`general`,children:`Configure the basic settings for your application here.`}),(0,u.jsx)(a,{label:`advanced`,children:`Fine-tune performance, caching and experimental flags.`}),(0,u.jsx)(a,{label:`about`,children:`retro-react v1.0, a React component library with a 90s flair.`})]})},p=()=>{let[e,t]=(0,l.useState)(`display`);return(0,u.jsxs)(`div`,{children:[(0,u.jsxs)(o,{activeTabLabel:e,onTabChange:t,children:[(0,u.jsx)(s,{label:`display`,children:`Display`}),(0,u.jsx)(s,{label:`sound`,children:`Sound`}),(0,u.jsx)(s,{label:`network`,children:`Network`}),(0,u.jsx)(a,{label:`display`,children:`Screen resolution and colours.`}),(0,u.jsx)(a,{label:`sound`,children:`Volume and system sounds.`}),(0,u.jsx)(a,{label:`network`,children:`Dial-up and LAN settings.`})]}),(0,u.jsxs)(`p`,{style:{fontFamily:`sans-serif`,fontSize:12},children:[`Active tab: `,e,` `,(0,u.jsx)(`button`,{type:`button`,onClick:()=>t(`network`),children:`Go to Network`})]})]})},m={parameters:{docs:{description:{story:"The parent owns the active tab through `activeTabLabel` and `onTabChange`."}}},render:()=>(0,u.jsx)(p,{})},h={parameters:{docs:{description:{story:"A `Tab` `onClick` runs before the tab is activated. Calling `event.preventDefault()` keeps the current tab, as the Locked tab does here."}}},render:()=>(0,u.jsxs)(o,{children:[(0,u.jsx)(s,{label:`open`,children:`Open`}),(0,u.jsx)(s,{label:`locked`,onClick:e=>e.preventDefault(),children:`Locked`}),(0,u.jsx)(a,{label:`open`,children:`This tab can be selected.`}),(0,u.jsx)(a,{label:`locked`,children:`This content is never shown.`})]})},g=[{label:`General`,body:`System: retro-react 2.1`},{label:`Device Manager`,body:`View devices by type.`},{label:`Performance`,body:`Your system is configured for best speed.`}],_={parameters:{docs:{description:{story:"Tabs built with `.map()`, mixed with a fragment. Arrays and fragments of `Tab` and `TabContent` are flattened."}}},render:()=>(0,u.jsxs)(o,{children:[g.map(e=>(0,u.jsx)(s,{label:e.label,children:e.label},e.label)),g.map(e=>(0,u.jsx)(a,{label:e.label,children:e.body},e.label))]})},v=[`Default`,`Controlled`,`WithClickHandler`,`FromAnArray`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			description: {
				story:
					'The parent owns the active tab through \`activeTabLabel\` and \`onTabChange\`.',
			},
		},
	},
	render: () => <ControlledTabs />,
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			description: {
				story:
					'Tabs built with \`.map()\`, mixed with a fragment. Arrays and fragments of \`Tab\` and \`TabContent\` are flattened.',
			},
		},
	},
	render: () => (
		<Tabs>
			{pages.map((page) => (
				<Tab key={page.label} label={page.label}>
					{page.label}
				</Tab>
			))}
			{pages.map((page) => (
				<TabContent key={page.label} label={page.label}>
					{page.body}
				</TabContent>
			))}
		</Tabs>
	),
}`,..._.parameters?.docs?.source}}}})))()}export{y as n,c as t};