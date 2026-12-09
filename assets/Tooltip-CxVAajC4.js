import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Ch6ambxs.js";import{D as r,E as i,O as a,k as o,n as s,r as c,t as l}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as u,t as d}from"./emotion-styled.browser.esm-CmT20dOv.js";import{n as f,r as p}from"./emotion-react.browser.esm-ButOzGB-.js";import{a as m,n as h,r as g}from"./fonts-B09Zz13y.js";import{C as _,E as v,h as y}from"./colors-TRrPGWVN.js";import{i as b,n as x}from"./bevels-D-iL6tW6.js";import{n as S,t as C}from"./Portal-CCtzWvl3.js";var w,T,E;function D(){return(D=t((()=>{p(),d(),x(),v(),m(),w=e=>{let t=f`
		background: #ffffe1;
		color: ${y};
		border: 1px solid ${y};
	`,n=f`
		background: #e1f5ff;
		color: ${y};
		border: 1px solid #0066cc;
	`,r=f`
		background: #ffe1e1;
		color: ${y};
		border: 1px solid #cc0000;
	`,i=f`
		background: ${_};
		color: ${y};
		${b}
		padding: 3px 4px;
	`;switch(e){case`help`:return n;case`warning`:return r;case`info`:return i;default:return t}},T=u.div`
	position: relative;
	display: inline-block;
	pointer-events: auto;
`,E=u.div`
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

	${e=>w(e.$variant)}
`})))()}var O,k,A;function j(){return(j=t((()=>{O=e(n()),o(),r(),S(),D(),l(),k=(e,t,n)=>{if(!e.current||!t.current)return;let r=(e.current.firstElementChild??e.current).getBoundingClientRect(),i=t.current.getBoundingClientRect(),{innerWidth:a,innerHeight:o}=window,s=0,c=0;switch(n){case`top`:s=r.top-i.height-10,c=r.left+(r.width-i.width)/2;break;case`right`:s=r.top+(r.height-i.height)/2,c=r.right+10;break;case`bottom`:s=r.bottom+10,c=r.left+(r.width-i.width)/2;break;case`left`:s=r.top+(r.height-i.height)/2,c=r.left-i.width-10}s=Math.min(o-i.height-10,Math.max(10,s)),c=Math.min(a-i.width-10,Math.max(10,c)),t.current.style.top=`${s}px`,t.current.style.left=`${c}px`},A=O.forwardRef(({label:e,variant:t=`default`,position:n=`top`,children:r,delay:o=500,sx:l,className:u,onMouseEnter:d,onMouseLeave:f,onFocus:p,onBlur:m,...h},g)=>{let _=O.useRef(null),v=e=>{_.current=e,typeof g==`function`?g(e):g&&(g.current=e)},y=O.useRef(null),[b,x]=O.useState(!1),S=O.useRef(null),w=O.useId();O.useEffect(()=>{if(!b)return;let e=requestAnimationFrame(()=>{k(_,y,n)});return()=>cancelAnimationFrame(e)},[b,n]),O.useEffect(()=>{if(!b)return;let e=()=>k(_,y,n),t=()=>k(_,y,n),r=e=>{e.key===`Escape`&&x(!1)};return window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,t),window.addEventListener(`keydown`,r),()=>{window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,t),window.removeEventListener(`keydown`,r)}},[b,n]),O.useEffect(()=>()=>{S.current&&clearTimeout(S.current)},[]);let D=e=>{d?.(e),e.defaultPrevented||(S.current&&clearTimeout(S.current),S.current=setTimeout(()=>{x(!0)},o))},A=e=>{f?.(e),e.defaultPrevented||(S.current&&clearTimeout(S.current),x(!1))},j=e=>{p?.(e),e.defaultPrevented||(S.current&&clearTimeout(S.current),x(!0))},M=e=>{m?.(e),e.defaultPrevented||(S.current&&clearTimeout(S.current),x(!1))};return c(T,{ref:v,className:u,...h,onMouseEnter:D,onMouseLeave:A,onFocus:j,onBlur:M,children:[O.cloneElement(r,{"aria-describedby":i(r.props[`aria-describedby`],w)}),s(C,{children:s(E,{ref:y,id:w,role:`tooltip`,$visible:b,$variant:t,"data-position":n,"data-state":b?`open`:`closed`,className:i(`tooltip-root`,a),sx:l,children:e})})]})}),A.displayName=`Tooltip`})))()}export{j as n,A as t};