import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{D as r,E as i,O as a,k as o,n as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{n as d,t as f}from"./Container-C-orMIeh.js";import{n as p,t as m}from"./Text-CrqeenS6.js";var h;function g(){return(g=e((()=>{u(),h=l.div`
	background-color: ${({$color:e})=>e};
	${({$backgroundImage:e})=>e&&`background-image: url(${JSON.stringify(e)});`}
	${({$backgroundRepeat:e})=>e&&`background-repeat: ${e};`}
	${({$backgroundSize:e})=>e&&`background-size: ${e};`}
	${({$backgroundPosition:e})=>e&&`background-position: ${e};`}
	background-attachment: fixed;
	width: 100%;
	min-height: 100%;

	position: relative;
	top: 0;
	left: 0;
`})))()}var _,v;function y(){return(y=e((()=>{_=t(),o(),r(),g(),c(),v=(0,_.forwardRef)(({id:e,className:t,children:n,color:r=`#000000`,backgroundImage:o,backgroundRepeat:c,backgroundSize:l,backgroundPosition:u,sx:d,...f},p)=>s(h,{$color:r,$backgroundImage:o,$backgroundRepeat:c,$backgroundSize:l,$backgroundPosition:u,ref:p,id:e,sx:d,className:i(`background-root`,t,a),...f,children:s(`div`,{style:{position:`relative`},children:n})})),v.displayName=`Background`})))()}var b,x,S,C,w;function T(){return(T=e((()=>{d(),p(),y(),b=n(),x={title:`Retro extras/Background`,id:`components-background`,component:v,argTypes:{color:{control:`color`,description:`Background color, used as a fallback if no image is set.`},backgroundImage:{control:`text`,description:`URL of the background image.`},backgroundRepeat:{control:{type:`select`},options:[`repeat`,`no-repeat`,`repeat-x`,`repeat-y`],description:`CSS background-repeat behavior.`},backgroundSize:{control:{type:`select`},options:[`auto`,`cover`,`contain`],description:`CSS background-size behavior.`},backgroundPosition:{control:{type:`select`},options:[`left top`,`left center`,`left bottom`,`center top`,`center center`,`center bottom`,`right top`,`right center`,`right bottom`],description:`CSS background-position value.`}}},S={args:{color:`#000000`,backgroundImage:`https://eol.jsc.nasa.gov/Collections/EarthArt/img/CloudsSaudiArabia/ISS047-E-57170-57184_preview.jpg`,backgroundRepeat:`no-repeat`,backgroundSize:`cover`,backgroundPosition:`center center`},render:e=>(0,b.jsx)(f,{sx:{width:`100%`,height:400},children:(0,b.jsx)(v,{...e,children:(0,b.jsx)(m,{sx:{color:`white`,p:4},children:`Place any content inside Background. It will render on top of the image or color.`})})})},C={args:{color:`#000080`},render:e=>(0,b.jsx)(f,{sx:{width:`100%`,height:200},children:(0,b.jsx)(v,{...e,children:(0,b.jsx)(m,{sx:{color:`white`,p:4},children:`Solid color background.`})})})},w=[`Default`,`ColorOnly`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	args: {
		color: '#000000',
		backgroundImage:
			'https://eol.jsc.nasa.gov/Collections/EarthArt/img/CloudsSaudiArabia/ISS047-E-57170-57184_preview.jpg',
		backgroundRepeat: 'no-repeat',
		backgroundSize: 'cover',
		backgroundPosition: 'center center',
	},
	render: (args) => (
		<Container sx={{ width: '100%', height: 400 }}>
			<Background {...args}>
				<Text sx={{ color: 'white', p: 4 }}>
					Place any content inside Background. It will render on top of the
					image or color.
				</Text>
			</Background>
		</Container>
	),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	args: {
		color: '#000080',
	},
	render: (args) => (
		<Container sx={{ width: '100%', height: 200 }}>
			<Background {...args}>
				<Text sx={{ color: 'white', p: 4 }}>Solid color background.</Text>
			</Background>
		</Container>
	),
}`,...C.parameters?.docs?.source}}}})))()}T();export{C as ColorOnly,S as Default,w as __namedExportsOrder,x as default};