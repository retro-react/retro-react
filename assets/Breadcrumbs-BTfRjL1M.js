import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Dh0sGHMO.js";import{D as r,E as i,O as a,k as o,n as s,r as c,t as l}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as u,t as d}from"./emotion-styled.browser.esm-Clpgacgy.js";import{a as f,n as p,r as m}from"./fonts-B09Zz13y.js";import{a as h,r as g}from"./system-DvI7BH9r.js";import{n as _,r as v,t as y}from"./states-CK0wJDVQ.js";import{a as b,n as x,r as S,s as C}from"./bevels-DJGcmqhU.js";var w,T,E,D,O,k,A,j,M;function N(){return(N=t((()=>{d(),x(),f(),v(),h(),w=u.nav`
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	box-sizing: border-box;
	min-height: 23px;
	padding: 2px 4px;
	/* A white sunken field, like the address bar of an Explorer window. */
	background-color: ${g.window};
	color: ${g.windowText};
	${C}
	font-family: ${m};
	font-size: ${p.NORMAL};
	position: relative;

	@media (max-width: 768px) {
		flex-wrap: nowrap;
		overflow-x: auto;
		scrollbar-width: thin;
		scrollbar-color: ${g.buttonShadow} ${g.buttonFace};

		&::-webkit-scrollbar {
			height: 12px;
		}
		&::-webkit-scrollbar-track {
			background: ${g.buttonFace};
			border: 1px inset ${g.buttonFace};
		}
		&::-webkit-scrollbar-thumb {
			background: ${g.buttonShadow};
			border: 1px outset ${g.buttonShadow};
		}
	}
`,T=u.ol`
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	margin: 0;
	padding: 0;
	list-style: none;

	@media (max-width: 768px) {
		flex-wrap: nowrap;
	}
`,E=u.li`
	display: inline-flex;
	align-items: center;
	font-size: inherit;
	color: ${g.windowText};
	${e=>e.$disabled&&y}
	font-weight: ${e=>e.$active?`bold`:`normal`};
	white-space: nowrap;
`,D=u.span`
	color: ${g.grayText};
	font-weight: normal;
	text-shadow: none;
	margin: 0 4px;
	user-select: none;
	font-size: inherit;
`,O=u.a`
	color: ${e=>e.$disabled?`inherit`:g.windowText};
	text-decoration: none;
	padding: 1px 3px;
	background: transparent;
	cursor: ${e=>e.$disabled?`not-allowed`:`pointer`};
	pointer-events: ${e=>e.$disabled?`none`:`auto`};
	display: inline-flex;
	align-items: center;
	gap: 2px;

	&:hover {
		text-decoration: underline;
	}

	${_(0)}
`,k=u.span`
	color: ${g.windowText};
	font-weight: bold;
	padding: 1px 3px;
	background: transparent;
	display: inline-flex;
	align-items: center;
	gap: 2px;
`,A=u.span`
	display: inline-flex;
	align-items: center;
	font-size: ${p.NORMAL};
	margin-right: 2px;
`,j=u.button`
	box-sizing: border-box;
	height: 17px;
	background: ${g.buttonFace};
	${b}
	color: ${g.buttonText};
	font-family: ${m};
	font-size: ${p.NORMAL};
	line-height: 13px;
	padding: 1px 6px;
	margin-left: 8px;
	cursor: pointer;

	&:active {
		${S}
		padding: 2px 5px 0 7px;
	}

	${_(-3)}
`,M=u.span`
	color: ${g.grayText};
	font-weight: normal;
	margin: 0 4px;
	cursor: help;
	user-select: none;
	position: relative;
`})))()}var P,F;function I(){return(I=t((()=>{P=e(n()),o(),r(),N(),l(),F=(0,P.forwardRef)(({id:e,className:t,items:n=[],maxItems:r,separator:o=`arrow`,showCopyButton:l=!1,onCopy:u,sx:d,...f},p)=>{let m=e=>t=>{e.disabled?t.preventDefault():(e.href&&e.href!==``||t.preventDefault(),e.onClick&&e.onClick(t))},h=e=>t=>{if(!e.disabled&&(t.key===`Enter`||t.key===` `)){if(e.href)return;e.onClick&&(t.preventDefault(),e.onClick(t))}},g=()=>{let e=n.map(e=>e.text).join(` > `);navigator.clipboard&&navigator.clipboard.writeText(e).then(()=>u?.(e),()=>void 0)},_=!r||n.length<=r?n:r<3?n.slice(-r):[n[0],{text:`...`,disabled:!0},...n.slice(-(r-2))],v=e=>{switch(e){case`arrow`:return`>`;case`backslash`:return`\\`;case`dot`:return`•`;case`pipe`:return`|`;default:return`>`}};return c(w,{ref:p,id:e,sx:d,className:i(`breadcrumbs-root`,t,a),role:`navigation`,"aria-label":`Breadcrumb navigation`,...f,children:[s(T,{className:`breadcrumbs-list`,children:_.map((e,t)=>c(E,{$active:e.active,$disabled:e.disabled,className:`breadcrumb`,children:[e.text===`...`?s(M,{title:`${n.length-(r??0)+1} items hidden`,"aria-label":`${n.length-(r??0)+1} items hidden`,children:`...`}):e.active?c(k,{className:`breadcrumb-active`,"aria-current":`page`,children:[e.icon&&s(A,{children:e.icon}),e.text||``]}):c(O,{href:e.href,$disabled:e.disabled,onClick:m(e),onKeyDown:h(e),className:`breadcrumb-anchor`,tabIndex:e.disabled?-1:0,"aria-disabled":e.disabled||void 0,"aria-label":`Navigate to ${e.text}`,children:[e.icon&&s(A,{children:e.icon}),e.text||``]}),t<_.length-1&&s(D,{$type:o,"aria-hidden":`true`,children:v(o)})]},t))}),l&&s(j,{onClick:g,title:`Copy path to clipboard`,"aria-label":`Copy breadcrumb path to clipboard`,type:`button`,children:`Copy`})]})}),F.displayName=`Breadcrumbs`})))()}export{I as n,F as t};