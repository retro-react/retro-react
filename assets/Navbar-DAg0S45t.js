import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Ch6ambxs.js";import{D as r,E as i,O as a,k as o,n as s,r as c,t as l}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as u,t as d}from"./emotion-styled.browser.esm-CmT20dOv.js";import{n as f,r as p}from"./emotion-react.browser.esm-ButOzGB-.js";import{n as m}from"./breakpoints-VcdYKZts.js";import{a as h,n as g,r as _}from"./fonts-B09Zz13y.js";import{C as v,E as y,T as b,h as x}from"./colors-TRrPGWVN.js";import{a as S,i as C,n as w,r as T}from"./states-lnDFILZy.js";import{a as E,i as D,n as O,o as k,r as A}from"./bevels-D-iL6tW6.js";var j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=t((()=>{p(),d(),O(),m(),y(),h(),T(),j=e=>{switch(e){case`menu-bar`:return f`
				padding: 0;
				border-bottom: 1px solid ${b};
			`;case`status-bar`:return f`
				padding: 2px 0 0;
				justify-content: flex-start;
			`;default:return f`
				padding: 3px 6px;
				${D}
			`}},M=(e,t=!1)=>e===`status-bar`?f`
				min-height: 20px;
				padding: 2px 6px;
				background: ${v};
				${k}
				cursor: default;
			`:e===`menu-bar`?f`
					height: 18px;
					padding: 2px 6px;
					border: 0;
					background: transparent;

					&:active {
						${S}
					}

					${t&&S}
				`:f`
					min-width: 60px;
					height: 23px;
					padding: 3px 12px;
					text-align: center;
					background: ${v};
					${t?A:E}
					${t&&`padding: 4px 11px 2px 13px;`}

				&:active {
						${A}
						padding: 4px 11px 2px 13px;
					}
				`,N=u.nav`
	display: flex;
	box-sizing: border-box;
	align-items: center;
	font-family: ${_};
	font-size: ${g.NORMAL};
	background: ${v};
	color: ${x};

	position: sticky;
	top: 0;
	width: 100%;
	z-index: 1000;
	justify-content: space-between;
	${({$variant:e})=>j(e)}
`,P=u.ul`
	display: flex;
	box-sizing: border-box;
	flex-direction: row;
	align-items: center;
	gap: ${({$variant:e})=>e===`menu-bar`?`0`:e===`status-bar`?`2px`:`6px`};
	list-style: none;
	margin: 0;
	padding: 0;

	@media (max-width: ${736}px) {
		flex-direction: column;
		align-items: stretch;
		gap: 2px;
		max-height: ${({$open:e})=>e?`100vh`:`0`};
		${D}
		position: absolute;
		top: 100%;
		right: 0;
		width: 100%;
		background: ${v};
		transition:
			max-height 0.3s ease-in-out,
			visibility 0.3s ease-in-out;
		${C}
		visibility: ${({$open:e})=>e?`visible`:`hidden`};
		opacity: ${({$open:e})=>e?`1`:`0`};
		z-index: 999;
		overflow: hidden;
		padding: 4px;
	}
`,F=u.li`
	color: ${x};
	font-family: ${_};

	@media (max-width: ${736}px) {
		width: 100%;
		text-align: center;
	}
`,I=u.span`
	display: block;
	box-sizing: border-box;
	font-family: ${_};
	font-size: ${g.NORMAL};
	font-weight: normal;
	line-height: 14px;
	white-space: nowrap;
	color: ${x};
	cursor: pointer;
	position: relative;
	transition: none;
	text-shadow: none;
	${({$variant:e})=>M(e)}

	& a {
		color: inherit;
		text-decoration: none;
		font-family: ${_};

		&:active,
		&:visited,
		&:focus {
			color: inherit;
		}

		${w(2)}
	}
`,L=u.button`
	display: none;
	box-sizing: border-box;
	z-index: 1001;
	width: 24px;
	height: 22px;
	margin: 0;
	padding: 0;
	${({$open:e})=>e?A:E}
	/* Three black bars, 12px wide. */
	background: ${v}
		linear-gradient(
			${x} 0 2px,
			transparent 2px 4px,
			${x} 4px 6px,
			transparent 6px 8px,
			${x} 8px 10px
		)
		no-repeat center / 12px 10px;
	cursor: pointer;
	${w(-4)}

	@media (max-width: ${736}px) {
		display: block;
	}

	&:active {
		${A}
	}
`,R=u.div`
	display: flex;
	align-items: center;
	gap: 0.5em;
	margin-right: 1em;
`,z=u.div`
	position: relative;
	display: inline-block;

	@media (max-width: ${736}px) {
		display: block;
	}
`,B=u.button`
	display: block;
	box-sizing: border-box;
	margin: 0;
	border-radius: 0;
	font-family: ${_};
	font-size: ${g.NORMAL};
	font-weight: normal;
	line-height: 14px;
	white-space: nowrap;
	color: ${x};
	cursor: pointer;
	position: relative;
	transition: none;
	text-shadow: none;
	${({$variant:e,$isOpen:t})=>M(e,t)}
	${({$variant:e})=>e===`menu-bar`?f`
					&:focus {
						outline: none;
					}
					&:focus-visible {
						${S}
					}
				`:w(-4)}

	@media (max-width: ${736}px) {
		width: 100%;
	}
`,V=u.div`
	position: absolute;
	top: 100%;
	left: 0;
	z-index: 1001;
	box-sizing: border-box;
	${D}
	padding: 2px;
	background: ${v};
	min-width: 120px;
`})))()}var U,W,G,K,q;function J(){return(J=t((()=>{U=e(n()),o(),r(),H(),l(),W=(0,U.forwardRef)(({variant:e=`default`,children:t,className:n,id:r,sx:o,...l},u)=>{let[d,f]=(0,U.useState)(!1),p=`navbar-menu-${(0,U.useId)()}`,m=(0,U.useRef)(null),h=()=>{f(e=>!e)},g=()=>{f(e=>e&&!1)};(0,U.useEffect)(()=>{if(!d)return;let e=e=>{e.key===`Escape`&&f(!1)},t=e=>{m.current&&!m.current.contains(e.target)&&f(!1)};return document.addEventListener(`keydown`,e),document.addEventListener(`mousedown`,t),()=>{document.removeEventListener(`keydown`,e),document.removeEventListener(`mousedown`,t)}},[d]);let _=U.Children.toArray(t).find(e=>e.type===K),v=U.Children.toArray(t).filter(e=>e.type!==K);return c(N,{$variant:e,ref:e=>{m.current=e,typeof u==`function`?u(e):u&&(u.current=e)},id:r,sx:o,className:i(`navbar-root`,n,a),...l,children:[_,v.length>0&&s(L,{type:`button`,onClick:h,className:`navbar-hamburger`,$open:d,$variant:e,"aria-label":`Menu`,"aria-controls":p,"aria-expanded":d}),s(P,{$variant:e,$open:d,className:`navbar-items`,id:p,children:U.Children.map(v,(t,n)=>s(F,{children:(0,U.cloneElement)(t,{_internalVariant:e,_internalOnClick:g})},`navbar-item-${n}`))})]})}),W.displayName=`Navbar`,G=(0,U.forwardRef)(({children:e,className:t,_internalVariant:n=`default`,_internalOnClick:r,onClick:a,id:o,...c},l)=>s(I,{ref:l,id:o,className:i(`navbar-item`,t),$variant:n,...c,onClick:e=>{a?.(e),e.defaultPrevented||r?.()},children:e})),G.displayName=`NavItem`,K=(0,U.forwardRef)(({children:e,id:t,className:n,...r},a)=>{let o=`retro-navbar-logo-${(0,U.useId)()}`;return s(R,{ref:a,id:t??o,className:i(`navbar-logo`,n),...r,children:e})}),K.displayName=`NavLogo`,q=(0,U.forwardRef)(({label:e,children:t,className:n,_internalVariant:r=`default`,_internalOnClick:a,onMouseLeave:o,onBlur:l,onKeyDown:u,...d},f)=>{let[p,m]=(0,U.useState)(!1),h=(0,U.useId)(),g=(0,U.useRef)(null);return c(z,{ref:f,className:i(`nav-menu`,n),...d,onMouseLeave:e=>{o?.(e),e.defaultPrevented||m(!1)},onBlur:e=>{l?.(e),e.defaultPrevented||e.currentTarget.contains(e.relatedTarget)||m(!1)},onKeyDown:e=>{u?.(e),e.defaultPrevented||e.key===`Escape`&&p&&(e.stopPropagation(),e.target!==g.current&&g.current?.focus(),m(!1))},children:[s(B,{ref:g,type:`button`,className:`nav-menu-trigger`,$variant:r,$isOpen:p,"aria-haspopup":`true`,"aria-expanded":p,"aria-controls":p?h:void 0,onClick:()=>m(!p),onMouseEnter:()=>r===`menu-bar`&&m(!0),children:e}),p&&s(V,{id:h,$variant:r,children:t})]})}),q.displayName=`NavMenu`})))()}export{J as a,W as i,K as n,q as r,G as t};