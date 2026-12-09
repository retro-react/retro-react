import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{D as n,E as r,O as i,k as a,n as o,r as ee,t as s}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as c,t as l}from"./emotion-styled.browser.esm-CmT20dOv.js";import{n as u,r as d}from"./emotion-react.browser.esm-ButOzGB-.js";import{a as f,r as p}from"./fonts-B09Zz13y.js";import{C as m,E as h,T as g,h as _}from"./colors-TRrPGWVN.js";import{n as v,r as y,t as b}from"./states-lnDFILZy.js";import{n as x,s as S}from"./bevels-D-iL6tW6.js";var C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{d(),l(),x(),h(),f(),y(),C=11,w=21,T=(e=!1)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='11' height='21'><defs><pattern id='d' width='2' height='2' patternUnits='userSpaceOnUse'><path d='M0 0h1v1H0zM1 1h1v1H1z' fill='#fff'/></pattern></defs><path d='M0 0v16h2v2h2v2h1v-1H3v-2H1V1h9V0z' fill='#fff'/><path d='M1 1v15h1v1h1v1h1v1h2v-1h1v-1h1v-1h1V1z' fill='${m}'/>`+(e?`<path d='M1 1v15h1v1h1v1h1v1h2v-1h1v-1h1v-1h1V1z' fill='url(#d)'/>`:``)+`<path d='M9 1h1v15H8v2H6v2H5v-1h2v-2h2z' fill='${g}'/><path d='M10 0h1v16H9v2H7v2H5v1h1v-2h2v-2h2z' fill='#000'/></svg>`)}")`,E=e=>`calc(${e/100} * (100% - ${C}px) + 5px)`,D=c.div`
	position: relative;
	width: 100%;
	font-family: ${p};
	padding-bottom: ${e=>e.$hasMarks?`20px`:e.$hasTicks?`6px`:`0`};
`,O=u`
	box-sizing: border-box;
	width: 100%;
	height: 4px;
	background: ${_};
	${S}
`,k=u`
	box-sizing: border-box;
	width: ${C}px;
	height: ${w}px;
	border: 0;
	border-radius: 0;
	box-shadow: none;
	background: ${T()} no-repeat;
`,A=c.input`
	-webkit-appearance: none;
	appearance: none;
	display: block;
	width: 100%;
	height: 24px;
	margin: 0;
	padding: 0;
	${v(1)}
	background: transparent;
	cursor: ${e=>e.disabled?`not-allowed`:`default`};
	position: relative;
	z-index: 1;

	&::-webkit-slider-runnable-track {
		${O}
	}

	&::-moz-range-track {
		${O}
	}

	&::-webkit-slider-thumb {
		-webkit-appearance: none;
		appearance: none;
		${k}
		/* The channel crosses the thumb 8px below its top edge. */
		margin-top: -9px;
	}

	&::-moz-range-thumb {
		${k}
		transform: translateY(0.5px);
	}

	&:disabled::-webkit-slider-thumb {
		background-image: ${T(!0)};
	}

	&:disabled::-moz-range-thumb {
		background-image: ${T(!0)};
	}
`,j=c.div`
	font-family: ${p};
	position: absolute;
	bottom: 100%;
	left: ${e=>e.$leftPosition}%;
	transform: translate(-50%, -4px);
	background: #ffffe1;
	border: 1px solid ${_};
	padding: 2px 3px;
	font-size: 11px;
	line-height: 13px;
	color: ${_};
	pointer-events: none;
	white-space: nowrap;
	z-index: 10;
	text-align: center;

	${e=>e.$leftPosition<10&&`
		left: 10%;
		transform: translate(-10%, -4px);
	`}

	${e=>e.$leftPosition>90&&`
		left: 90%;
		transform: translate(-90%, -4px);
	`}
`,M=c.div`
	position: absolute;
	top: 25px;
	left: 0;
	right: 0;
	height: 4px;
	pointer-events: none;
`,N=c.div`
	position: absolute;
	left: ${e=>E(e.$position)};
	width: 1px;
	height: 4px;
	background: ${_};
`,P=c.div`
	position: absolute;
	top: 31px;
	left: 0;
	right: 0;
	height: 13px;
	pointer-events: none;
	color: ${_};
	${e=>e.$disabled&&b}
`,F=c.div`
	position: absolute;
	left: ${e=>E(e.$position)};
	top: 0;
	transform: translateX(-50%);
	font-family: ${p};
	font-size: 11px;
	line-height: 13px;
	white-space: nowrap;
	text-align: center;
	z-index: 5;
`})))()}var L,R,z;function B(){return(B=e((()=>{L=t(),a(),n(),I(),s(),R=e=>{try{return e.matches(`:focus-visible`)}catch{return!0}},z=(0,L.forwardRef)(({id:e,sx:t,className:n,value:a,defaultValue:s=0,min:c=0,max:l=100,step:u=1,showTooltip:d=!0,showTicks:f=!1,marks:p,onChange:m,disabled:h=!1,onMouseDown:g,onMouseMove:_,onMouseEnter:v,onMouseLeave:y,onFocus:b,onBlur:x,...S},C)=>{let w=a!==void 0,[T,E]=(0,L.useState)(s),[O,k]=(0,L.useState)(!1),[I,z]=(0,L.useState)(!1),[B,V]=(0,L.useState)(!1),[te,H]=(0,L.useState)(0),U=(0,L.useRef)(null),W=e=>{U.current=e,typeof C==`function`?C(e):C&&(C.current=e)},G=a??T,K=e=>l===c?0:(e-c)/(l-c)*100,q=e=>H(Math.max(5,Math.min(95,e))),J=e=>{if(!U.current)return;let t=U.current.getBoundingClientRect();q((e-t.left)/t.width*100)};(0,L.useEffect)(()=>{let e=l===c?0:(G-c)/(l-c)*100;H(Math.max(5,Math.min(95,e)))},[G,c,l]);let Y=e=>{let t=Number(e.target.value);w||E(t),q(K(t)),m?.(t)},X=e=>{g?.(e),!h&&!e.defaultPrevented&&(k(!0),J(e.clientX))},Z=e=>{_?.(e),O&&!e.defaultPrevented&&J(e.clientX)},ne=e=>{v?.(e),!h&&!e.defaultPrevented&&z(!0)},re=e=>{y?.(e),z(!1)},ie=e=>{b?.(e),e.defaultPrevented||V(R(e.target))},ae=e=>{x?.(e),V(!1)};(0,L.useEffect)(()=>{if(O){let e=e=>{if(U.current){let t=U.current.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100;H(Math.max(5,Math.min(95,n)))}},t=()=>{k(!1)};return document.addEventListener(`mousemove`,e),document.addEventListener(`mouseup`,t),()=>{document.removeEventListener(`mousemove`,e),document.removeEventListener(`mouseup`,t)}}},[O]);let Q=Math.floor((l-c)/u)+1,$=f&&Q<=100?Array.from({length:Q},(e,t)=>c+t*u):[],oe=d&&(O||I||B);return ee(D,{className:r(`slider-root`,n,i),$hasTicks:f&&$.length>0,$hasMarks:!!p,children:[oe&&o(j,{$leftPosition:te,children:p?.[G]||G}),f&&$.length>0&&o(M,{children:$.map(e=>o(N,{$position:K(e)},e))}),p&&o(P,{$disabled:h,children:Object.entries(p).map(([e,t])=>o(F,{$position:K(Number(e)),children:t},e))}),o(A,{ref:W,id:e,className:`slider-input`,sx:t,"aria-valuetext":p?.[G],...S,type:`range`,min:c,max:l,step:u,value:G,onChange:Y,onMouseDown:X,onMouseMove:Z,onMouseEnter:ne,onMouseLeave:re,onFocus:ie,onBlur:ae,disabled:h})]})}),z.displayName=`Slider`})))()}export{B as n,z as t};