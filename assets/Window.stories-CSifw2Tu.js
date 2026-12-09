import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./Text-JBIhlq62.js";import{s as a,u as o}from"./icons-BCK1bkHo.js";import{n as s,t as c}from"./Button-bwgY7iBi.js";import{n as l,t as u}from"./Window-BgDkfGi3.js";var d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{d=t(),s(),o(),r(),l(),f=n(),p={title:`Components/Window`,component:u,parameters:{layout:`fullscreen`},argTypes:{color:{control:{type:`select`},options:[`primary`,`secondary`,`success`,`warn`,`error`]},draggable:{control:`boolean`},resizable:{control:`boolean`},closable:{control:`boolean`}}},m=({children:e})=>(0,f.jsx)(`div`,{style:{position:`relative`,minHeight:`100vh`,background:`#008080`,overflow:`hidden`},children:e}),h={args:{title:`My Computer`,defaultPosition:{x:80,y:60},defaultSize:{width:360,height:220}},render:e=>(0,f.jsx)(m,{children:(0,f.jsx)(u,{...e,children:(0,f.jsx)(i,{children:`A draggable window. Grab the title bar to move it.`})})})},g={args:{title:`Notepad - Untitled`,resizable:!0,defaultPosition:{x:80,y:60},defaultSize:{width:380,height:240}},render:e=>(0,f.jsx)(m,{children:(0,f.jsx)(u,{...e,children:(0,f.jsx)(i,{children:`Drag the bottom-right corner to resize. Drag the title bar to move.`})})})},_={render:()=>{let[e,t]=(0,d.useState)(`a`);return(0,f.jsx)(m,{children:[{id:`a`,title:`My Computer`,pos:{x:60,y:40},color:`primary`},{id:`b`,title:`Calculator`,pos:{x:220,y:110},color:`success`},{id:`c`,title:`System Settings`,pos:{x:380,y:180},color:`secondary`}].map(n=>(0,f.jsx)(u,{title:n.title,defaultPosition:n.pos,defaultSize:{width:280,height:160},color:n.color,active:e===n.id,onActivate:()=>t(n.id),resizable:!0,children:(0,f.jsxs)(i,{children:[`Window `,n.id.toUpperCase(),`. Click another window to deactivate this one.`]})},n.id))})}},v={render:()=>{let[e,t]=(0,d.useState)({x:100,y:80});return(0,f.jsxs)(m,{children:[(0,f.jsxs)(`div`,{style:{position:`absolute`,top:10,left:10,background:`#c0c0c0`,padding:8},children:[(0,f.jsxs)(i,{children:[`x: `,e.x,`, y: `,e.y]}),(0,f.jsx)(c,{size:`small`,onClick:()=>t({x:100,y:80}),children:`Reset`})]}),(0,f.jsx)(u,{title:`Controlled position`,position:e,onPositionChange:t,defaultSize:{width:320,height:180},children:(0,f.jsx)(i,{children:`Position is controlled by parent state.`})})]})}},y={args:{title:`README.txt`,icon:(0,f.jsx)(a,{size:16}),defaultPosition:{x:80,y:60},defaultSize:{width:360,height:220},resizable:!0},render:e=>(0,f.jsx)(m,{children:(0,f.jsx)(u,{...e,children:(0,f.jsx)(i,{children:`Window with a leading icon in the title bar.`})})})},b=[`Default`,`Resizable`,`ManyWindows`,`Controlled`,`WithIcon`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
	args: {
		title: 'My Computer',
		defaultPosition: { x: 80, y: 60 },
		defaultSize: { width: 360, height: 220 },
	},
	render: (args) => (
		<Stage>
			<Window {...args}>
				<Text>A draggable window. Grab the title bar to move it.</Text>
			</Window>
		</Stage>
	),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
	args: {
		title: 'Notepad - Untitled',
		resizable: true,
		defaultPosition: { x: 80, y: 60 },
		defaultSize: { width: 380, height: 240 },
	},
	render: (args) => (
		<Stage>
			<Window {...args}>
				<Text>
					Drag the bottom-right corner to resize. Drag the title bar to move.
				</Text>
			</Window>
		</Stage>
	),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [active, setActive] = useState('a');
		const windows = [
			{
				id: 'a',
				title: 'My Computer',
				pos: { x: 60, y: 40 },
				color: 'primary' as const,
			},
			{
				id: 'b',
				title: 'Calculator',
				pos: { x: 220, y: 110 },
				color: 'success' as const,
			},
			{
				id: 'c',
				title: 'System Settings',
				pos: { x: 380, y: 180 },
				color: 'secondary' as const,
			},
		];
		return (
			<Stage>
				{windows.map((w) => (
					<Window
						key={w.id}
						title={w.title}
						defaultPosition={w.pos}
						defaultSize={{ width: 280, height: 160 }}
						color={w.color}
						active={active === w.id}
						onActivate={() => setActive(w.id)}
						resizable
					>
						<Text>
							Window {w.id.toUpperCase()}. Click another window to deactivate
							this one.
						</Text>
					</Window>
				))}
			</Stage>
		);
	},
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [pos, setPos] = useState({ x: 100, y: 80 });
		return (
			<Stage>
				<div
					style={{
						position: 'absolute',
						top: 10,
						left: 10,
						background: '#c0c0c0',
						padding: 8,
					}}
				>
					<Text>
						x: {pos.x}, y: {pos.y}
					</Text>
					<Button size="small" onClick={() => setPos({ x: 100, y: 80 })}>
						Reset
					</Button>
				</div>
				<Window
					title="Controlled position"
					position={pos}
					onPositionChange={setPos}
					defaultSize={{ width: 320, height: 180 }}
				>
					<Text>Position is controlled by parent state.</Text>
				</Window>
			</Stage>
		);
	},
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	args: {
		title: 'README.txt',
		icon: <NotepadIcon size={16} />,
		defaultPosition: { x: 80, y: 60 },
		defaultSize: { width: 360, height: 220 },
		resizable: true,
	},
	render: (args) => (
		<Stage>
			<Window {...args}>
				<Text>Window with a leading icon in the title bar.</Text>
			</Window>
		</Stage>
	),
}`,...y.parameters?.docs?.source}}}})))()}x();export{v as Controlled,h as Default,_ as ManyWindows,g as Resizable,y as WithIcon,b as __namedExportsOrder,p as default};