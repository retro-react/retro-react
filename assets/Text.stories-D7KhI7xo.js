import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,t as r}from"./Text-CrqeenS6.js";var i,a,o,s,c,l,u;function d(){return(d=e((()=>{n(),i=t(),a={title:`Retro extras/Text`,id:`components-text`,component:r,argTypes:{color:{control:`color`},variant:{control:`select`,options:[`h1`,`h2`,`h3`,`h4`,`h5`,`h6`,`body1`,`body2`,`paragraph`,`small`],description:`Typographic variant. Headings render semantic h1-h6 tags, others render p.`},bevel:{control:`boolean`,description:`Apply a beveled emboss effect.`},blink:{control:`boolean`,description:`Animate the text with a blink.`},align:{control:`inline-radio`,options:[`left`,`center`,`right`,`justify`]}}},o={args:{children:`It was the best of times, it was the worst of times, and retro-react was on the screen.`,variant:`paragraph`,color:`#000000`}},s={render:()=>(0,i.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:8},children:[(0,i.jsx)(r,{variant:`h1`,children:`Heading 1`}),(0,i.jsx)(r,{variant:`h2`,children:`Heading 2`}),(0,i.jsx)(r,{variant:`h3`,children:`Heading 3`}),(0,i.jsx)(r,{variant:`h4`,children:`Heading 4`}),(0,i.jsx)(r,{variant:`h5`,children:`Heading 5`}),(0,i.jsx)(r,{variant:`h6`,children:`Heading 6`}),(0,i.jsx)(r,{variant:`paragraph`,children:`Paragraph, used for blocks of running prose.`}),(0,i.jsx)(r,{variant:`body1`,children:`Body 1, primary body copy.`}),(0,i.jsx)(r,{variant:`body2`,children:`Body 2, secondary body copy.`}),(0,i.jsx)(r,{variant:`small`,children:`Small, fine print.`})]})},c={render:()=>(0,i.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:4},children:[(0,i.jsx)(r,{color:`primary`,children:`Primary`}),(0,i.jsx)(r,{color:`secondary`,children:`Secondary`}),(0,i.jsx)(r,{color:`success`,children:`Success`}),(0,i.jsx)(r,{color:`error`,children:`Error`}),(0,i.jsx)(r,{color:`warn`,children:`Warn`}),(0,i.jsx)(r,{color:`rainbow`,variant:`h3`,children:`Somewhere over the rainbow`})]})},l={render:()=>(0,i.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:8},children:[(0,i.jsx)(r,{variant:`h3`,bevel:!0,children:`Beveled heading`}),(0,i.jsx)(r,{blink:!0,color:`error`,children:`Blinking warning text`})]})},u=[`Default`,`Variants`,`Colors`,`Effects`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
	args: {
		children:
			'It was the best of times, it was the worst of times, and retro-react was on the screen.',
		variant: 'paragraph',
		color: '#000000',
	},
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
			<Text variant="h1">Heading 1</Text>
			<Text variant="h2">Heading 2</Text>
			<Text variant="h3">Heading 3</Text>
			<Text variant="h4">Heading 4</Text>
			<Text variant="h5">Heading 5</Text>
			<Text variant="h6">Heading 6</Text>
			<Text variant="paragraph">
				Paragraph, used for blocks of running prose.
			</Text>
			<Text variant="body1">Body 1, primary body copy.</Text>
			<Text variant="body2">Body 2, secondary body copy.</Text>
			<Text variant="small">Small, fine print.</Text>
		</div>
	),
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
			<Text color="primary">Primary</Text>
			<Text color="secondary">Secondary</Text>
			<Text color="success">Success</Text>
			<Text color="error">Error</Text>
			<Text color="warn">Warn</Text>
			<Text color="rainbow" variant="h3">
				Somewhere over the rainbow
			</Text>
		</div>
	),
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
			<Text variant="h3" bevel>
				Beveled heading
			</Text>
			<Text blink color="error">
				Blinking warning text
			</Text>
		</div>
	),
}`,...l.parameters?.docs?.source}}}})))()}d();export{c as Colors,o as Default,l as Effects,s as Variants,u as __namedExportsOrder,a as default};