import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{a as d,n as f,r as p}from"./fonts-B09Zz13y.js";import{a as m,r as h}from"./system-DvI7BH9r.js";import{i as g,r as _}from"./states-CK0wJDVQ.js";import{a as v,i as y,r as b}from"./getColorScheme-BUj_cEWT.js";import{c as x,n as S}from"./bevels-DJGcmqhU.js";import{n as C,t as w}from"./Portal-CXSuBMiQ.js";import{n as T,r as E,t as D}from"./overlayStack-DUK2to5C.js";import{g as O,h as k,m as A,p as j}from"./Window.styled-Do0VXBaJ.js";var M,N,P,F,I,L;function R(){return(R=e((()=>{u(),S(),d(),_(),m(),v(),A(),M=l.div`
	position: fixed;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	z-index: 1001;

	min-width: 300px;
	max-width: 90vw;
	max-height: 90vh;

	box-sizing: border-box;
	display: flex;
	flex-direction: column;
	${x}
	/* Same frame as Window. */
	padding: 2px;
	background: ${h.buttonFace};

	font-family: ${p};
	font-size: ${f.NORMAL};
	color: ${h.buttonText};

	opacity: ${e=>+!!e.$open};
	visibility: ${e=>e.$open?`visible`:`hidden`};
	transition:
		opacity 0.1s linear,
		visibility 0.1s linear;
	${g}

	@media (max-width: 480px) {
		top: 10px;
		left: 10px;
		right: 10px;
		width: calc(100vw - 20px);
		max-width: none;
		transform: none;
	}
`,N=l.div`
	${k}
	color: ${e=>y(e.$color,e.theme)};
	background: ${e=>b(e.$color,e.theme)};
`,P=l.span`
	${O}
`,F=l.div`
	padding: 12px;
	background: ${h.buttonFace};
	color: ${h.buttonText};
	font-family: ${p};
	font-size: ${f.NORMAL};
	line-height: 1.4;

	flex: 1;
	min-height: 0;
	overflow-y: auto;
`,I=l.button`
	${j}
`,L=l.div`
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	/* Windows 95 does not dim what is behind a dialog. The layer only
	   blocks clicks. */
	background-color: transparent;
	z-index: 1000;

	opacity: ${e=>+!!e.$open};
	visibility: ${e=>e.$open?`visible`:`hidden`};
	transition:
		opacity 0.1s linear,
		visibility 0.1s linear;
	${g}
`})))()}var z,B;function V(){return(V=e((()=>{z=t(),a(),n(),T(),C(),R(),c(),B=(0,z.forwardRef)(({id:e,className:t,children:n,open:a=!1,onClose:c,initialFocus:l,color:u=`primary`,backdrop:d=!0,title:f=`Dialog`,sx:p,onKeyDownCapture:m,...h},g)=>{let _=(0,z.useId)(),v=`${e??_}-title`,y=(0,z.useRef)(null),b=(0,z.useRef)(null),x=(0,z.useRef)(l);x.current=l;let[S,C]=(0,z.useState)(null),T=e=>{y.current=e,C(e),typeof g==`function`?g(e):g&&(g.current=e)},{markKeyFromInside:O}=E(a,y,e=>c?.(e),1);return(0,z.useEffect)(()=>{if(!a||!S)return;b.current=document.activeElement;let e=x.current,t=typeof e==`string`?S.querySelector(e):e?.current,n=S.querySelectorAll(D);return(t??n[0]??S).focus(),()=>{b.current?.focus?.()}},[a,S]),a?s(w,{children:[d&&o(L,{$open:a,onClick:e=>c?.(e)}),s(M,{$color:u,$open:a,ref:T,id:e,tabIndex:-1,sx:p,role:`dialog`,"aria-modal":`true`,"aria-labelledby":v,"data-state":a?`open`:`closed`,className:r(`modal-root`,t,i),...h,onKeyDownCapture:e=>{m?.(e),O(e)},children:[s(N,{$color:u,children:[o(P,{id:v,children:f}),o(I,{type:`button`,className:`modal-close-button`,onClick:e=>c?.(e),"aria-label":`Close Modal`})]}),o(F,{className:`modal-content`,children:n})]})]}):null}),B.displayName=`Modal`})))()}export{V as n,B as t};