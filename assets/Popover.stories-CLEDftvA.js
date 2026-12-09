import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./Text-JBIhlq62.js";import{n as a,t as o}from"./Modal-DeiOa7vl.js";import{i as s,n as c,r as l,t as u}from"./Popover-DbIBTskN.js";var d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{d=t(),a(),r(),s(),f=n(),p={title:`Components/Popover`,component:u,parameters:{docs:{description:{component:"A Windows 95-styled popover that renders its content in a portal. Compose with `PopoverButton` and `PopoverContent`."}},backgrounds:{default:`win31`,values:[{name:`win31`,value:`#C0C0C0`}]}},argTypes:{position:{options:[`top`,`right`,`bottom`,`left`],control:{type:`radio`},description:`Where the content opens relative to the trigger.`},closeOnClickOutside:{control:{type:`boolean`},description:`Dismiss the popover when clicking outside.`},isOpen:{description:"Optional. When provided, the popover becomes controlled, pair with `onOpenChange`."}}},m={args:{position:`bottom`,closeOnClickOutside:!0},render:e=>(0,f.jsx)(`div`,{style:{display:`flex`,justifyContent:`center`,padding:80},children:(0,f.jsxs)(u,{...e,children:[(0,f.jsx)(c,{children:`Open Popover`}),(0,f.jsx)(l,{children:(0,f.jsx)(i,{variant:`paragraph`,sx:{margin:0,fontSize:`11px`,lineHeight:1.3},children:`This popover renders in a portal.`})})]})})},h={render:()=>(0,f.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2, 1fr)`,gap:80,padding:80,justifyItems:`center`},children:[`top`,`right`,`bottom`,`left`].map(e=>(0,f.jsxs)(u,{position:e,children:[(0,f.jsx)(c,{children:e}),(0,f.jsx)(l,{children:(0,f.jsxs)(i,{sx:{margin:0,fontSize:`11px`},children:[`Position: `,e]})})]},e))})},g={parameters:{docs:{description:{story:"`defaultOpen` shows the content on first render."}}},render:()=>(0,f.jsx)(`div`,{style:{display:`flex`,justifyContent:`center`,padding:80},children:(0,f.jsxs)(u,{defaultOpen:!0,children:[(0,f.jsx)(c,{children:`Open Popover`}),(0,f.jsx)(l,{children:(0,f.jsx)(i,{sx:{margin:0,fontSize:`11px`},children:`Open from the start.`})})]})})},_=()=>{let[e,t]=(0,d.useState)(!1);return(0,f.jsxs)(`div`,{style:{display:`flex`,gap:16,padding:80},children:[(0,f.jsxs)(u,{isOpen:e,onOpenChange:t,children:[(0,f.jsx)(c,{children:`Toggle`}),(0,f.jsx)(l,{children:(0,f.jsx)(i,{sx:{margin:0,fontSize:`11px`},children:`The parent holds the open state.`})})]}),(0,f.jsxs)(`span`,{style:{fontFamily:`sans-serif`,fontSize:12},children:[`isOpen: `,String(e)]})]})},v={parameters:{docs:{description:{story:"Pass `isOpen` and `onOpenChange` to control the popover."}}},render:()=>(0,f.jsx)(_,{})},y=()=>{let[e,t]=(0,d.useState)(!0);return(0,f.jsxs)(`div`,{style:{padding:40},children:[(0,f.jsx)(`button`,{type:`button`,onClick:()=>t(!0),children:`Open dialog`}),(0,f.jsx)(o,{open:e,onClose:()=>t(!1),title:`Settings`,children:(0,f.jsxs)(u,{position:`top`,children:[(0,f.jsx)(c,{children:`More`}),(0,f.jsx)(l,{children:(0,f.jsx)(i,{sx:{margin:0,fontSize:`11px`},children:`Escape closes this popover first, then the dialog.`})})]})})]})},b={parameters:{docs:{description:{story:`A popover opened from a Modal is drawn above it. The first Escape closes the popover and the second one closes the dialog.`}}},render:()=>(0,f.jsx)(y,{})},x=[`Default`,`Positions`,`DefaultOpen`,`Controlled`,`InsideModal`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
	args: {
		position: 'bottom',
		closeOnClickOutside: true,
	},
	render: (args) => (
		<div style={{ display: 'flex', justifyContent: 'center', padding: 80 }}>
			<Popover {...args}>
				<PopoverButton>Open Popover</PopoverButton>
				<PopoverContent>
					<Text
						variant="paragraph"
						sx={{ margin: 0, fontSize: '11px', lineHeight: 1.3 }}
					>
						This popover renders in a portal.
					</Text>
				</PopoverContent>
			</Popover>
		</div>
	),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div
			style={{
				display: 'grid',
				gridTemplateColumns: 'repeat(2, 1fr)',
				gap: 80,
				padding: 80,
				justifyItems: 'center',
			}}
		>
			{(['top', 'right', 'bottom', 'left'] as const).map((position) => (
				<Popover key={position} position={position}>
					<PopoverButton>{position}</PopoverButton>
					<PopoverContent>
						<Text sx={{ margin: 0, fontSize: '11px' }}>
							Position: {position}
						</Text>
					</PopoverContent>
				</Popover>
			))}
		</div>
	),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			description: {
				story: '\`defaultOpen\` shows the content on first render.',
			},
		},
	},
	render: () => (
		<div style={{ display: 'flex', justifyContent: 'center', padding: 80 }}>
			<Popover defaultOpen>
				<PopoverButton>Open Popover</PopoverButton>
				<PopoverContent>
					<Text sx={{ margin: 0, fontSize: '11px' }}>Open from the start.</Text>
				</PopoverContent>
			</Popover>
		</div>
	),
}`,...g.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			description: {
				story: 'Pass \`isOpen\` and \`onOpenChange\` to control the popover.',
			},
		},
	},
	render: () => <ControlledPopover />,
}`,...v.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			description: {
				story:
					'A popover opened from a Modal is drawn above it. The first Escape closes the popover and the second one closes the dialog.',
			},
		},
	},
	render: () => <PopoverInModal />,
}`,...b.parameters?.docs?.source}}}})))()}S();export{v as Controlled,m as Default,g as DefaultOpen,b as InsideModal,h as Positions,x as __namedExportsOrder,p as default};