import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Dh0sGHMO.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,t as a}from"./Carousel-BsWtS7Xf.js";var o=t({Controlled:()=>m,Default:()=>d,Images:()=>f,NoArrows:()=>p,__namedExportsOrder:()=>h,default:()=>l}),s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{s=n(),i(),c=r(),l={title:`More components/Carousel`,id:`components-carousel`,component:a,argTypes:{interval:{control:{type:`number`,min:1e3,step:500},description:`Milliseconds between automatic slide transitions.`},hideArrows:{control:`boolean`,description:`Hides the previous/next navigation buttons.`},activeIndex:{control:{type:`number`,min:0},description:`Controlled active slide index.`},onChange:{action:`changed`,description:`Called with the new active index when the slide changes.`}}},u=e=>({display:`flex`,alignItems:`center`,justifyContent:`center`,width:`100%`,height:`100%`,backgroundColor:e,color:`#FFFFFF`,fontFamily:`MS Sans Serif, sans-serif`,fontSize:16}),d={args:{interval:4e3,hideArrows:!1},render:e=>(0,c.jsx)(`div`,{style:{maxWidth:600,height:300},children:(0,c.jsxs)(a,{...e,children:[(0,c.jsx)(`div`,{style:u(`#000080`),children:`Slide One`}),(0,c.jsx)(`div`,{style:u(`#008080`),children:`Slide Two`}),(0,c.jsx)(`div`,{style:u(`#800080`),children:`Slide Three`})]})})},f={args:{interval:4e3},render:e=>(0,c.jsx)(`div`,{style:{maxWidth:600,height:300},children:(0,c.jsxs)(a,{...e,children:[(0,c.jsx)(`img`,{alt:`Slide 1`,src:`https://picsum.photos/600/300?random=1`,style:{width:`100%`,height:`100%`,objectFit:`cover`}}),(0,c.jsx)(`img`,{alt:`Slide 2`,src:`https://picsum.photos/600/300?random=2`,style:{width:`100%`,height:`100%`,objectFit:`cover`}}),(0,c.jsx)(`img`,{alt:`Slide 3`,src:`https://picsum.photos/600/300?random=3`,style:{width:`100%`,height:`100%`,objectFit:`cover`}})]})})},p={args:{interval:3e3,hideArrows:!0},render:e=>(0,c.jsx)(`div`,{style:{maxWidth:600,height:300},children:(0,c.jsxs)(a,{...e,children:[(0,c.jsx)(`div`,{style:u(`#000080`),children:`Use dots to navigate`}),(0,c.jsx)(`div`,{style:u(`#008080`),children:`Arrows are hidden`}),(0,c.jsx)(`div`,{style:u(`#800080`),children:`Auto-advances on interval`})]})})},m={render:()=>{let[e,t]=(0,s.useState)(0);return(0,c.jsxs)(`div`,{style:{maxWidth:600},children:[(0,c.jsxs)(`p`,{children:[`Active slide: `,e+1]}),(0,c.jsx)(`div`,{style:{height:300},children:(0,c.jsxs)(a,{activeIndex:e,onChange:t,children:[(0,c.jsx)(`div`,{style:u(`#000080`),children:`Slide One`}),(0,c.jsx)(`div`,{style:u(`#008080`),children:`Slide Two`}),(0,c.jsx)(`div`,{style:u(`#800080`),children:`Slide Three`})]})})]})}},h=[`Default`,`Images`,`NoArrows`,`Controlled`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}}})))()}export{g as n,o as t};