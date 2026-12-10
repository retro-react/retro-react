import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Dh0sGHMO.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,t as a}from"./Text-CrqeenS6.js";import{n as o,t as s}from"./Modal-JGHdNKlm.js";import{i as c,n as l,r as u,t as d}from"./Popover-BsJqTwVV.js";var f=t({Controlled:()=>b,Default:()=>g,DefaultOpen:()=>v,InsideModal:()=>S,Positions:()=>_,__namedExportsOrder:()=>C,default:()=>h}),p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{p=n(),o(),i(),c(),m=r(),h={title:`Menus and dialogs/Popover`,id:`components-popover`,component:d,parameters:{docs:{description:{component:"A Windows 95-styled popover that renders its content in a portal. Compose with `PopoverButton` and `PopoverContent`."}},backgrounds:{default:`win31`,values:[{name:`win31`,value:`#C0C0C0`}]}},argTypes:{position:{options:[`top`,`right`,`bottom`,`left`],control:{type:`radio`},description:`Where the content opens relative to the trigger.`},closeOnClickOutside:{control:{type:`boolean`},description:`Dismiss the popover when clicking outside.`},isOpen:{description:"Optional. When provided, the popover becomes controlled, pair with `onOpenChange`."}}},g={args:{position:`bottom`,closeOnClickOutside:!0},render:e=>(0,m.jsx)(`div`,{style:{display:`flex`,justifyContent:`center`,padding:80},children:(0,m.jsxs)(d,{...e,children:[(0,m.jsx)(l,{children:`Open Popover`}),(0,m.jsx)(u,{children:(0,m.jsx)(a,{variant:`paragraph`,sx:{margin:0,fontSize:`11px`,lineHeight:1.3},children:`This popover renders in a portal.`})})]})})},_={render:()=>(0,m.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2, 1fr)`,gap:80,padding:80,justifyItems:`center`},children:[`top`,`right`,`bottom`,`left`].map(e=>(0,m.jsxs)(d,{position:e,children:[(0,m.jsx)(l,{children:e}),(0,m.jsx)(u,{children:(0,m.jsxs)(a,{sx:{margin:0,fontSize:`11px`},children:[`Position: `,e]})})]},e))})},v={parameters:{docs:{description:{story:"`defaultOpen` shows the content on first render."}}},render:()=>(0,m.jsx)(`div`,{style:{display:`flex`,justifyContent:`center`,padding:80},children:(0,m.jsxs)(d,{defaultOpen:!0,children:[(0,m.jsx)(l,{children:`Open Popover`}),(0,m.jsx)(u,{children:(0,m.jsx)(a,{sx:{margin:0,fontSize:`11px`},children:`Open from the start.`})})]})})},y=()=>{let[e,t]=(0,p.useState)(!1);return(0,m.jsxs)(`div`,{style:{display:`flex`,gap:16,padding:80},children:[(0,m.jsxs)(d,{isOpen:e,onOpenChange:t,children:[(0,m.jsx)(l,{children:`Toggle`}),(0,m.jsx)(u,{children:(0,m.jsx)(a,{sx:{margin:0,fontSize:`11px`},children:`The parent holds the open state.`})})]}),(0,m.jsxs)(`span`,{style:{fontFamily:`sans-serif`,fontSize:12},children:[`isOpen: `,String(e)]})]})},b={parameters:{docs:{description:{story:"Pass `isOpen` and `onOpenChange` to control the popover."}}},render:()=>(0,m.jsx)(y,{})},x=()=>{let[e,t]=(0,p.useState)(!0);return(0,m.jsxs)(`div`,{style:{padding:40},children:[(0,m.jsx)(`button`,{type:`button`,onClick:()=>t(!0),children:`Open dialog`}),(0,m.jsx)(s,{open:e,onClose:()=>t(!1),title:`Settings`,children:(0,m.jsxs)(d,{position:`top`,children:[(0,m.jsx)(l,{children:`More`}),(0,m.jsx)(u,{children:(0,m.jsx)(a,{sx:{margin:0,fontSize:`11px`},children:`Escape closes this popover first, then the dialog.`})})]})})]})},S={parameters:{docs:{description:{story:`A popover opened from a Modal is drawn above it. The first Escape closes the popover and the second one closes the dialog.`}}},render:()=>(0,m.jsx)(x,{})},C=[`Default`,`Positions`,`DefaultOpen`,`Controlled`,`InsideModal`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			description: {
				story: 'Pass \`isOpen\` and \`onOpenChange\` to control the popover.',
			},
		},
	},
	render: () => <ControlledPopover />,
}`,...b.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	parameters: {
		docs: {
			description: {
				story:
					'A popover opened from a Modal is drawn above it. The first Escape closes the popover and the second one closes the dialog.',
			},
		},
	},
	render: () => <PopoverInModal />,
}`,...S.parameters?.docs?.source}}}})))()}export{w as n,f as t};