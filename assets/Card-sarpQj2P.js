import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as l,t as u}from"./emotion-styled.browser.esm-CmT20dOv.js";import{a as d,n as f,r as p}from"./fonts-B09Zz13y.js";import{n as m,t as h}from"./spacing-hzt4QAYJ.js";import{C as g,E as _,t as v}from"./colors-TRrPGWVN.js";import{i as y,n as b,s as x}from"./bevels-D-iL6tW6.js";import{n as S,r as C}from"./scrollbars-C9vmfB-j.js";var w,T,E,D,O,k;function A(){return(A=e((()=>{u(),b(),_(),d(),C(),m(),w=l.div`
	box-sizing: border-box;

	background-color: ${g};
	${y};

	padding: ${h.MD};
	font-family: ${p};
	font-size: ${f.NORMAL};
	color: ${v};
	overflow: auto;
	${S}
	display: flex;
	flex-direction: column;
`,T=l.div`
	margin-bottom: ${h.MD};
	flex: 1;
	overflow: auto;
	font-size: ${f.NORMAL};
	line-height: 1.4;

	${S}
`,E=l.div`
	margin-top: ${h.MD};
	padding-top: ${h.SM};
	display: flex;
	justify-content: center;
	align-items: center;
	font-size: ${f.NORMAL};
	color: ${v};
`,D=l.h2`
	font-size: ${f.NORMAL};
	font-weight: bold;
	margin: 0 0 ${h.MD} 0;
	font-family: ${p};
	color: ${v};
`,O=l.img`
	display: block;
	width: 100%;
	${x};
	image-rendering: -moz-crisp-edges;
	image-rendering: -webkit-crisp-edges;
	image-rendering: pixelated;
	image-rendering: crisp-edges;
`,k=l.div`
	display: flex;
	justify-content: center;
	margin-bottom: ${h.MD};

	& > * {
		max-width: 100%;
		max-height: 100%;
	}
`})))()}var j,M;function N(){return(N=e((()=>{j=t(),a(),n(),A(),c(),M=(0,j.forwardRef)(({id:e,sx:t,className:n,children:a,header:c,image:l,footer:u,alt:d=``,...f},p)=>{let[m,h]=(0,j.useState)(!1);return(0,j.useEffect)(()=>{h(!1)},[l]),s(w,{ref:p,id:e,role:`group`,"aria-labelledby":e&&c?`${e}-title`:void 0,"aria-describedby":e?`${e}-content`:void 0,className:r(`card-root`,n,i),sx:t,...f,children:[c&&o(D,{id:e?`${e}-title`:void 0,className:`card-header`,children:c}),l&&!m&&o(k,{className:`card-image-wrapper`,children:o(O,{className:`card-image`,src:l,alt:d,onError:()=>h(!0)})}),o(T,{id:e?`${e}-content`:void 0,className:`card-content`,children:a}),u&&o(E,{className:`card-footer`,children:u})]})}),M.displayName=`Card`})))()}export{N as n,M as t};