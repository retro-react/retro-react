import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./Carousel-CL6T1wUE.js";var a,o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{a=t(),r(),o=n(),s={title:`Components/Carousel`,component:i,argTypes:{interval:{control:{type:`number`,min:1e3,step:500},description:`Milliseconds between automatic slide transitions.`},hideArrows:{control:`boolean`,description:`Hides the previous/next navigation buttons.`},activeIndex:{control:{type:`number`,min:0},description:`Controlled active slide index.`},onChange:{action:`changed`,description:`Called with the new active index when the slide changes.`}}},c=e=>({display:`flex`,alignItems:`center`,justifyContent:`center`,width:`100%`,height:`100%`,backgroundColor:e,color:`#FFFFFF`,fontFamily:`MS Sans Serif, sans-serif`,fontSize:16}),l={args:{interval:4e3,hideArrows:!1},render:e=>(0,o.jsx)(`div`,{style:{maxWidth:600,height:300},children:(0,o.jsxs)(i,{...e,children:[(0,o.jsx)(`div`,{style:c(`#000080`),children:`Slide One`}),(0,o.jsx)(`div`,{style:c(`#008080`),children:`Slide Two`}),(0,o.jsx)(`div`,{style:c(`#800080`),children:`Slide Three`})]})})},u={args:{interval:4e3},render:e=>(0,o.jsx)(`div`,{style:{maxWidth:600,height:300},children:(0,o.jsxs)(i,{...e,children:[(0,o.jsx)(`img`,{alt:`Slide 1`,src:`https://picsum.photos/600/300?random=1`,style:{width:`100%`,height:`100%`,objectFit:`cover`}}),(0,o.jsx)(`img`,{alt:`Slide 2`,src:`https://picsum.photos/600/300?random=2`,style:{width:`100%`,height:`100%`,objectFit:`cover`}}),(0,o.jsx)(`img`,{alt:`Slide 3`,src:`https://picsum.photos/600/300?random=3`,style:{width:`100%`,height:`100%`,objectFit:`cover`}})]})})},d={args:{interval:3e3,hideArrows:!0},render:e=>(0,o.jsx)(`div`,{style:{maxWidth:600,height:300},children:(0,o.jsxs)(i,{...e,children:[(0,o.jsx)(`div`,{style:c(`#000080`),children:`Use dots to navigate`}),(0,o.jsx)(`div`,{style:c(`#008080`),children:`Arrows are hidden`}),(0,o.jsx)(`div`,{style:c(`#800080`),children:`Auto-advances on interval`})]})})},f={render:()=>{let[e,t]=(0,a.useState)(0);return(0,o.jsxs)(`div`,{style:{maxWidth:600},children:[(0,o.jsxs)(`p`,{children:[`Active slide: `,e+1]}),(0,o.jsx)(`div`,{style:{height:300},children:(0,o.jsxs)(i,{activeIndex:e,onChange:t,children:[(0,o.jsx)(`div`,{style:c(`#000080`),children:`Slide One`}),(0,o.jsx)(`div`,{style:c(`#008080`),children:`Slide Two`}),(0,o.jsx)(`div`,{style:c(`#800080`),children:`Slide Three`})]})})]})}},p=[`Default`,`Images`,`NoArrows`,`Controlled`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
	args: { interval: 4000, hideArrows: false },
	render: (args) => (
		<div style={{ maxWidth: 600, height: 300 }}>
			<Carousel {...args}>
				<div style={slideStyle('#000080')}>Slide One</div>
				<div style={slideStyle('#008080')}>Slide Two</div>
				<div style={slideStyle('#800080')}>Slide Three</div>
			</Carousel>
		</div>
	),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
	args: { interval: 4000 },
	render: (args) => (
		<div style={{ maxWidth: 600, height: 300 }}>
			<Carousel {...args}>
				<img
					alt="Slide 1"
					src="https://picsum.photos/600/300?random=1"
					style={{ width: '100%', height: '100%', objectFit: 'cover' }}
				/>
				<img
					alt="Slide 2"
					src="https://picsum.photos/600/300?random=2"
					style={{ width: '100%', height: '100%', objectFit: 'cover' }}
				/>
				<img
					alt="Slide 3"
					src="https://picsum.photos/600/300?random=3"
					style={{ width: '100%', height: '100%', objectFit: 'cover' }}
				/>
			</Carousel>
		</div>
	),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
	args: { interval: 3000, hideArrows: true },
	render: (args) => (
		<div style={{ maxWidth: 600, height: 300 }}>
			<Carousel {...args}>
				<div style={slideStyle('#000080')}>Use dots to navigate</div>
				<div style={slideStyle('#008080')}>Arrows are hidden</div>
				<div style={slideStyle('#800080')}>Auto-advances on interval</div>
			</Carousel>
		</div>
	),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [index, setIndex] = useState(0);
		return (
			<div style={{ maxWidth: 600 }}>
				<p>Active slide: {index + 1}</p>
				<div style={{ height: 300 }}>
					<Carousel activeIndex={index} onChange={setIndex}>
						<div style={slideStyle('#000080')}>Slide One</div>
						<div style={slideStyle('#008080')}>Slide Two</div>
						<div style={slideStyle('#800080')}>Slide Three</div>
					</Carousel>
				</div>
			</div>
		);
	},
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as Controlled,l as Default,u as Images,d as NoArrows,p as __namedExportsOrder,s as default};