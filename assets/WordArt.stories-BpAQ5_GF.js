import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,t as r}from"./WordArt-n2SUIqjJ.js";var i,a,o,s,c,l,u,d;function f(){return(f=e((()=>{n(),i=t(),a={title:`Retro extras/WordArt`,id:`components-wordart`,component:r,parameters:{docs:{description:{component:`Decorative text in the style of 90s desktop publishing WordArt. Combine a color variant with an art style to get bevels, shadows, rainbows or arches.`}}},argTypes:{variant:{control:`select`,options:[`primary`,`secondary`,`success`,`warning`,`retro`,`terminal`],description:`Color palette used by the text and its effects.`},artStyle:{control:`select`,options:[`classic`,`beveled`,`shadowed`,`outlined`,`retro3d`,`pixelated`,`rainbow`,`wavy`,`curved`,`arch`,`extruded`,`perspective`,`inflate`],description:`Decorative effect applied to the text.`},size:{control:`inline-radio`,options:[`small`,`medium`,`large`,`xlarge`]},rotation:{control:{type:`range`,min:-45,max:45,step:5},description:`Rotate the whole word in degrees.`}}},o={args:{children:`RETRO COMPUTING`,variant:`primary`,artStyle:`beveled`,size:`large`,rotation:0}},s={render:()=>(0,i.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2, 1fr)`,gap:24,alignItems:`center`,justifyItems:`center`},children:[(0,i.jsx)(r,{artStyle:`classic`,children:`CLASSIC`}),(0,i.jsx)(r,{artStyle:`beveled`,children:`BEVELED`}),(0,i.jsx)(r,{artStyle:`shadowed`,children:`SHADOWED`}),(0,i.jsx)(r,{artStyle:`outlined`,children:`OUTLINED`}),(0,i.jsx)(r,{artStyle:`rainbow`,children:`RAINBOW`}),(0,i.jsx)(r,{artStyle:`wavy`,variant:`retro`,children:`WAVY`}),(0,i.jsx)(r,{artStyle:`arch`,children:`ARCH`}),(0,i.jsx)(r,{artStyle:`extruded`,children:`EXTRUDED`}),(0,i.jsx)(r,{artStyle:`perspective`,children:`PERSPECTIVE`}),(0,i.jsx)(r,{artStyle:`inflate`,variant:`warning`,children:`INFLATE`}),(0,i.jsx)(r,{artStyle:`pixelated`,variant:`terminal`,children:`PIXELATED`}),(0,i.jsx)(r,{artStyle:`retro3d`,variant:`retro`,children:`RETRO 3D`})]})},c={render:()=>(0,i.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:16,alignItems:`center`},children:[(0,i.jsx)(r,{variant:`primary`,children:`PRIMARY`}),(0,i.jsx)(r,{variant:`secondary`,children:`SECONDARY`}),(0,i.jsx)(r,{variant:`success`,children:`SUCCESS`}),(0,i.jsx)(r,{variant:`warning`,children:`WARNING`}),(0,i.jsx)(r,{variant:`retro`,children:`RETRO`}),(0,i.jsx)(r,{variant:`terminal`,children:`TERMINAL`})]})},l={render:()=>(0,i.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:16,alignItems:`center`},children:[(0,i.jsx)(r,{size:`small`,children:`SMALL`}),(0,i.jsx)(r,{size:`medium`,children:`MEDIUM`}),(0,i.jsx)(r,{size:`large`,children:`LARGE`}),(0,i.jsx)(r,{size:`xlarge`,children:`XLARGE`})]})},u={args:{children:`TILTED`,artStyle:`shadowed`,rotation:-8}},d=[`Default`,`ArtStyles`,`Variants`,`Sizes`,`Rotated`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
	args: {
		children: 'RETRO COMPUTING',
		variant: 'primary',
		artStyle: 'beveled',
		size: 'large',
		rotation: 0,
	},
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div
			style={{
				display: 'grid',
				gridTemplateColumns: 'repeat(2, 1fr)',
				gap: 24,
				alignItems: 'center',
				justifyItems: 'center',
			}}
		>
			<WordArt artStyle="classic">CLASSIC</WordArt>
			<WordArt artStyle="beveled">BEVELED</WordArt>
			<WordArt artStyle="shadowed">SHADOWED</WordArt>
			<WordArt artStyle="outlined">OUTLINED</WordArt>
			<WordArt artStyle="rainbow">RAINBOW</WordArt>
			<WordArt artStyle="wavy" variant="retro">
				WAVY
			</WordArt>
			<WordArt artStyle="arch">ARCH</WordArt>
			<WordArt artStyle="extruded">EXTRUDED</WordArt>
			<WordArt artStyle="perspective">PERSPECTIVE</WordArt>
			<WordArt artStyle="inflate" variant="warning">
				INFLATE
			</WordArt>
			<WordArt artStyle="pixelated" variant="terminal">
				PIXELATED
			</WordArt>
			<WordArt artStyle="retro3d" variant="retro">
				RETRO 3D
			</WordArt>
		</div>
	),
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div
			style={{
				display: 'flex',
				flexDirection: 'column',
				gap: 16,
				alignItems: 'center',
			}}
		>
			<WordArt variant="primary">PRIMARY</WordArt>
			<WordArt variant="secondary">SECONDARY</WordArt>
			<WordArt variant="success">SUCCESS</WordArt>
			<WordArt variant="warning">WARNING</WordArt>
			<WordArt variant="retro">RETRO</WordArt>
			<WordArt variant="terminal">TERMINAL</WordArt>
		</div>
	),
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div
			style={{
				display: 'flex',
				flexDirection: 'column',
				gap: 16,
				alignItems: 'center',
			}}
		>
			<WordArt size="small">SMALL</WordArt>
			<WordArt size="medium">MEDIUM</WordArt>
			<WordArt size="large">LARGE</WordArt>
			<WordArt size="xlarge">XLARGE</WordArt>
		</div>
	),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
	args: {
		children: 'TILTED',
		artStyle: 'shadowed',
		rotation: -8,
	},
}`,...u.parameters?.docs?.source}}}})))()}f();export{s as ArtStyles,o as Default,u as Rotated,l as Sizes,c as Variants,d as __namedExportsOrder,a as default};