import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{D as r,E as i,O as a,k as o,n as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./Container-C-orMIeh.js";import{n as d,t as f}from"./Text-CrqeenS6.js";import{n as p,t as m}from"./usePrefersReducedMotion-DraDhQLD.js";var h,g;function _(){return(_=e((()=>{h=t(),o(),r(),m(),c(),g=(0,h.forwardRef)(({id:e,className:t,numStars:n=100,speed:r=1,size:o=2,starColor:c=`white`,style:l,...u},d)=>{let f=(0,h.useRef)(null),m=!!(u[`aria-label`]||u[`aria-labelledby`]||u.role),g=p();return(0,h.useImperativeHandle)(d,()=>f.current),(0,h.useEffect)(()=>{let e=f.current;if(!e)return;let t=e.getContext(`2d`);if(!t)return;let i=[],a=()=>{e.width=e.clientWidth,e.height=e.clientHeight,i=Array.from({length:n},()=>({x:Math.random()*e.width,y:Math.random()*e.height,velocity:(Math.random()+.5)*r}))};a();let s=0,l=()=>{t.fillStyle=`black`,t.fillRect(0,0,e.width,e.height),t.fillStyle=c,i.forEach(e=>{t.fillRect(e.x,e.y,o,o)})},u=()=>{l(),i.forEach(t=>{t.y+=t.velocity,t.y>e.height&&(t.y=0,t.x=Math.random()*e.width)}),s=requestAnimationFrame(u)};g?l():u();let d=typeof ResizeObserver>`u`?null:new ResizeObserver(()=>{a(),g&&l()});return d?.observe(e),()=>{cancelAnimationFrame(s),d?.disconnect()}},[n,r,o,c,g]),s(`canvas`,{ref:f,id:e,"aria-hidden":!m||void 0,className:i(`starfield-root`,t,a),style:{width:`100%`,height:`100%`,...l},...u})}),g.displayName=`StarField`})))()}var v,y,b,x,S;function C(){return(C=e((()=>{l(),d(),_(),v=n(),y={title:`Retro extras/StarField`,id:`experimental-starfield`,component:g,argTypes:{starColor:{control:`color`,description:`Color used to paint each star.`},numStars:{control:{type:`number`,min:10,max:1e3,step:10},description:`Number of stars rendered on the canvas.`},speed:{control:{type:`number`,min:.1,max:10,step:.1},description:`Base falling speed multiplier for the stars.`},size:{control:{type:`number`,min:1,max:10,step:1},description:`Pixel size of each star.`}}},b={args:{starColor:`white`,numStars:100,speed:1,size:2},render:e=>(0,v.jsxs)(u,{sx:{width:`100%`,height:500,position:`relative`},children:[(0,v.jsx)(g,{...e}),(0,v.jsx)(f,{sx:{position:`absolute`,top:`50%`,left:`50%`,transform:`translate(-50%, -50%)`,textAlign:`center`},color:`#ffffe0`,children:`Long ago in a galaxy far, far away....`})]})},x={args:{starColor:`#9be7ff`,numStars:400,speed:6,size:2},render:e=>(0,v.jsx)(u,{sx:{width:`100%`,height:500,position:`relative`},children:(0,v.jsx)(g,{...e})})},S=[`Default`,`Hyperspace`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	args: {
		starColor: 'white',
		numStars: 100,
		speed: 1,
		size: 2,
	},
	render: (args) => (
		<Container sx={{ width: '100%', height: 500, position: 'relative' }}>
			<StarField {...args} />
			<Text
				sx={{
					position: 'absolute',
					top: '50%',
					left: '50%',
					transform: 'translate(-50%, -50%)',
					textAlign: 'center',
				}}
				color="#ffffe0"
			>
				Long ago in a galaxy far, far away....
			</Text>
		</Container>
	),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
	args: {
		starColor: '#9be7ff',
		numStars: 400,
		speed: 6,
		size: 2,
	},
	render: (args) => (
		<Container sx={{ width: '100%', height: 500, position: 'relative' }}>
			<StarField {...args} />
		</Container>
	),
}`,...x.parameters?.docs?.source}}}})))()}C();export{b as Default,x as Hyperspace,S as __namedExportsOrder,y as default};