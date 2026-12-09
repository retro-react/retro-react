import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Ch6ambxs.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,t as a}from"./Container-BJiQcCuA.js";import{n as o,t as s}from"./Text-JBIhlq62.js";import{a as c,c as l,l as u,n as d,r as f,u as p}from"./icons-BCK1bkHo.js";import{n as m,t as h}from"./Accordion-TsdavOsD.js";var g,_,v,y,b,x,S,C;function w(){return(w=t((()=>{g=e(n()),i(),o(),p(),m(),_=r(),v={title:`Components/Accordion`,component:h,parameters:{layout:`padded`},argTypes:{title:{control:`text`,description:`Text shown in the accordion header.`},icon:{control:!1,description:`Optional icon rendered before the title.`},defaultOpen:{control:`boolean`,description:`Initial open state when uncontrolled.`},open:{control:`boolean`,description:`Controlled open state. When set, the component becomes controlled.`},disabled:{control:`boolean`,description:`Prevents interaction with the accordion.`},loading:{control:`boolean`,description:`Shows a loading indicator inside the content area.`},animated:{control:`boolean`,description:`Animates the expand/collapse transition.`},onToggle:{action:`toggled`,description:`Called with the new open state when toggled.`}}},y={args:{title:`System Configuration`,icon:(0,_.jsx)(u,{size:16}),defaultOpen:!0,children:(0,_.jsx)(s,{variant:`paragraph`,children:`Configure display drivers, sound cards, and network protocols for your system.`})}},b={render:()=>(0,_.jsxs)(a,{sx:{display:`flex`,flexDirection:`column`,gap:2,maxWidth:500},children:[(0,_.jsx)(h,{title:`Open by default`,icon:(0,_.jsx)(c,{size:16}),defaultOpen:!0,children:(0,_.jsx)(s,{variant:`paragraph`,children:`This panel starts expanded.`})}),(0,_.jsx)(h,{title:`Loading state`,icon:(0,_.jsx)(d,{size:16}),loading:!0,defaultOpen:!0}),(0,_.jsx)(h,{title:`Disabled`,icon:(0,_.jsx)(f,{size:16}),disabled:!0,children:(0,_.jsx)(s,{variant:`paragraph`,children:`Cannot be opened.`})})]})},x={args:{title:`Advanced Options`,icon:(0,_.jsx)(u,{size:16}),expandIcon:`⊞`,collapseIcon:`⊟`,children:(0,_.jsx)(s,{variant:`paragraph`,children:`Override the default arrow with custom expand/collapse icons.`})}},S={render:()=>{let[e,t]=g.useState(!1);return(0,_.jsx)(h,{title:`Toggled: ${e?`open`:`closed`}`,icon:(0,_.jsx)(l,{size:16}),open:e,onToggle:t,children:(0,_.jsx)(s,{variant:`paragraph`,children:"Pass `open` and `onToggle` to fully control the accordion state."})})}},C=[`Default`,`States`,`CustomIcons`,`Controlled`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	args: {
		title: 'System Configuration',
		icon: <SettingsIcon size={16} />,
		defaultOpen: true,
		children: (
			<Text variant="paragraph">
				Configure display drivers, sound cards, and network protocols for your
				system.
			</Text>
		),
	},
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Container
			sx={{ display: 'flex', flexDirection: 'column', gap: 2, maxWidth: 500 }}
		>
			<Accordion
				title="Open by default"
				icon={<FolderIcon size={16} />}
				defaultOpen
			>
				<Text variant="paragraph">This panel starts expanded.</Text>
			</Accordion>
			<Accordion
				title="Loading state"
				icon={<ComputerIcon size={16} />}
				loading
				defaultOpen
			/>
			<Accordion title="Disabled" icon={<DocumentIcon size={16} />} disabled>
				<Text variant="paragraph">Cannot be opened.</Text>
			</Accordion>
		</Container>
	),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
	args: {
		title: 'Advanced Options',
		icon: <SettingsIcon size={16} />,
		expandIcon: '⊞',
		collapseIcon: '⊟',
		children: (
			<Text variant="paragraph">
				Override the default arrow with custom expand/collapse icons.
			</Text>
		),
	},
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [open, setOpen] = React.useState(false);
		return (
			<Accordion
				title={\`Toggled: \${open ? 'open' : 'closed'}\`}
				icon={<RunIcon size={16} />}
				open={open}
				onToggle={setOpen}
			>
				<Text variant="paragraph">
					Pass \`open\` and \`onToggle\` to fully control the accordion state.
				</Text>
			</Accordion>
		);
	},
}`,...S.parameters?.docs?.source}}}})))()}w();export{S as Controlled,x as CustomIcons,y as Default,b as States,C as __namedExportsOrder,v as default};