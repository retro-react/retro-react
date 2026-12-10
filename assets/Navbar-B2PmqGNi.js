import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Dh0sGHMO.js";import{D as r,E as i,O as a,k as o,n as s,r as c,t as l}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as u,t as d}from"./emotion-styled.browser.esm-Clpgacgy.js";import{n as f,r as p}from"./emotion-react.browser.esm-Cg--bROe.js";import{n as m}from"./breakpoints-VcdYKZts.js";import{a as h,n as g,r as _}from"./fonts-B09Zz13y.js";import{a as v,r as y}from"./system-DvI7BH9r.js";import{a as b,i as x,n as S,r as C}from"./states-CK0wJDVQ.js";import{a as w,i as T,n as E,o as D,r as O}from"./bevels-DJGcmqhU.js";var k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=t((()=>{p(),d(),E(),m(),h(),C(),v(),k=e=>{switch(e){case`menu-bar`:return f`
				padding: 0;
				border-bottom: 1px solid ${y.buttonShadow};
			`;case`status-bar`:return f`
				padding: 2px 0 0;
				justify-content: flex-start;
			`;default:return f`
				padding: 3px 6px;
				${T}
			`}},A=(e,t=!1)=>e===`status-bar`?f`
				min-height: 20px;
				padding: 2px 6px;
				background: ${y.buttonFace};
				${D}
				cursor: default;
			`:e===`menu-bar`?f`
					height: 18px;
					padding: 2px 6px;
					border: 0;
					background: transparent;

					&:active {
						${b}
					}

					${t&&b}
				`:f`
					min-width: 60px;
					height: 23px;
					padding: 3px 12px;
					text-align: center;
					background: ${y.buttonFace};
					${t?O:w}
					${t&&`padding: 4px 11px 2px 13px;`}

				&:active {
						${O}
						padding: 4px 11px 2px 13px;
					}
				`,j=u.nav`
	display: flex;
	box-sizing: border-box;
	align-items: center;
	font-family: ${_};
	font-size: ${g.NORMAL};
	background: ${y.buttonFace};
	color: ${y.buttonText};

	position: sticky;
	top: 0;
	width: 100%;
	z-index: 1000;
	justify-content: space-between;
	${({$variant:e})=>k(e)}
`,M=u.ul`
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
		${T}
		position: absolute;
		top: 100%;
		right: 0;
		width: 100%;
		background: ${y.buttonFace};
		transition:
			max-height 0.3s ease-in-out,
			visibility 0.3s ease-in-out;
		${x}
		visibility: ${({$open:e})=>e?`visible`:`hidden`};
		opacity: ${({$open:e})=>e?`1`:`0`};
		z-index: 999;
		overflow: hidden;
		padding: 4px;
	}
`,N=u.li`
	color: ${y.buttonText};
	font-family: ${_};

	@media (max-width: ${736}px) {
		width: 100%;
		text-align: center;
	}
`,P=u.span`
	display: block;
	box-sizing: border-box;
	font-family: ${_};
	font-size: ${g.NORMAL};
	font-weight: normal;
	line-height: 14px;
	white-space: nowrap;
	color: ${y.buttonText};
	cursor: pointer;
	position: relative;
	transition: none;
	text-shadow: none;
	${({$variant:e})=>A(e)}

	& a {
		color: inherit;
		text-decoration: none;
		font-family: ${_};

		&:active,
		&:visited,
		&:focus {
			color: inherit;
		}

		${S(2)}
	}
`,F=u.button`
	display: none;
	box-sizing: border-box;
	z-index: 1001;
	width: 24px;
	height: 22px;
	margin: 0;
	padding: 0;
	${({$open:e})=>e?O:w}
	/* Three black bars, 12px wide. */
	background: ${y.buttonFace}
		linear-gradient(
			${y.buttonText} 0 2px,
			transparent 2px 4px,
			${y.buttonText} 4px 6px,
			transparent 6px 8px,
			${y.buttonText} 8px 10px
		)
		no-repeat center / 12px 10px;
	cursor: pointer;
	${S(-4)}

	@media (max-width: ${736}px) {
		display: block;
	}

	&:active {
		${O}
	}
`,I=u.div`
	display: flex;
	align-items: center;
	gap: 0.5em;
	margin-right: 1em;
`,L=u.div`
	position: relative;
	display: inline-block;

	@media (max-width: ${736}px) {
		display: block;
	}
`,R=u.button`
	display: block;
	box-sizing: border-box;
	margin: 0;
	border-radius: 0;
	font-family: ${_};
	font-size: ${g.NORMAL};
	font-weight: normal;
	line-height: 14px;
	white-space: nowrap;
	color: ${y.buttonText};
	cursor: pointer;
	position: relative;
	transition: none;
	text-shadow: none;
	${({$variant:e,$isOpen:t})=>A(e,t)}
	${({$variant:e})=>e===`menu-bar`?f`
					&:focus {
						outline: none;
					}
					&:focus-visible {
						${b}
					}
				`:S(-4)}

	@media (max-width: ${736}px) {
		width: 100%;
	}
`,z=u.div`
	position: absolute;
	top: 100%;
	left: 0;
	z-index: 1001;
	box-sizing: border-box;
	${T}
	padding: 2px;
	background: ${y.buttonFace};
	min-width: 120px;
`})))()}var V,H,U,W,G;function K(){return(K=t((()=>{V=e(n()),o(),r(),B(),l(),H=(0,V.forwardRef)(({variant:e=`default`,children:t,className:n,id:r,sx:o,...l},u)=>{let[d,f]=(0,V.useState)(!1),p=`navbar-menu-${(0,V.useId)()}`,m=(0,V.useRef)(null),h=()=>{f(e=>!e)},g=()=>{f(e=>e&&!1)};(0,V.useEffect)(()=>{if(!d)return;let e=e=>{e.key===`Escape`&&f(!1)},t=e=>{m.current&&!m.current.contains(e.target)&&f(!1)};return document.addEventListener(`keydown`,e),document.addEventListener(`mousedown`,t),()=>{document.removeEventListener(`keydown`,e),document.removeEventListener(`mousedown`,t)}},[d]);let _=V.Children.toArray(t).find(e=>e.type===W),v=V.Children.toArray(t).filter(e=>e.type!==W);return c(j,{$variant:e,ref:e=>{m.current=e,typeof u==`function`?u(e):u&&(u.current=e)},id:r,sx:o,className:i(`navbar-root`,n,a),...l,children:[_,v.length>0&&s(F,{type:`button`,onClick:h,className:`navbar-hamburger`,$open:d,$variant:e,"aria-label":`Menu`,"aria-controls":p,"aria-expanded":d}),s(M,{$variant:e,$open:d,className:`navbar-items`,id:p,children:V.Children.map(v,(t,n)=>s(N,{children:(0,V.cloneElement)(t,{_internalVariant:e,_internalOnClick:g})},`navbar-item-${n}`))})]})}),H.displayName=`Navbar`,U=(0,V.forwardRef)(({children:e,className:t,_internalVariant:n=`default`,_internalOnClick:r,onClick:a,id:o,...c},l)=>s(P,{ref:l,id:o,className:i(`navbar-item`,t),$variant:n,...c,onClick:e=>{a?.(e),e.defaultPrevented||r?.()},children:e})),U.displayName=`NavItem`,W=(0,V.forwardRef)(({children:e,id:t,className:n,...r},a)=>{let o=`retro-navbar-logo-${(0,V.useId)()}`;return s(I,{ref:a,id:t??o,className:i(`navbar-logo`,n),...r,children:e})}),W.displayName=`NavLogo`,G=(0,V.forwardRef)(({label:e,children:t,className:n,_internalVariant:r=`default`,_internalOnClick:a,onMouseLeave:o,onBlur:l,onKeyDown:u,...d},f)=>{let[p,m]=(0,V.useState)(!1),h=(0,V.useId)(),g=(0,V.useRef)(null);return c(L,{ref:f,className:i(`nav-menu`,n),...d,onMouseLeave:e=>{o?.(e),e.defaultPrevented||m(!1)},onBlur:e=>{l?.(e),e.defaultPrevented||e.currentTarget.contains(e.relatedTarget)||m(!1)},onKeyDown:e=>{u?.(e),e.defaultPrevented||e.key===`Escape`&&p&&(e.stopPropagation(),e.target!==g.current&&g.current?.focus(),m(!1))},children:[s(R,{ref:g,type:`button`,className:`nav-menu-trigger`,$variant:r,$isOpen:p,"aria-haspopup":`true`,"aria-expanded":p,"aria-controls":p?h:void 0,onClick:()=>m(!p),onMouseEnter:()=>r===`menu-bar`&&m(!0),children:e}),p&&s(z,{id:h,$variant:r,children:t})]})}),G.displayName=`NavMenu`})))()}export{K as a,H as i,W as n,G as r,U as t};