import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{a as d,n as f,r as p}from"./fonts-B09Zz13y.js";import{n as m,t as h}from"./spacing-hzt4QAYJ.js";import{a as g,r as _}from"./system-DvI7BH9r.js";import{i as v,n as y,s as b}from"./bevels-DJGcmqhU.js";import{n as x,r as S}from"./scrollbars-BkVmwXX8.js";var C,w,T,E,D,O;function k(){return(k=e((()=>{u(),y(),d(),S(),m(),g(),C=l.div`
	box-sizing: border-box;

	background-color: ${_.buttonFace};
	${v};

	padding: ${h.MD};
	font-family: ${p};
	font-size: ${f.NORMAL};
	color: ${_.buttonText};
	overflow: auto;
	${x}
	display: flex;
	flex-direction: column;
`,w=l.div`
	margin-bottom: ${h.MD};
	flex: 1;
	overflow: auto;
	font-size: ${f.NORMAL};
	line-height: 1.4;

	${x}
`,T=l.div`
	margin-top: ${h.MD};
	padding-top: ${h.SM};
	display: flex;
	justify-content: center;
	align-items: center;
	font-size: ${f.NORMAL};
	color: ${_.buttonText};
`,E=l.h2`
	font-size: ${f.NORMAL};
	font-weight: bold;
	margin: 0 0 ${h.MD} 0;
	font-family: ${p};
	color: ${_.buttonText};
`,D=l.img`
	display: block;
	width: 100%;
	${b};
	image-rendering: -moz-crisp-edges;
	image-rendering: -webkit-crisp-edges;
	image-rendering: pixelated;
	image-rendering: crisp-edges;
`,O=l.div`
	display: flex;
	justify-content: center;
	margin-bottom: ${h.MD};

	& > * {
		max-width: 100%;
		max-height: 100%;
	}
`})))()}var A,j;function M(){return(M=e((()=>{A=t(),a(),n(),k(),c(),j=(0,A.forwardRef)(({id:e,sx:t,className:n,children:a,header:c,image:l,footer:u,alt:d=``,...f},p)=>{let[m,h]=(0,A.useState)(!1);return(0,A.useEffect)(()=>{h(!1)},[l]),s(C,{ref:p,id:e,role:`group`,"aria-labelledby":e&&c?`${e}-title`:void 0,"aria-describedby":e?`${e}-content`:void 0,className:r(`card-root`,n,i),sx:t,...f,children:[c&&o(E,{id:e?`${e}-title`:void 0,className:`card-header`,children:c}),l&&!m&&o(O,{className:`card-image-wrapper`,children:o(D,{className:`card-image`,src:l,alt:d,onError:()=>h(!0)})}),o(w,{id:e?`${e}-content`:void 0,className:`card-content`,children:a}),u&&o(T,{className:`card-footer`,children:u})]})}),j.displayName=`Card`})))()}export{M as n,j as t};