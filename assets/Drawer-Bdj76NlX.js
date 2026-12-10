import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n,n as r,t as i}from"./iframe-Dh0sGHMO.js";import{D as a,E as o,O as s,k as c,n as l,r as u,t as d}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as f,t as p}from"./emotion-styled.browser.esm-Clpgacgy.js";import{a as m,r as h}from"./fonts-B09Zz13y.js";import"./theme-ui-jsx-runtime.browser.esm-D4qjGOaI.js";import{t as g,w as _,x as v}from"./colors-DD98Y1UO.js";import{a as y,r as b}from"./system-DvI7BH9r.js";import{i as x,r as S}from"./states-CK0wJDVQ.js";import{a as C,n as w}from"./getColorScheme-BUj_cEWT.js";import{c as T,n as E}from"./bevels-DJGcmqhU.js";import{n as D,t as O}from"./Portal-CXSuBMiQ.js";import{n as k,r as A}from"./overlayStack-DUK2to5C.js";var j,M,N,P;function F(){return(F=t((()=>{p(),E(),_(),m(),S(),y(),C(),j={[b.highlight]:b.highlightText,[b.buttonFace]:b.buttonText,[b.buttonShadow]:v},M=e=>{if(e in j)return j[e];let t=/^#([0-9a-f]{6})$/i.exec(e)?.[1];if(!t)return`inherit`;let[n,r,i]=[0,2,4].map(e=>parseInt(t.slice(e,e+2),16));return n*.299+r*.587+i*.114>150?g:v},N=f.div`
	z-index: 100;
	box-sizing: border-box;
	position: fixed;
	width: 300px;
	height: 100%;
	font-family: ${h};
	${({$color:e,theme:t})=>{if(!e)return`
				background-color: ${b.buttonFace};
				color: ${b.buttonText};
			`;let n=w(e,t);return`
			background-color: ${n};
			color: ${M(n)};
		`}}
	${T};
	transition: transform 0.15s ease-in-out;
	${x}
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
`,P=f.div`
	z-index: 99;
	position: fixed;
	width: 100%;
	height: 100%;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background-color: transparent;
`})))()}var I,L;function R(){return(R=t((()=>{I=e(n()),c(),a(),k(),D(),F(),r(),d(),L=(0,I.forwardRef)(({isOpen:e,setIsOpen:t,onOpenChange:n,direction:r=`right`,color:a,className:c,sx:d,children:f,onMouseDownCapture:p,onKeyDownCapture:m,...h},g)=>{let _=(0,I.useRef)(null),v=(0,I.useRef)(!1),y=(0,I.useRef)(null),b=(0,I.useCallback)(()=>{t?.(!1),n?.(!1)},[t,n]),{isTopOverlay:x,markKeyFromInside:S}=A(e,_,b);(0,I.useEffect)(()=>{if(!e)return;let t=()=>{v.current=!1},n=e=>{!v.current&&x()&&_.current&&!_.current.contains(e.target)&&b()};return document.addEventListener(`mousedown`,t,!0),document.addEventListener(`mousedown`,n),()=>{document.removeEventListener(`mousedown`,t,!0),document.removeEventListener(`mousedown`,n)}},[e,b,x]);let[C,w]=(0,I.useState)(null);(0,I.useEffect)(()=>{if(e&&C)return y.current=document.activeElement,C.focus(),()=>{y.current?.focus?.()}},[e,C]);let T=u(i.Fragment,{children:[e&&l(P,{}),l(N,{ref:t=>{t?.toggleAttribute(`inert`,!e),g&&(typeof g==`function`?g(t):g.current=t),_.current=t,w(t)},$isOpen:e,$direction:r,$color:a,sx:d,role:`dialog`,"aria-modal":`true`,"aria-hidden":!e||void 0,tabIndex:-1,"data-state":e?`open`:`closed`,className:o(`drawer-root`,c,s),...h,onMouseDownCapture:e=>{p?.(e),v.current=!0},onKeyDownCapture:e=>{m?.(e),S(e)},children:f})]});return l(O,{children:T})}),L.displayName=`Drawer`})))()}export{R as n,L as t};