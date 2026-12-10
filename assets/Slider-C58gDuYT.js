import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t,n,t as ee}from"./iframe-Dh0sGHMO.js";import{D as r,E as i,O as a,k as o,n as s,r as te,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{n as d,r as f}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as p,r as m}from"./fonts-B09Zz13y.js";import"./theme-ui-jsx-runtime.browser.esm-D4qjGOaI.js";import{a as h,d as g,i as _,r as v,u as y}from"./system-DvI7BH9r.js";import{n as b,r as x,t as S}from"./states-CK0wJDVQ.js";import{n as C,s as w}from"./bevels-DJGcmqhU.js";import{c as T,d as E}from"./fieldStyles-DP1-7ibv.js";var D,O,k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{f(),u(),C(),p(),x(),h(),g(),E(),D=11,O=21,k=(e=!1)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='11' height='21'><defs><pattern id='d' width='2' height='2' patternUnits='userSpaceOnUse'><path d='M0 0h1v1H0zM1 1h1v1H1z' fill='#fff'/></pattern></defs><path d='M0 0v16h2v2h2v2h1v-1H3v-2H1V1h9V0z' fill='#fff'/><path d='M1 1v15h1v1h1v1h1v1h2v-1h1v-1h1v-1h1V1z' fill='${_.buttonFace}'/>`+(e?`<path d='M1 1v15h1v1h1v1h1v1h2v-1h1v-1h1v-1h1V1z' fill='url(#d)'/>`:``)+`<path d='M9 1h1v15H8v2H6v2H5v-1h2v-2h2z' fill='${_.buttonShadow}'/><path d='M10 0h1v16H9v2H7v2H5v1h1v-2h2v-2h2z' fill='#000'/></svg>`)}")`,A=e=>`calc(${e/100} * (100% - ${D}px) + 5px)`,j=l.div`
	position: relative;
	width: 100%;
	font-family: ${m};
	padding-bottom: ${e=>e.$hasMarks?`20px`:e.$hasTicks?`6px`:`0`};
`,M=l.label`
	${T}
	${e=>e.$disabled&&S}
`,N=d`
	box-sizing: border-box;
	width: 100%;
	height: 4px;
	background: ${v.buttonDkShadow};
	${w}
`,P=d`
	box-sizing: border-box;
	width: ${D}px;
	height: ${O}px;
	border: 0;
	border-radius: 0;
	box-shadow: none;
	background: ${y(`thumb`,k())} no-repeat;
`,F=l.input`
	-webkit-appearance: none;
	appearance: none;
	display: block;
	width: 100%;
	height: 24px;
	margin: 0;
	padding: 0;
	${b(1)}
	background: transparent;
	cursor: ${e=>e.disabled?`not-allowed`:`default`};
	position: relative;
	z-index: 1;

	&::-webkit-slider-runnable-track {
		${N}
	}

	&::-moz-range-track {
		${N}
	}

	&::-webkit-slider-thumb {
		-webkit-appearance: none;
		appearance: none;
		${P}
		/* The channel crosses the thumb 8px below its top edge. */
		margin-top: -9px;
	}

	&::-moz-range-thumb {
		${P}
		transform: translateY(0.5px);
	}

	&:disabled::-webkit-slider-thumb {
		background-image: ${y(`thumb-disabled`,k(!0))};
	}

	&:disabled::-moz-range-thumb {
		background-image: ${y(`thumb-disabled`,k(!0))};
	}
`,I=l.div`
	font-family: ${m};
	position: absolute;
	bottom: 100%;
	left: ${e=>e.$leftPosition}%;
	transform: translate(-50%, -4px);
	background: ${v.infoBk};
	border: 1px solid ${v.windowFrame};
	padding: 2px 3px;
	font-size: 11px;
	line-height: 13px;
	color: ${v.infoText};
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
`,L=l.div`
	position: absolute;
	top: 25px;
	left: 0;
	right: 0;
	height: 4px;
	pointer-events: none;
`,R=l.div`
	position: absolute;
	left: ${e=>A(e.$position)};
	width: 1px;
	height: 4px;
	background: ${v.buttonText};
`,z=l.div`
	position: absolute;
	top: 31px;
	left: 0;
	right: 0;
	height: 13px;
	pointer-events: none;
	color: ${v.buttonText};
	${e=>e.$disabled&&S}
`,B=l.div`
	position: absolute;
	left: ${e=>A(e.$position)};
	top: 0;
	transform: translateX(-50%);
	font-family: ${m};
	font-size: 11px;
	line-height: 13px;
	white-space: nowrap;
	text-align: center;
	z-index: 5;
`})))()}var H,U,W;function G(){return(G=e((()=>{H=t(),o(),r(),V(),n(),c(),U=e=>{try{return e.matches(`:focus-visible`)}catch{return!0}},W=(0,H.forwardRef)(({id:e,sx:t,className:n,value:r,defaultValue:o=0,min:c=0,max:l=100,step:u=1,showTooltip:d=!0,showTicks:f=!1,marks:p,label:m,onChange:h,disabled:g=!1,onMouseDown:_,onMouseMove:v,onMouseEnter:y,onMouseLeave:b,onFocus:x,onBlur:S,...C},w)=>{let T=(0,H.useId)(),E=e??(m===void 0?void 0:T),D=r!==void 0,[O,k]=(0,H.useState)(o),[A,N]=(0,H.useState)(!1),[P,V]=(0,H.useState)(!1),[W,G]=(0,H.useState)(!1),[ne,K]=(0,H.useState)(0),q=(0,H.useRef)(null),re=e=>{q.current=e,typeof w==`function`?w(e):w&&(w.current=e)},J=r??O,Y=e=>l===c?0:(e-c)/(l-c)*100,X=e=>K(Math.max(5,Math.min(95,e))),Z=e=>{if(!q.current)return;let t=q.current.getBoundingClientRect();X((e-t.left)/t.width*100)};(0,H.useEffect)(()=>{let e=l===c?0:(J-c)/(l-c)*100;K(Math.max(5,Math.min(95,e)))},[J,c,l]);let ie=e=>{let t=Number(e.target.value);D||k(t),X(Y(t)),h?.(t)},ae=e=>{_?.(e),!g&&!e.defaultPrevented&&(N(!0),Z(e.clientX))},oe=e=>{v?.(e),A&&!e.defaultPrevented&&Z(e.clientX)},se=e=>{y?.(e),!g&&!e.defaultPrevented&&V(!0)},ce=e=>{b?.(e),V(!1)},le=e=>{x?.(e),e.defaultPrevented||G(U(e.target))},ue=e=>{S?.(e),G(!1)};(0,H.useEffect)(()=>{if(A){let e=e=>{if(q.current){let t=q.current.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100;K(Math.max(5,Math.min(95,n)))}},t=()=>{N(!1)};return document.addEventListener(`mousemove`,e),document.addEventListener(`mouseup`,t),()=>{document.removeEventListener(`mousemove`,e),document.removeEventListener(`mouseup`,t)}}},[A]);let Q=Math.floor((l-c)/u)+1,$=f&&Q<=100?Array.from({length:Q},(e,t)=>c+t*u):[],de=te(ee.Fragment,{children:[d&&(A||P||W)&&s(I,{$leftPosition:ne,children:p?.[J]||J}),f&&$.length>0&&s(L,{children:$.map(e=>s(R,{$position:Y(e)},e))}),p&&s(z,{$disabled:g,children:Object.entries(p).map(([e,t])=>s(B,{$position:Y(Number(e)),children:t},e))}),s(F,{ref:re,id:E,className:`slider-input`,sx:t,"aria-valuetext":p?.[J],...C,type:`range`,min:c,max:l,step:u,value:J,onChange:ie,onMouseDown:ae,onMouseMove:oe,onMouseEnter:se,onMouseLeave:ce,onFocus:le,onBlur:ue,disabled:g})]}),fe=f&&$.length>0;return m===void 0?s(j,{className:i(`slider-root`,n,a),$hasTicks:fe,$hasMarks:!!p,children:de}):te(j,{className:i(`slider-root`,n,a),children:[s(M,{htmlFor:E,className:`slider-label`,$disabled:g,children:m}),s(j,{$hasTicks:fe,$hasMarks:!!p,children:de})]})}),W.displayName=`Slider`})))()}export{G as n,W as t};