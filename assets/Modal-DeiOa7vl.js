import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as l,t as u}from"./emotion-styled.browser.esm-CmT20dOv.js";import{a as d,n as f,r as p}from"./fonts-B09Zz13y.js";import{C as m,E as h,h as g}from"./colors-TRrPGWVN.js";import{i as _,r as v}from"./states-lnDFILZy.js";import{c as y,n as b}from"./bevels-D-iL6tW6.js";import{n as x,t as S}from"./Portal-CCtzWvl3.js";import{n as C,r as w}from"./getColorScheme-BhD-yfZJ.js";import{n as T,r as E}from"./overlayStack-wDdS8Nyy.js";import{d as D,f as O,p as k,u as A}from"./Window.styled-DP-xq1Sr.js";var j,M,N,P,F,I;function L(){return(L=e((()=>{u(),b(),h(),d(),v(),w(),D(),j=l.div`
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
	${y}
	/* Same frame as Window. */
	padding: 2px;
	background: ${m};

	font-family: ${p};
	font-size: ${f.NORMAL};
	color: ${g};

	opacity: ${e=>+!!e.$open};
	visibility: ${e=>e.$open?`visible`:`hidden`};
	transition:
		opacity 0.1s linear,
		visibility 0.1s linear;
	${_}

	@media (max-width: 480px) {
		top: 10px;
		left: 10px;
		right: 10px;
		width: calc(100vw - 20px);
		max-width: none;
		transform: none;
	}
`,M=l.div`
	${O}
	background: ${e=>C(e.$color,e.theme)};
`,N=l.span`
	${k}
`,P=l.div`
	padding: 12px;
	background: ${m};
	color: ${g};
	font-family: ${p};
	font-size: ${f.NORMAL};
	line-height: 1.4;

	flex: 1;
	min-height: 0;
	overflow-y: auto;
`,F=l.button`
	${A}
`,I=l.div`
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
	${_}
`})))()}var R,z;function B(){return(B=e((()=>{R=t(),a(),n(),T(),x(),L(),c(),z=(0,R.forwardRef)(({id:e,className:t,children:n,open:a=!1,onClose:c,color:l=`primary`,backdrop:u=!0,title:d=`Dialog`,sx:f,onKeyDownCapture:p,...m},h)=>{let g=(0,R.useId)(),_=`${e??g}-title`,v=(0,R.useRef)(null),y=(0,R.useRef)(null),[b,x]=(0,R.useState)(null),C=e=>{v.current=e,x(e),typeof h==`function`?h(e):h&&(h.current=e)},{markKeyFromInside:w}=E(a,v,e=>c?.(e),1);return(0,R.useEffect)(()=>{if(a&&b)return y.current=document.activeElement,(b.querySelectorAll(`a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])`)[0]??b).focus(),()=>{y.current?.focus?.()}},[a,b]),a?s(S,{children:[u&&o(I,{$open:a,onClick:e=>c?.(e)}),s(j,{$color:l,$open:a,ref:C,id:e,tabIndex:-1,sx:f,role:`dialog`,"aria-modal":`true`,"aria-labelledby":_,"data-state":a?`open`:`closed`,className:r(`modal-root`,t,i),...m,onKeyDownCapture:e=>{p?.(e),w(e)},children:[s(M,{$color:l,children:[o(N,{id:_,children:d}),o(F,{type:`button`,className:`modal-close-button`,onClick:e=>c?.(e),"aria-label":`Close Modal`})]}),o(P,{className:`modal-content`,children:n})]})]}):null}),z.displayName=`Modal`})))()}export{B as n,z as t};