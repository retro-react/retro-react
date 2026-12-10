import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./Tooltip-DbkyE4ny.js";import{i as a,n as o,r as s,t as c}from"./Toolbar-o4tx2v0M.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{l=t(),r(),a(),u=n(),d={title:`App chrome/Toolbar`,id:`components-toolbar`,component:c,argTypes:{size:{control:{type:`select`},options:[`small`,`medium`,`large`]}},decorators:[e=>(0,u.jsx)(`div`,{style:{padding:16,background:`#c0c0c0`},children:(0,u.jsx)(e,{})})]},f=({d:e,size:t=16})=>(0,u.jsx)(`svg`,{width:t,height:t,viewBox:`0 0 16 16`,shapeRendering:`crispEdges`,"aria-hidden":`true`,children:(0,u.jsx)(`path`,{fill:`currentColor`,fillRule:`evenodd`,d:e})}),p=`M3 1h8l2 2v12H3zM4 2v12h8V4h-2V2z`,m=`M1 3h5v1h8v2h1l-2 8H1zM2 5v7l1-6h10V5z`,h=`M2 2h12v12H2zM4 3v4h8V3zM5 9v4h6V9zM9 10h1v2H9z`,g=`M4 1h1v6H4zM11 1h1v6h-1zM5 7h1v1H5zM10 7h1v1h-1zM6 8h4v1H6zM3 9h3v1H3zM10 9h3v1h-3zM2 10h1v3H2zM6 10h1v3H6zM9 10h1v3H9zM13 10h1v3h-1zM3 13h3v1H3zM10 13h3v1h-3z`,_=`M2 1h8v3h4v11H6v-3H2zM3 2v9h3V4h3V2zM7 5v9h6V5z`,v=`M6 1h4v1h3v13H3V2h3zM7 2v2h2V2zM5 6v8h6V6z`,y=`M4 2h6v1h1v4h-1v1h1v1h1v4h-1v1H4zM7 4v3h2V4zM7 9v3h2V9z`,b=`M7 2h6v2h-2l-2 8h2v2H4v-2h2l2-8H7z`,x=`M4 2h3v8h2V2h3v9h-1v1H5v-1H4zM3 13h10v1H3z`,S={args:{"aria-label":`Standard`},render:e=>(0,u.jsxs)(c,{...e,children:[(0,u.jsx)(o,{"aria-label":`New`,children:(0,u.jsx)(f,{d:p})}),(0,u.jsx)(o,{"aria-label":`Open`,children:(0,u.jsx)(f,{d:m})}),(0,u.jsx)(o,{"aria-label":`Save`,children:(0,u.jsx)(f,{d:h})}),(0,u.jsx)(s,{}),(0,u.jsx)(o,{"aria-label":`Cut`,children:(0,u.jsx)(f,{d:g})}),(0,u.jsx)(o,{"aria-label":`Copy`,children:(0,u.jsx)(f,{d:_})}),(0,u.jsx)(o,{"aria-label":`Paste`,disabled:!0,children:(0,u.jsx)(f,{d:v})})]})},C={render:()=>{let[e,t]=(0,l.useState)({Bold:!0});return(0,u.jsx)(c,{"aria-label":`Formatting`,children:[{name:`Bold`,d:y},{name:`Italic`,d:b},{name:`Underline`,d:x}].map(({name:n,d:r})=>(0,u.jsx)(o,{"aria-label":n,active:!!e[n],onClick:()=>t(e=>({...e,[n]:!e[n]})),children:(0,u.jsx)(f,{d:r})},n))})}},w={render:()=>(0,u.jsxs)(c,{"aria-label":`File`,children:[(0,u.jsxs)(o,{children:[(0,u.jsx)(f,{d:p}),`New`]}),(0,u.jsxs)(o,{children:[(0,u.jsx)(f,{d:m}),`Open`]}),(0,u.jsxs)(o,{disabled:!0,children:[(0,u.jsx)(f,{d:h}),`Save`]})]})},T={render:()=>(0,u.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[`small`,`medium`,`large`].map(e=>(0,u.jsx)(c,{size:e,"aria-label":`${e} toolbar`,children:[p,m,h].map((t,n)=>(0,u.jsx)(o,{"aria-label":[`New`,`Open`,`Save`][n],active:n===2,children:(0,u.jsx)(f,{d:t,size:e===`large`?32:16})},t))},e))})},E={render:()=>(0,u.jsx)(`div`,{style:{paddingTop:32},children:(0,u.jsxs)(c,{"aria-label":`Clipboard`,children:[(0,u.jsx)(i,{label:`Cut`,delay:200,children:(0,u.jsx)(o,{"aria-label":`Cut`,children:(0,u.jsx)(f,{d:g})})}),(0,u.jsx)(i,{label:`Copy`,delay:200,children:(0,u.jsx)(o,{"aria-label":`Copy`,children:(0,u.jsx)(f,{d:_})})}),(0,u.jsx)(i,{label:`Paste`,delay:200,children:(0,u.jsx)(o,{"aria-label":`Paste`,children:(0,u.jsx)(f,{d:v})})})]})})},D=[`Default`,`ToggleButtons`,`WithTextLabels`,`Sizes`,`WithTooltips`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	args: { 'aria-label': 'Standard' },
	render: (args) => (
		<Toolbar {...args}>
			<ToolbarButton aria-label="New">
				<Glyph d={NEW} />
			</ToolbarButton>
			<ToolbarButton aria-label="Open">
				<Glyph d={OPEN} />
			</ToolbarButton>
			<ToolbarButton aria-label="Save">
				<Glyph d={SAVE} />
			</ToolbarButton>
			<ToolbarSeparator />
			<ToolbarButton aria-label="Cut">
				<Glyph d={CUT} />
			</ToolbarButton>
			<ToolbarButton aria-label="Copy">
				<Glyph d={COPY} />
			</ToolbarButton>
			<ToolbarButton aria-label="Paste" disabled>
				<Glyph d={PASTE} />
			</ToolbarButton>
		</Toolbar>
	),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [active, setActive] = useState<Record<string, boolean>>({
			Bold: true,
		});
		const formats = [
			{ name: 'Bold', d: BOLD },
			{ name: 'Italic', d: ITALIC },
			{ name: 'Underline', d: UNDERLINE },
		];
		return (
			<Toolbar aria-label="Formatting">
				{formats.map(({ name, d }) => (
					<ToolbarButton
						key={name}
						aria-label={name}
						active={!!active[name]}
						onClick={() =>
							setActive((current) => ({ ...current, [name]: !current[name] }))
						}
					>
						<Glyph d={d} />
					</ToolbarButton>
				))}
			</Toolbar>
		);
	},
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Toolbar aria-label="File">
			<ToolbarButton>
				<Glyph d={NEW} />
				New
			</ToolbarButton>
			<ToolbarButton>
				<Glyph d={OPEN} />
				Open
			</ToolbarButton>
			<ToolbarButton disabled>
				<Glyph d={SAVE} />
				Save
			</ToolbarButton>
		</Toolbar>
	),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
			{(['small', 'medium', 'large'] as const).map((size) => (
				<Toolbar key={size} size={size} aria-label={\`\${size} toolbar\`}>
					{[NEW, OPEN, SAVE].map((d, index) => (
						<ToolbarButton
							key={d}
							aria-label={['New', 'Open', 'Save'][index]}
							active={index === 2}
						>
							<Glyph d={d} size={size === 'large' ? 32 : 16} />
						</ToolbarButton>
					))}
				</Toolbar>
			))}
		</div>
	),
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ paddingTop: 32 }}>
			<Toolbar aria-label="Clipboard">
				<Tooltip label="Cut" delay={200}>
					<ToolbarButton aria-label="Cut">
						<Glyph d={CUT} />
					</ToolbarButton>
				</Tooltip>
				<Tooltip label="Copy" delay={200}>
					<ToolbarButton aria-label="Copy">
						<Glyph d={COPY} />
					</ToolbarButton>
				</Tooltip>
				<Tooltip label="Paste" delay={200}>
					<ToolbarButton aria-label="Paste">
						<Glyph d={PASTE} />
					</ToolbarButton>
				</Tooltip>
			</Toolbar>
		</div>
	),
}`,...E.parameters?.docs?.source},description:{story:`Buttons wrapped in a Tooltip still share the toolbar's single tab stop.`,...E.parameters?.docs?.description}}}})))()}O();export{S as Default,T as Sizes,C as ToggleButtons,w as WithTextLabels,E as WithTooltips,D as __namedExportsOrder,d as default};