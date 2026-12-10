import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./Text-CrqeenS6.js";import{s as a,u as o}from"./icons-BCK1bkHo.js";import{n as s,t as c}from"./Button-Cr4Cl1H7.js";import{n as l,t as u}from"./Window-D4UEfEED.js";var d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{d=t(),s(),o(),r(),l(),f=n(),p={title:`Desktop shell/Window`,id:`components-window`,component:u,parameters:{layout:`fullscreen`,docs:{story:{inline:!1,height:`480px`}}},argTypes:{color:{control:{type:`select`},options:[`primary`,`secondary`,`success`,`warn`,`error`]},draggable:{control:`boolean`},resizable:{control:`boolean`},closable:{control:`boolean`}}},m=({children:e})=>(0,f.jsx)(`div`,{style:{position:`relative`,minHeight:`100vh`,background:`#008080`,overflow:`hidden`},children:e}),h={args:{title:`My Computer`,defaultPosition:{x:80,y:60},defaultSize:{width:360,height:220}},render:e=>(0,f.jsx)(m,{children:(0,f.jsx)(u,{...e,children:(0,f.jsx)(i,{children:`A draggable window. Grab the title bar to move it.`})})})},g={args:{title:`Notepad - Untitled`,resizable:!0,defaultPosition:{x:80,y:60},defaultSize:{width:380,height:240}},render:e=>(0,f.jsx)(m,{children:(0,f.jsx)(u,{...e,children:(0,f.jsx)(i,{children:`Drag the bottom-right corner to resize. Drag the title bar to move.`})})})},_={render:()=>{let[e,t]=(0,d.useState)(`a`);return(0,f.jsx)(m,{children:[{id:`a`,title:`My Computer`,pos:{x:60,y:40},color:`primary`},{id:`b`,title:`Calculator`,pos:{x:220,y:110},color:`success`},{id:`c`,title:`System Settings`,pos:{x:380,y:180},color:`secondary`}].map(n=>(0,f.jsx)(u,{title:n.title,defaultPosition:n.pos,defaultSize:{width:280,height:160},color:n.color,active:e===n.id,onActivate:()=>t(n.id),resizable:!0,children:(0,f.jsxs)(i,{children:[`Window `,n.id.toUpperCase(),`. Click another window to deactivate this one.`]})},n.id))})}},v={render:()=>{let[e,t]=(0,d.useState)({x:100,y:80});return(0,f.jsxs)(m,{children:[(0,f.jsxs)(`div`,{style:{position:`absolute`,top:10,left:10,background:`#c0c0c0`,padding:8},children:[(0,f.jsxs)(i,{children:[`x: `,e.x,`, y: `,e.y]}),(0,f.jsx)(c,{size:`small`,onClick:()=>t({x:100,y:80}),children:`Reset`})]}),(0,f.jsx)(u,{title:`Controlled position`,position:e,onPositionChange:t,defaultSize:{width:320,height:180},children:(0,f.jsx)(i,{children:`Position is controlled by parent state.`})})]})}},y={args:{title:`README.txt`,icon:(0,f.jsx)(a,{size:16}),defaultPosition:{x:80,y:60},defaultSize:{width:360,height:220},resizable:!0},render:e=>(0,f.jsx)(m,{children:(0,f.jsx)(u,{...e,children:(0,f.jsx)(i,{children:`Window with a leading icon in the title bar.`})})})},b={render:()=>{let[e,t]=(0,d.useState)(0);return(0,f.jsxs)(m,{children:[(0,f.jsx)(u,{title:`Minimize, Maximize and Close`,defaultPosition:{x:40,y:40},defaultSize:{width:320,height:140},resizable:!0,onMinimize:()=>t(e=>e+1),maximizable:!0,children:(0,f.jsxs)(i,{children:[`Minimize was clicked `,e,` times. Maximize fills the viewport; double click the title bar to toggle it.`]})}),(0,f.jsx)(u,{title:`Minimize only`,defaultPosition:{x:40,y:200},defaultSize:{width:320,height:100},minimizable:!0,defaultActive:!1,children:(0,f.jsx)(i,{children:`Each button shows only when it is asked for.`})}),(0,f.jsx)(u,{title:`Maximize only`,defaultPosition:{x:380,y:200},defaultSize:{width:280,height:100},maximizable:!0,closable:!1,defaultActive:!1,children:(0,f.jsx)(i,{children:`No Close button here.`})})]})}},x={render:()=>(0,f.jsx)(m,{children:(0,f.jsx)(u,{title:`Maximized window`,defaultPosition:{x:80,y:60},defaultSize:{width:360,height:220},resizable:!0,minimizable:!0,maximizable:!0,defaultMaximized:!0,children:(0,f.jsx)(i,{children:`The Restore button puts the window back at its earlier position and size.`})})})},S=[`Default`,`Resizable`,`ManyWindows`,`Controlled`,`WithIcon`,`CaptionButtons`,`Maximized`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [minimized, setMinimized] = useState(0);
		return (
			<Stage>
				<Window
					title="Minimize, Maximize and Close"
					defaultPosition={{ x: 40, y: 40 }}
					defaultSize={{ width: 320, height: 140 }}
					resizable
					onMinimize={() => setMinimized((count) => count + 1)}
					maximizable
				>
					<Text>
						Minimize was clicked {minimized} times. Maximize fills the viewport;
						double click the title bar to toggle it.
					</Text>
				</Window>
				<Window
					title="Minimize only"
					defaultPosition={{ x: 40, y: 200 }}
					defaultSize={{ width: 320, height: 100 }}
					minimizable
					defaultActive={false}
				>
					<Text>Each button shows only when it is asked for.</Text>
				</Window>
				<Window
					title="Maximize only"
					defaultPosition={{ x: 380, y: 200 }}
					defaultSize={{ width: 280, height: 100 }}
					maximizable
					closable={false}
					defaultActive={false}
				>
					<Text>No Close button here.</Text>
				</Window>
			</Stage>
		);
	},
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Stage>
			<Window
				title="Maximized window"
				defaultPosition={{ x: 80, y: 60 }}
				defaultSize={{ width: 360, height: 220 }}
				resizable
				minimizable
				maximizable
				defaultMaximized
			>
				<Text>
					The Restore button puts the window back at its earlier position and
					size.
				</Text>
			</Window>
		</Stage>
	),
}`,...x.parameters?.docs?.source}}}})))()}C();export{b as CaptionButtons,v as Controlled,h as Default,_ as ManyWindows,x as Maximized,g as Resizable,y as WithIcon,S as __namedExportsOrder,p as default};