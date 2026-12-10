import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{D as r,E as i,O as a,k as o,n as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";var l,u;function d(){return(d=e((()=>{l=t(),o(),r(),c(),u=(0,l.forwardRef)(({id:e,className:t,src:n,alt:r,blockSize:o=20,width:c=600,height:u=600,style:d,...f},p)=>{let m=(0,l.useRef)(null);return(0,l.useImperativeHandle)(p,()=>m.current||document.createElement(`canvas`)),(0,l.useEffect)(()=>{let e=m.current;if(!e)return;let t=e.getContext(`2d`);if(!t)return;t.imageSmoothingEnabled=!1;let r=!1,i=Math.max(1,o),a=new Image;return a.crossOrigin=`Anonymous`,a.src=n,a.onload=()=>{if(r)return;let n=i*.01,o=e.width*n,s=e.height*n;t.clearRect(0,0,e.width,e.height),t.drawImage(a,0,0,o,s),t.drawImage(e,0,0,o,s,0,0,e.width,e.height)},a.onerror=()=>{r||t.clearRect(0,0,e.width,e.height)},()=>{r=!0,a.onload=null,a.onerror=null}},[n,o,c,u]),s(`canvas`,{ref:m,id:e,className:i(`pixelated-image-root`,t,a),width:c,height:u,style:d,role:r?`img`:void 0,"aria-label":r||void 0,"aria-hidden":r===``||void 0,...f})}),u.displayName=`PixelatedImage`})))()}var f,p,m,h,g;function _(){return(_=e((()=>{d(),f=n(),p={title:`Retro extras/PixelatedImage`,id:`components-pixelatedimage`,component:u,parameters:{docs:{description:{component:"Renders an image with a pixelation effect onto a canvas. Lower `blockSize` values produce a chunkier, more pixelated result."}}},argTypes:{src:{description:`Image source URL.`},blockSize:{control:{type:`range`,min:1,max:100,step:1},description:`Resolution percentage (1-100). Lower = more pixelated. Recommended 1-50.`},width:{description:`Canvas width in pixels.`},height:{description:`Canvas height in pixels.`}}},m={args:{src:`https://picsum.photos/id/91/600/600`,blockSize:5,width:400,height:400}},h={render:()=>(0,f.jsx)(`div`,{style:{display:`flex`,gap:`1rem`,flexWrap:`wrap`},children:[3,10,25,50].map(e=>(0,f.jsxs)(`div`,{style:{textAlign:`center`},children:[(0,f.jsx)(u,{src:`https://picsum.photos/id/91/600/600`,blockSize:e,width:200,height:200}),(0,f.jsxs)(`div`,{style:{fontFamily:`MS Sans Serif`,fontSize:11},children:[`blockSize=`,e]})]},e))})},g=[`Default`,`Comparison`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
	args: {
		src: 'https://picsum.photos/id/91/600/600',
		blockSize: 5,
		width: 400,
		height: 400,
	},
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
			{[3, 10, 25, 50].map((blockSize) => (
				<div key={blockSize} style={{ textAlign: 'center' }}>
					<PixelatedImage
						src="https://picsum.photos/id/91/600/600"
						blockSize={blockSize}
						width={200}
						height={200}
					/>
					<div style={{ fontFamily: 'MS Sans Serif', fontSize: 11 }}>
						blockSize={blockSize}
					</div>
				</div>
			))}
		</div>
	),
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as Comparison,m as Default,g as __namedExportsOrder,p as default};