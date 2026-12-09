import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n,n as r,t as i}from"./iframe-Ch6ambxs.js";import{D as a,E as o,O as s,k as c,n as l,r as u,t as d}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as f,t as p}from"./emotion-styled.browser.esm-CmT20dOv.js";import{a as m,n as h,r as g}from"./fonts-B09Zz13y.js";import"./theme-ui-jsx-runtime.browser.esm-BNtpTKc5.js";import{C as _,E as v,h as y}from"./colors-TRrPGWVN.js";import{a as b,r as x,t as S}from"./states-lnDFILZy.js";import{i as C,t as w}from"./Menu-DWM7mSBG.js";var T,E,D,O,k;function A(){return(A=t((()=>{p(),v(),m(),x(),T=f.div`
	display: flex;
	flex-wrap: wrap;
	padding: 0;
	background: ${_};
	color: ${y};
	font-family: ${g};
	font-size: ${h.NORMAL};
`,E=f.div`
	position: relative;
`,D=f.button`
	display: block;
	margin: 0;
	box-sizing: border-box;
	height: 18px;
	padding: 2px 6px;
	border: 0;
	border-radius: 0;
	background: transparent;
	color: inherit;
	font: inherit;
	line-height: 14px;
	cursor: default;
	user-select: none;

	/* The navy bar is the focus indicator of a menu title. */
	&:focus {
		outline: none;
	}

	&[aria-expanded='true'],
	&:focus-visible {
		${b}
	}

	&:disabled {
		${S}
	}
`,O=f.span`
	text-decoration: underline;
`,k=f.div`
	position: absolute;
	top: 100%;
	left: 0;
	z-index: 10;

	.menu-item {
		white-space: nowrap;
	}
`})))()}var j,M,N,P,F,I,L,R,z;function B(){return(B=t((()=>{j=e(n()),c(),a(),C(),A(),r(),d(),M=(0,j.createContext)(null),N=`[role="menu"] [role="menuitem"]:not([aria-disabled="true"])`,P=(e,t)=>{if(!e||!t)return;let n=e.querySelectorAll(N);n[t===`first`?0:n.length-1]?.focus()},F=e=>j.Children.toArray(e).flatMap(e=>j.isValidElement(e)&&e.type===j.Fragment?F(e.props.children):[e]),I=e=>e instanceof HTMLElement&&(e.isContentEditable||e.matches(`input, textarea, select, [role="textbox"]`)),L=typeof window>`u`?j.useEffect:j.useLayoutEffect,R=(0,j.forwardRef)(({children:e,className:t,sx:n,onKeyDown:r,...i},a)=>{let c=(0,j.useRef)(null),u=F(e).filter(e=>j.isValidElement(e)),[d,f]=(0,j.useState)(()=>{let e=u.findIndex(e=>e.props.defaultOpen);return e<0?null:e}),[p,m]=(0,j.useState)(null),h=(0,j.useRef)(null),g=u.findIndex((e,t)=>e.props.open??d===t),_=u.findIndex(e=>!e.props.disabled),v=p!==null&&u[p]&&!u[p].props.disabled?p:_,y=()=>Array.from(c.current?.querySelectorAll(`[data-menubar-trigger]`)??[]),b=(e,t=null)=>{let n=g<0?null:g;e===n?P(c.current,t):(h.current=t,n!==null&&u[n].props.onOpenChange?.(!1),e!==null&&u[e].props.onOpenChange?.(!0),f(e))};(0,j.useEffect)(()=>{g>=0&&P(c.current,h.current),h.current=null},[g]);let x=e=>{if(r?.(e),e.defaultPrevented)return;let t=e.target,n=y().filter(e=>!e.disabled),i=n.findIndex(e=>e.parentElement?.contains(t));if(i<0)return;let a=n[i],o=t===a,s=e=>Number(e.dataset.index),l=e=>{let t=n[(e+n.length)%n.length];t.focus(),g>=0&&b(s(t),o?null:`first`)};switch(e.key){case`ArrowRight`:e.preventDefault(),l(i+1);break;case`ArrowLeft`:e.preventDefault(),l(i-1);break;case`Home`:case`End`:e.preventDefault(),o?l(e.key===`Home`?0:n.length-1):P(c.current,e.key===`Home`?`first`:`last`);break;case`ArrowDown`:case`Enter`:case` `:o&&(e.preventDefault(),b(s(a),`first`));break;case`ArrowUp`:o&&(e.preventDefault(),b(s(a),`last`));break;case`Escape`:g>=0&&(e.preventDefault(),e.stopPropagation(),a.focus(),b(null));break;case`Tab`:g>=0&&a.focus(),b(null)}},S=(0,j.useRef)({mouseDown:e=>{},keyDown:e=>{}});return S.current={mouseDown:e=>{g>=0&&!c.current?.contains(e.target)&&b(null)},keyDown:e=>{if(!e.altKey||e.ctrlKey||e.metaKey||e.getModifierState(`AltGraph`)||I(e.target))return;let t=u.findIndex(({props:t})=>{if(!t.mnemonic||t.disabled)return!1;let n=t.mnemonic.toLowerCase();return e.key.toLowerCase()===n||e.code===`Key${n.toUpperCase()}`});t<0||(e.preventDefault(),y().find(e=>Number(e.dataset.index)===t)?.focus(),b(t,`first`))}},(0,j.useEffect)(()=>{let e=e=>S.current.mouseDown(e),t=e=>S.current.keyDown(e);return document.addEventListener(`mousedown`,e),document.addEventListener(`keydown`,t),()=>{document.removeEventListener(`mousedown`,e),document.removeEventListener(`keydown`,t)}},[]),l(T,{ref:e=>{c.current=e,typeof a==`function`?a(e):a&&(a.current=e)},role:`menubar`,sx:n,className:o(`menubar-root`,t,s),...i,onKeyDown:x,children:u.map((e,t)=>l(M.Provider,{value:{index:t,open:t===g,tabbable:t===v,openIndex:g,setOpen:b,setActive:m},children:e},e.key??t))})}),R.displayName=`Menubar`,z=(0,j.forwardRef)(({label:e,mnemonic:t,disabled:n=!1,open:r,defaultOpen:a,onOpenChange:c,children:d,className:f,sx:p,...m},h)=>{let g=(0,j.useContext)(M),_=(0,j.useId)(),v=(0,j.useRef)(null);if(!g)throw Error(`MenubarMenu must be rendered inside a Menubar`);let{index:y,open:b,tabbable:x,openIndex:S,setOpen:C,setActive:T}=g,A=(0,j.useRef)(null);L(()=>{if(!b)return;let e=()=>{let e=v.current?.getBoundingClientRect(),t=A.current;if(!e||!t)return;t.style.position=`fixed`,t.style.top=`0px`,t.style.left=`0px`;let n=t.getBoundingClientRect();t.style.top=`${e.bottom-n.top}px`,t.style.left=`${e.left-n.left}px`};return e(),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[b]);let N=typeof e==`string`&&t?e.toLowerCase().indexOf(t.toLowerCase()):-1;return u(E,{ref:h,role:`none`,sx:p,className:o(`menubarmenu-root`,f,s),...m,children:[l(D,{ref:v,id:_,type:`button`,role:`menuitem`,"aria-haspopup":`menu`,"aria-expanded":b,"aria-keyshortcuts":t?`Alt+${t.toUpperCase()}`:void 0,"data-menubar-trigger":``,"data-index":y,disabled:n,tabIndex:x?0:-1,className:`menubarmenu-trigger`,onClick:()=>{v.current?.focus(),C(b?null:y)},onFocus:()=>T(y),onMouseEnter:()=>{S<0||b||(v.current?.focus(),C(y))},children:typeof e==`string`&&N>=0?u(i.Fragment,{children:[e.slice(0,N),l(O,{children:e[N]}),e.slice(N+1)]}):e}),b&&l(k,{ref:A,className:`menubarmenu-dropdown`,children:l(w,{separators:!1,"aria-labelledby":_,onClick:e=>{if(e.defaultPrevented)return;let t=e.target.closest(`[role="menuitem"]`);t&&e.currentTarget.contains(t)&&(v.current?.focus(),C(null))},children:d})})]})}),z.displayName=`MenubarMenu`})))()}export{z as n,B as r,R as t};