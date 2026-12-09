import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Ch6ambxs.js";import{D as r,E as i,O as a,k as o,n as s,r as c,t as l}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as u,t as d}from"./emotion-styled.browser.esm-CmT20dOv.js";import{a as f,n as p,r as m}from"./fonts-B09Zz13y.js";import{C as h,E as g,T as _,t as v,w as y}from"./colors-TRrPGWVN.js";import{a as b,r as x,t as S}from"./states-lnDFILZy.js";import{i as C,n as w}from"./bevels-D-iL6tW6.js";var T,E,D,O;function k(){return(k=t((()=>{d(),w(),g(),f(),x(),T=u.div`
	position: relative;
	display: inline-block;
	box-sizing: border-box;
	${C}
	/* One pixel of face between the edge and the rows, as in Windows 95. */
	padding: 2px;
	background-color: ${h};
	color: ${v};
	font-family: ${m};
	font-size: ${p.NORMAL};
	min-width: 150px;
`,E=u.ul`
	list-style: none;
	margin: 0;
	padding: 0;
`,D=u.li`
	height: 0;
	margin: 3px 1px;
	padding: 0;
	border: none;
	border-top: 1px solid ${_};
	border-bottom: 1px solid ${y};
`,O=u.li`
	box-sizing: border-box;
	min-height: 17px;
	padding: 2px 16px;
	font-family: ${m};
	font-size: ${p.NORMAL};
	line-height: 13px;
	background-color: transparent;
	color: ${v};
	cursor: default;
	position: relative;

	/* The navy bar is the focus indicator of a menu row. */
	&:focus {
		outline: none;
	}

	&:hover,
	&:active,
	&:focus-visible {
		${b}
	}

	&[aria-disabled='true'] {
		${S}
		cursor: default;

		&:hover,
		&:active,
		&:focus-visible {
			background-color: transparent;
			color: ${_};
		}
	}
`})))()}var A,j,M,N;function P(){return(P=t((()=>{A=e(n()),o(),r(),k(),l(),j=(0,A.forwardRef)(({id:e,sx:t,className:n,children:r,separators:o=!1,onKeyDown:l,...u},d)=>{let f=(0,A.useRef)(null),p=()=>f.current?Array.from(f.current.querySelectorAll(`[role="menuitem"]:not([aria-disabled="true"])`)):[],m=e=>{if(l?.(e),e.defaultPrevented)return;let t=p();if(t.length===0)return;let n=t.findIndex(e=>e===document.activeElement);e.key===`ArrowDown`?(e.preventDefault(),t[n<0?0:(n+1)%t.length]?.focus()):e.key===`ArrowUp`?(e.preventDefault(),t[n<0?t.length-1:(n-1+t.length)%t.length]?.focus()):e.key===`Home`||e.key===`End`?(e.preventDefault(),t[e.key===`Home`?0:t.length-1]?.focus()):(e.key===`Enter`||e.key===` `)&&n>=0&&(e.preventDefault(),t[n].click())},h=A.Children.toArray(r),g=h.findIndex(e=>A.isValidElement(e)&&e.type!==M&&!e.props.disabled);return s(T,{id:e,sx:t,ref:d,role:`menu`,className:i(`menu-root`,`menu-container`,n,a),...u,onKeyDown:m,children:s(E,{ref:f,role:`none`,children:h.map((e,t)=>c(A.Fragment,{children:[A.isValidElement(e)&&e.type!==M?A.cloneElement(e,{tabIndex:t===g?0:-1}):e,o&&t!==h.length-1&&s(D,{role:`separator`,className:`menu-item-divider`})]},t))})})}),j.displayName=`Menu`,M=(0,A.forwardRef)(({className:e,...t},n)=>s(D,{ref:n,role:`separator`,className:i(`menu-item-divider`,e),...t})),M.displayName=`MenuSeparator`,N=(0,A.forwardRef)(({children:e,sx:t,className:n,tabIndex:r=0,disabled:o=!1,onClick:c,onKeyDown:l,...u},d)=>s(O,{ref:d,role:`menuitem`,tabIndex:o?-1:r,"aria-disabled":o||void 0,"data-disabled":o||void 0,className:i(`menu-item`,n,a),sx:t,onClick:o?e=>{e.preventDefault(),e.stopPropagation()}:c,onKeyDown:o?void 0:l,...u,children:e})),N.displayName=`MenuItem`})))()}export{P as i,N as n,M as r,j as t};