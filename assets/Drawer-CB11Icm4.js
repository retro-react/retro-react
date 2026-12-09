import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n,n as r,t as i}from"./iframe-Ch6ambxs.js";import{D as a,E as o,O as s,k as c,n as l,r as u,t as d}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as f,t as p}from"./emotion-styled.browser.esm-CmT20dOv.js";import{a as m,r as h}from"./fonts-B09Zz13y.js";import"./theme-ui-jsx-runtime.browser.esm-BNtpTKc5.js";import{C as g,E as _,t as v,x as y}from"./colors-TRrPGWVN.js";import{i as b,r as x}from"./states-lnDFILZy.js";import{c as S,n as C}from"./bevels-D-iL6tW6.js";import{n as w,t as T}from"./Portal-CCtzWvl3.js";import{n as E,r as D}from"./getColorScheme-BhD-yfZJ.js";import{n as O,r as k}from"./overlayStack-wDdS8Nyy.js";var A,j,M;function N(){return(N=t((()=>{p(),C(),_(),m(),x(),D(),A=e=>{let t=/^#([0-9a-f]{6})$/i.exec(e)?.[1];if(!t)return`inherit`;let[n,r,i]=[0,2,4].map(e=>parseInt(t.slice(e,e+2),16));return n*.299+r*.587+i*.114>150?v:y},j=f.div`
	z-index: 100;
	box-sizing: border-box;
	position: fixed;
	width: 300px;
	height: 100%;
	font-family: ${h};
	${({$color:e,theme:t})=>{if(!e)return`
				background-color: ${g};
				color: ${v};
			`;let n=E(e,t);return`
			background-color: ${n};
			color: ${A(n)};
		`}}
	${S};
	transition: transform 0.15s ease-in-out;
	${b}
	overflow: auto;

	/* The panel takes focus when it opens. It is not a control, so it shows
	   no focus rectangle. */
	&:focus {
		outline: none;
	}

	${({$isOpen:e,$direction:t})=>{switch(t){case`left`:return`
					top: 0;
					left: 0;
					transform: translateX(${e?`0`:`-110%`});
				`;case`right`:return`
					top: 0;
					right: 0;
					transform: translateX(${e?`0`:`110%`});
				`}}};
`,M=f.div`
	z-index: 99;
	position: fixed;
	width: 100%;
	height: 100%;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background-color: transparent;
`})))()}var P,F;function I(){return(I=t((()=>{P=e(n()),c(),a(),O(),w(),N(),r(),d(),F=(0,P.forwardRef)(({isOpen:e,setIsOpen:t,onOpenChange:n,direction:r=`right`,color:a,className:c,sx:d,children:f,onMouseDownCapture:p,onKeyDownCapture:m,...h},g)=>{let _=(0,P.useRef)(null),v=(0,P.useRef)(!1),y=(0,P.useRef)(null),b=(0,P.useCallback)(()=>{t?.(!1),n?.(!1)},[t,n]),{isTopOverlay:x,markKeyFromInside:S}=k(e,_,b);(0,P.useEffect)(()=>{if(!e)return;let t=()=>{v.current=!1},n=e=>{!v.current&&x()&&_.current&&!_.current.contains(e.target)&&b()};return document.addEventListener(`mousedown`,t,!0),document.addEventListener(`mousedown`,n),()=>{document.removeEventListener(`mousedown`,t,!0),document.removeEventListener(`mousedown`,n)}},[e,b,x]);let[C,w]=(0,P.useState)(null);(0,P.useEffect)(()=>{if(e&&C)return y.current=document.activeElement,C.focus(),()=>{y.current?.focus?.()}},[e,C]);let E=u(i.Fragment,{children:[e&&l(M,{}),l(j,{ref:t=>{t?.toggleAttribute(`inert`,!e),g&&(typeof g==`function`?g(t):g.current=t),_.current=t,w(t)},$isOpen:e,$direction:r,$color:a,sx:d,role:`dialog`,"aria-modal":`true`,"aria-hidden":!e||void 0,tabIndex:-1,"data-state":e?`open`:`closed`,className:o(`drawer-root`,c,s),...h,onMouseDownCapture:e=>{p?.(e),v.current=!0},onKeyDownCapture:e=>{m?.(e),S(e)},children:f})]});return l(T,{children:E})}),F.displayName=`Drawer`})))()}export{I as n,F as t};