import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Ch6ambxs.js";import{D as r,E as i,O as a,k as o,n as s,r as c,t as l}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as u,t as d}from"./emotion-styled.browser.esm-CmT20dOv.js";import{a as f,n as p,r as m}from"./fonts-B09Zz13y.js";import{C as h,E as g,T as _,h as v,v as y}from"./colors-TRrPGWVN.js";import{n as b,r as x,t as S}from"./states-lnDFILZy.js";import{a as C,n as w,r as T,s as E}from"./bevels-D-iL6tW6.js";var D,O,k,A,j,M,N,P,F;function I(){return(I=t((()=>{d(),w(),g(),f(),x(),D=u.nav`
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	box-sizing: border-box;
	min-height: 23px;
	padding: 2px 4px;
	/* A white sunken field, like the address bar of an Explorer window. */
	background-color: ${y};
	color: ${v};
	${E}
	font-family: ${m};
	font-size: ${p.NORMAL};
	position: relative;

	@media (max-width: 768px) {
		flex-wrap: nowrap;
		overflow-x: auto;
		scrollbar-width: thin;
		scrollbar-color: ${_} ${h};

		&::-webkit-scrollbar {
			height: 12px;
		}
		&::-webkit-scrollbar-track {
			background: ${h};
			border: 1px inset ${h};
		}
		&::-webkit-scrollbar-thumb {
			background: ${_};
			border: 1px outset ${_};
		}
	}
`,O=u.ol`
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	margin: 0;
	padding: 0;
	list-style: none;

	@media (max-width: 768px) {
		flex-wrap: nowrap;
	}
`,k=u.li`
	display: inline-flex;
	align-items: center;
	font-size: inherit;
	color: ${v};
	${e=>e.$disabled&&S}
	font-weight: ${e=>e.$active?`bold`:`normal`};
	white-space: nowrap;
`,A=u.span`
	color: ${_};
	font-weight: normal;
	text-shadow: none;
	margin: 0 4px;
	user-select: none;
	font-size: inherit;
`,j=u.a`
	color: ${e=>e.$disabled?`inherit`:v};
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

	${b(0)}
`,M=u.span`
	color: ${v};
	font-weight: bold;
	padding: 1px 3px;
	background: transparent;
	display: inline-flex;
	align-items: center;
	gap: 2px;
`,N=u.span`
	display: inline-flex;
	align-items: center;
	font-size: ${p.NORMAL};
	margin-right: 2px;
`,P=u.button`
	box-sizing: border-box;
	height: 17px;
	background: ${h};
	${C}
	color: ${v};
	font-family: ${m};
	font-size: ${p.NORMAL};
	line-height: 13px;
	padding: 1px 6px;
	margin-left: 8px;
	cursor: pointer;

	&:active {
		${T}
		padding: 2px 5px 0 7px;
	}

	${b(-3)}
`,F=u.span`
	color: ${_};
	font-weight: normal;
	margin: 0 4px;
	cursor: help;
	user-select: none;
	position: relative;
`})))()}var L,R;function z(){return(z=t((()=>{L=e(n()),o(),r(),I(),l(),R=(0,L.forwardRef)(({id:e,className:t,items:n=[],maxItems:r,separator:o=`arrow`,showCopyButton:l=!1,onCopy:u,sx:d,...f},p)=>{let m=e=>t=>{e.disabled?t.preventDefault():(e.href&&e.href!==``||t.preventDefault(),e.onClick&&e.onClick(t))},h=e=>t=>{if(!e.disabled&&(t.key===`Enter`||t.key===` `)){if(e.href)return;e.onClick&&(t.preventDefault(),e.onClick(t))}},g=()=>{let e=n.map(e=>e.text).join(` > `);navigator.clipboard&&navigator.clipboard.writeText(e).then(()=>u?.(e),()=>void 0)},_=!r||n.length<=r?n:r<3?n.slice(-r):[n[0],{text:`...`,disabled:!0},...n.slice(-(r-2))],v=e=>{switch(e){case`arrow`:return`>`;case`backslash`:return`\\`;case`dot`:return`•`;case`pipe`:return`|`;default:return`>`}};return c(D,{ref:p,id:e,sx:d,className:i(`breadcrumbs-root`,t,a),role:`navigation`,"aria-label":`Breadcrumb navigation`,...f,children:[s(O,{className:`breadcrumbs-list`,children:_.map((e,t)=>c(k,{$active:e.active,$disabled:e.disabled,className:`breadcrumb`,children:[e.text===`...`?s(F,{title:`${n.length-(r??0)+1} items hidden`,"aria-label":`${n.length-(r??0)+1} items hidden`,children:`...`}):e.active?c(M,{className:`breadcrumb-active`,"aria-current":`page`,children:[e.icon&&s(N,{children:e.icon}),e.text||``]}):c(j,{href:e.href,$disabled:e.disabled,onClick:m(e),onKeyDown:h(e),className:`breadcrumb-anchor`,tabIndex:e.disabled?-1:0,"aria-disabled":e.disabled||void 0,"aria-label":`Navigate to ${e.text}`,children:[e.icon&&s(N,{children:e.icon}),e.text||``]}),t<_.length-1&&s(A,{$type:o,"aria-hidden":`true`,children:v(o)})]},t))}),l&&s(P,{onClick:g,title:`Copy path to clipboard`,"aria-label":`Copy breadcrumb path to clipboard`,type:`button`,children:`Copy`})]})}),R.displayName=`Breadcrumbs`})))()}export{z as n,R as t};