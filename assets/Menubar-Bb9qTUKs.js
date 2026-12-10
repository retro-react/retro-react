import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Dh0sGHMO.js";import{D as r,E as i,O as a,k as o,n as s,r as c,t as l}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as u,t as d}from"./emotion-styled.browser.esm-Clpgacgy.js";import{a as f,n as p,r as m}from"./fonts-B09Zz13y.js";import{a as h,r as g}from"./system-DvI7BH9r.js";import{a as _,r as v,t as y}from"./states-CK0wJDVQ.js";import{d as b,g as x,h as S,i as C,m as w,p as T,t as E,u as D,v as O}from"./Menu-D3RJeU1e.js";var k,A,j,M;function N(){return(N=t((()=>{d(),f(),v(),h(),k=u.div`
	display: flex;
	flex-wrap: wrap;
	padding: 0;
	background: ${g.menu};
	color: ${g.menuText};
	font-family: ${m};
	font-size: ${p.NORMAL};
`,A=u.div`
	position: relative;
`,j=u.button`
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
		${_}
	}

	&:disabled {
		${y}
	}
`,M=u.div`
	position: absolute;
	top: 100%;
	left: 0;
	z-index: 10;

	.menu-item {
		white-space: nowrap;
	}
`})))()}var P,F,I,L,R,z;function B(){return(B=t((()=>{P=e(n()),o(),r(),C(),T(),N(),l(),F=(0,P.createContext)(null),I=(e,t)=>{if(!e||!t)return;let n=b(e.querySelector(`.menubarmenu-dropdown [role="menu"]`));n[t===`first`?0:n.length-1]?.focus()},L=e=>P.Children.toArray(e).flatMap(e=>P.isValidElement(e)&&e.type===P.Fragment?L(e.props.children):[e]),R=(0,P.forwardRef)(({children:e,className:t,sx:n,mnemonicScope:r,returnFocus:o=`trigger`,onKeyDown:c,onFocus:l,...u},d)=>{let f=(0,P.useRef)(null),p=(0,P.useRef)(null),m=e=>{l?.(e);let t=e.relatedTarget;t instanceof HTMLElement&&!f.current?.contains(t)&&(p.current=t)},h=e=>{let t=o===`trigger`?e:o===`previous`?p.current:o.current;(t?.isConnected?t:e)?.focus()},g=L(e).filter(e=>P.isValidElement(e)),[_,v]=(0,P.useState)(()=>{let e=g.findIndex(e=>e.props.defaultOpen);return e<0?null:e}),[y,b]=(0,P.useState)(null),x=(0,P.useRef)(null),C=g.findIndex((e,t)=>e.props.open??_===t),T=g.findIndex(e=>!e.props.disabled),E=y!==null&&g[y]&&!g[y].props.disabled?y:T,D=()=>Array.from(f.current?.querySelectorAll(`[data-menubar-trigger]`)??[]),O=(e,t=null)=>{let n=C<0?null:C;e===n?I(f.current,t):(x.current=t,n!==null&&g[n].props.onOpenChange?.(!1),e!==null&&g[e].props.onOpenChange?.(!0),v(e))};(0,P.useEffect)(()=>{C>=0&&I(f.current,x.current),x.current=null},[C]);let A=e=>{if(c?.(e),e.defaultPrevented)return;let t=e.target,n=D().filter(e=>!e.disabled),r=n.findIndex(e=>e.parentElement?.contains(t));if(r<0)return;let i=n[r],a=t===i,o=e=>Number(e.dataset.index),s=e=>{let t=n[(e+n.length)%n.length];t.focus(),C>=0&&O(o(t),a?null:`first`)};switch(e.key){case`ArrowRight`:e.preventDefault(),s(r+1);break;case`ArrowLeft`:e.preventDefault(),s(r-1);break;case`Home`:case`End`:e.preventDefault(),a?s(e.key===`Home`?0:n.length-1):I(f.current,e.key===`Home`?`first`:`last`);break;case`ArrowDown`:case`Enter`:case` `:a&&(e.preventDefault(),O(o(i),`first`));break;case`ArrowUp`:a&&(e.preventDefault(),O(o(i),`last`));break;case`Escape`:C>=0&&(e.preventDefault(),e.stopPropagation(),i.focus(),O(null));break;case`Tab`:C>=0&&i.focus(),O(null)}},j=(0,P.useRef)({mouseDown:e=>{},keyDown:e=>{}});return j.current={mouseDown:e=>{C>=0&&!f.current?.contains(e.target)&&O(null)},keyDown:e=>{if(!e.altKey||e.ctrlKey||e.metaKey||e.getModifierState(`AltGraph`)||w(e.target))return;let t=e.target;if(r){if(!t||t===document.body||t===document){if(document.querySelectorAll(`.menubar-root`).length>1)return}else{let e=f.current;if(!(r===`window`?e?.closest(`.window-root`)??e?.parentElement:r.current)?.contains(t))return}}let n=g.findIndex(({props:t})=>{if(!t.mnemonic||t.disabled)return!1;let n=t.mnemonic.toLowerCase();return e.key.toLowerCase()===n||e.code===`Key${n.toUpperCase()}`});n<0||(e.preventDefault(),D().find(e=>Number(e.dataset.index)===n)?.focus(),O(n,`first`))}},(0,P.useEffect)(()=>{let e=e=>j.current.mouseDown(e),t=e=>j.current.keyDown(e);return document.addEventListener(`mousedown`,e),document.addEventListener(`keydown`,t),()=>{document.removeEventListener(`mousedown`,e),document.removeEventListener(`keydown`,t)}},[]),s(k,{ref:S(f,d),role:`menubar`,sx:n,className:i(`menubar-root`,t,a),...u,onKeyDown:A,onFocus:m,children:g.map((e,t)=>s(F.Provider,{value:{index:t,open:t===C,tabbable:t===E,openIndex:C,setOpen:O,setActive:b,focusAfterChoice:h},children:e},e.key??t))})}),R.displayName=`Menubar`,z=(0,P.forwardRef)(({label:e,mnemonic:t,disabled:n=!1,open:r,defaultOpen:o,onOpenChange:l,children:u,className:d,sx:f,...p},m)=>{let h=(0,P.useContext)(F),g=(0,P.useId)(),_=(0,P.useRef)(null);if(!h)throw Error(`MenubarMenu must be rendered inside a Menubar`);let{index:v,open:y,tabbable:b,openIndex:S,setOpen:C,setActive:w,focusAfterChoice:T}=h,k=(0,P.useRef)(null);return x(()=>{if(!y)return;let e=()=>{let e=_.current?.getBoundingClientRect(),t=k.current;if(!e||!t)return;t.style.position=`fixed`,t.style.top=`0px`,t.style.left=`0px`;let n=t.getBoundingClientRect();t.style.top=`${e.bottom-n.top}px`,t.style.left=`${e.left-n.left}px`};return e(),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[y]),c(A,{ref:m,role:`none`,sx:f,className:i(`menubarmenu-root`,d,a),...p,children:[s(j,{ref:_,id:g,type:`button`,role:`menuitem`,"aria-haspopup":`menu`,"aria-expanded":y,"aria-keyshortcuts":t?`Alt+${t.toUpperCase()}`:void 0,"data-menubar-trigger":``,"data-index":v,disabled:n,tabIndex:b?0:-1,className:`menubarmenu-trigger`,onClick:()=>{_.current?.focus(),C(y?null:v)},onFocus:()=>w(v),onMouseEnter:()=>{S<0||y||(_.current?.focus(),C(v))},children:O(e,t)}),y&&s(M,{ref:k,className:`menubarmenu-dropdown`,children:s(E,{separators:!1,"aria-labelledby":g,onClick:e=>{!e.defaultPrevented&&D(e)&&(T(_.current),C(null))},children:u})})]})}),z.displayName=`MenubarMenu`})))()}export{z as n,B as r,R as t};