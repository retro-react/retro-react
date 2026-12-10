import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as r}from"./iframe-Dh0sGHMO.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{n as a,t as o}from"./Container-C-orMIeh.js";import{n as s,t as c}from"./Text-CrqeenS6.js";import{a as l,c as u,l as d,n as f,r as p,u as m}from"./icons-BCK1bkHo.js";import{n as h,t as g}from"./Accordion-DxvMwjKH.js";var _=n({Controlled:()=>w,CustomIcons:()=>C,Default:()=>x,States:()=>S,__namedExportsOrder:()=>T,default:()=>b}),v,y,b,x,S,C,w,T;function E(){return(E=t((()=>{v=e(r()),a(),s(),m(),h(),y=i(),b={title:`Layout/Accordion`,id:`components-accordion`,component:g,parameters:{layout:`padded`},argTypes:{title:{control:`text`,description:`Text shown in the accordion header.`},icon:{control:!1,description:`Optional icon rendered before the title.`},defaultOpen:{control:`boolean`,description:`Initial open state when uncontrolled.`},open:{control:`boolean`,description:`Controlled open state. When set, the component becomes controlled.`},disabled:{control:`boolean`,description:`Prevents interaction with the accordion.`},loading:{control:`boolean`,description:`Shows a loading indicator inside the content area.`},animated:{control:`boolean`,description:`Animates the expand/collapse transition.`},onToggle:{action:`toggled`,description:`Called with the new open state when toggled.`}}},x={args:{title:`System Configuration`,icon:(0,y.jsx)(d,{size:16}),defaultOpen:!0,children:(0,y.jsx)(c,{variant:`paragraph`,children:`Configure display drivers, sound cards, and network protocols for your system.`})}},S={render:()=>(0,y.jsxs)(o,{sx:{display:`flex`,flexDirection:`column`,gap:2,maxWidth:500},children:[(0,y.jsx)(g,{title:`Open by default`,icon:(0,y.jsx)(l,{size:16}),defaultOpen:!0,children:(0,y.jsx)(c,{variant:`paragraph`,children:`This panel starts expanded.`})}),(0,y.jsx)(g,{title:`Loading state`,icon:(0,y.jsx)(f,{size:16}),loading:!0,defaultOpen:!0}),(0,y.jsx)(g,{title:`Disabled`,icon:(0,y.jsx)(p,{size:16}),disabled:!0,children:(0,y.jsx)(c,{variant:`paragraph`,children:`Cannot be opened.`})})]})},C={args:{title:`Advanced Options`,icon:(0,y.jsx)(d,{size:16}),expandIcon:`⊞`,collapseIcon:`⊟`,children:(0,y.jsx)(c,{variant:`paragraph`,children:`Override the default arrow with custom expand/collapse icons.`})}},w={render:()=>{let[e,t]=v.useState(!1);return(0,y.jsx)(g,{title:`Toggled: ${e?`open`:`closed`}`,icon:(0,y.jsx)(u,{size:16}),open:e,onToggle:t,children:(0,y.jsx)(c,{variant:`paragraph`,children:"Pass `open` and `onToggle` to fully control the accordion state."})})}},T=[`Default`,`States`,`CustomIcons`,`Controlled`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}}})))()}export{E as n,_ as t};