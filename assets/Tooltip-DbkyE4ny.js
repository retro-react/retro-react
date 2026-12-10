import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Dh0sGHMO.js";import{D as r,E as i,O as a,k as o,n as s,r as c,t as l}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as u,t as d}from"./emotion-styled.browser.esm-Clpgacgy.js";import{n as f,r as p}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as m,n as h,r as g}from"./fonts-B09Zz13y.js";import{a as _,r as v}from"./system-DvI7BH9r.js";import{i as y,n as b}from"./bevels-DJGcmqhU.js";import{n as x,t as S}from"./Portal-CXSuBMiQ.js";var C,w,T;function E(){return(E=t((()=>{p(),d(),b(),m(),_(),C=e=>{let t=f`
		background: ${v.infoBk};
		color: ${v.infoText};
		border: 1px solid ${v.windowFrame};
	`,n=f`
		background: #e1f5ff;
		color: #000000;
		border: 1px solid #0066cc;
	`,r=f`
		background: #ffe1e1;
		color: #000000;
		border: 1px solid #cc0000;
	`,i=f`
		background: ${v.buttonFace};
		color: ${v.buttonText};
		${y}
		padding: 3px 4px;
	`;switch(e){case`help`:return n;case`warning`:return r;case`info`:return i;default:return t}},w=u.div`
	position: relative;
	display: inline-block;
	pointer-events: auto;
`,T=u.div`
	position: fixed;
	/* Above modals (1001) and the menus and popovers at 1100. */
	z-index: 1200;
	font-family: ${g};
	font-size: ${h.NORMAL};
	font-weight: normal;
	line-height: 13px;
	text-align: left;
	padding: 2px 3px;
	border-radius: 0;
	width: max-content;
	max-width: 200px;
	box-sizing: border-box;
	word-wrap: break-word;
	text-shadow: none;
	pointer-events: none;

	opacity: ${e=>+!!e.$visible};

	${e=>!e.$visible&&`
		visibility: hidden;
		pointer-events: none;
	`}

	${e=>C(e.$variant)}
`})))()}var D,O,k;function A(){return(A=t((()=>{D=e(n()),o(),r(),x(),E(),l(),O=(e,t,n)=>{if(!e.current||!t.current)return;let r=(e.current.firstElementChild??e.current).getBoundingClientRect(),i=t.current.getBoundingClientRect(),{innerWidth:a,innerHeight:o}=window,s=0,c=0;switch(n){case`top`:s=r.top-i.height-10,c=r.left+(r.width-i.width)/2;break;case`right`:s=r.top+(r.height-i.height)/2,c=r.right+10;break;case`bottom`:s=r.bottom+10,c=r.left+(r.width-i.width)/2;break;case`left`:s=r.top+(r.height-i.height)/2,c=r.left-i.width-10}s=Math.min(o-i.height-10,Math.max(10,s)),c=Math.min(a-i.width-10,Math.max(10,c)),t.current.style.top=`${s}px`,t.current.style.left=`${c}px`},k=D.forwardRef(({label:e,variant:t=`default`,position:n=`top`,children:r,delay:o=500,sx:l,className:u,onMouseEnter:d,onMouseLeave:f,onFocus:p,onBlur:m,...h},g)=>{let _=D.useRef(null),v=e=>{_.current=e,typeof g==`function`?g(e):g&&(g.current=e)},y=D.useRef(null),[b,x]=D.useState(!1),C=D.useRef(null),E=D.useId();D.useEffect(()=>{if(!b)return;let e=requestAnimationFrame(()=>{O(_,y,n)});return()=>cancelAnimationFrame(e)},[b,n]),D.useEffect(()=>{if(!b)return;let e=()=>O(_,y,n),t=()=>O(_,y,n),r=e=>{e.key===`Escape`&&x(!1)};return window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,t),window.addEventListener(`keydown`,r),()=>{window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,t),window.removeEventListener(`keydown`,r)}},[b,n]),D.useEffect(()=>()=>{C.current&&clearTimeout(C.current)},[]);let k=e=>{d?.(e),e.defaultPrevented||(C.current&&clearTimeout(C.current),C.current=setTimeout(()=>{x(!0)},o))},A=e=>{f?.(e),e.defaultPrevented||(C.current&&clearTimeout(C.current),x(!1))},j=e=>{p?.(e),e.defaultPrevented||(C.current&&clearTimeout(C.current),x(!0))},M=e=>{m?.(e),e.defaultPrevented||(C.current&&clearTimeout(C.current),x(!1))};return c(w,{ref:v,className:u,...h,onMouseEnter:k,onMouseLeave:A,onFocus:j,onBlur:M,children:[D.cloneElement(r,{"aria-describedby":i(r.props[`aria-describedby`],E)}),s(S,{children:s(T,{ref:y,id:E,role:`tooltip`,$visible:b,$variant:t,"data-position":n,"data-state":b?`open`:`closed`,className:i(`tooltip-root`,a),sx:l,children:e})})]})}),k.displayName=`Tooltip`})))()}export{A as n,k as t};