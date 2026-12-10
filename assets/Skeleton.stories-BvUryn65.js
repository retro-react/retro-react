import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,t as r}from"./Skeleton-BJ_oi55k.js";var i,a,o,s,c,l;function u(){return(u=e((()=>{n(),i=t(),a={title:`More components/Skeleton`,id:`components-skeleton`,component:r,parameters:{docs:{description:{component:"A loading placeholder with three effects: `dither`, `scanlines` and `processing`."}},backgrounds:{default:`win31`,values:[{name:`win31`,value:`#C0C0C0`}]}},argTypes:{height:{description:`Height as a CSS value or pixel number.`},shape:{control:{type:`radio`},options:[`rectangle`,`circle`],description:"For `circle`, the height is also used as width."},effect:{control:{type:`radio`},options:[`scanlines`,`dither`,`processing`]}}},o={args:{height:`20px`,shape:`rectangle`,effect:`dither`},render:e=>(0,i.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:8,width:480},children:[(0,i.jsx)(r,{...e}),(0,i.jsx)(r,{...e}),(0,i.jsx)(r,{...e})]})},s={render:()=>(0,i.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:24,width:480},children:[`dither`,`scanlines`,`processing`].map(e=>(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`div`,{style:{fontFamily:`MS Sans Serif`,fontSize:11,marginBottom:6},children:e}),(0,i.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:6},children:[(0,i.jsx)(r,{height:`16px`,effect:e}),(0,i.jsx)(r,{height:`20px`,effect:e}),(0,i.jsx)(r,{height:`24px`,effect:e})]})]},e))})},c={render:()=>(0,i.jsxs)(`div`,{style:{display:`flex`,gap:16,alignItems:`center`,width:360},children:[(0,i.jsx)(r,{height:`48px`,shape:`circle`,effect:`dither`}),(0,i.jsxs)(`div`,{style:{flex:1,display:`flex`,flexDirection:`column`,gap:8},children:[(0,i.jsx)(r,{height:`16px`,effect:`dither`}),(0,i.jsx)(r,{height:`12px`,effect:`dither`,sx:{width:`60%`}})]})]})},l=[`Default`,`Effects`,`UserCardPlaceholder`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
	args: {
		height: '20px',
		shape: 'rectangle',
		effect: 'dither',
	},
	render: (args) => (
		<div
			style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 480 }}
		>
			<Skeleton {...args} />
			<Skeleton {...args} />
			<Skeleton {...args} />
		</div>
	),
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div
			style={{ display: 'flex', flexDirection: 'column', gap: 24, width: 480 }}
		>
			{(['dither', 'scanlines', 'processing'] as const).map((effect) => (
				<div key={effect}>
					<div
						style={{
							fontFamily: 'MS Sans Serif',
							fontSize: 11,
							marginBottom: 6,
						}}
					>
						{effect}
					</div>
					<div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
						<Skeleton height="16px" effect={effect} />
						<Skeleton height="20px" effect={effect} />
						<Skeleton height="24px" effect={effect} />
					</div>
				</div>
			))}
		</div>
	),
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', gap: 16, alignItems: 'center', width: 360 }}>
			<Skeleton height="48px" shape="circle" effect="dither" />
			<div
				style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}
			>
				<Skeleton height="16px" effect="dither" />
				<Skeleton height="12px" effect="dither" sx={{ width: '60%' }} />
			</div>
		</div>
	),
}`,...c.parameters?.docs?.source}}}})))()}u();export{o as Default,s as Effects,c as UserCardPlaceholder,l as __namedExportsOrder,a as default};