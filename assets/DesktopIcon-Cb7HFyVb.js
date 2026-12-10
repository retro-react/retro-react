import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{a as d,n as f,r as p}from"./fonts-B09Zz13y.js";import{a as m,t as h}from"./system-DvI7BH9r.js";import{a as g,r as _,t as v}from"./states-CK0wJDVQ.js";var y,b,x;function S(){return(S=e((()=>{u(),d(),_(),m(),y=l.button`
	display: inline-flex;
	flex-direction: column;
	align-items: center;
	gap: 4px;
	box-sizing: border-box;
	width: 76px;
	margin: 0;
	padding: 2px;
	border: 0;
	border-radius: 0;
	background: transparent;
	/* White on a dark desktop and black on a light one, as in Windows. */
	color: ${h};
	font-family: ${p};
	font-size: ${f.SMALL};
	line-height: 1.2;
	text-align: center;
	cursor: pointer;
	user-select: none;

	&:focus {
		outline: none;
	}

	/* Windows draws the focus rectangle around the label, not the whole icon,
	   so the shared focusVisible() helper does not fit here. */
	&[aria-pressed='true'] .desktopicon-label,
	&:focus-visible .desktopicon-label {
		outline: 1px dotted currentColor;
		outline-offset: -1px;
	}

	&[aria-pressed='true'] .desktopicon-label {
		${g}
	}

	&:disabled {
		cursor: not-allowed;
	}

	&:disabled .desktopicon-label {
		${v}
	}
`,b=l.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 32px;
	height: 32px;
	flex-shrink: 0;
`,x=l.span`
	max-width: 100%;
	padding: 1px 3px;
	overflow-wrap: break-word;
`})))()}var C,w;function T(){return(T=e((()=>{C=t(),a(),n(),S(),c(),w=(0,C.forwardRef)(({className:e,children:t,icon:n,label:a,selected:c,defaultSelected:l=!1,onSelectionChange:u,onOpen:d,sx:f,onClick:p,onDoubleClick:m,onKeyDown:h,onBlur:g,..._},v)=>{let[S,w]=(0,C.useState)(l),T=c??S,E=e=>{e!==T&&(c===void 0&&w(e),u?.(e))};return s(y,{ref:v,type:`button`,sx:f,"aria-pressed":T,className:r(`desktopicon-root`,e,i),..._,onClick:e=>{p?.(e),e.defaultPrevented||(e.currentTarget.focus(),E(!0))},onDoubleClick:e=>{m?.(e),e.defaultPrevented||d?.()},onKeyDown:e=>{h?.(e),e.defaultPrevented||e.key!==`Enter`||(e.preventDefault(),d?.())},onBlur:e=>{g?.(e),e.defaultPrevented||E(!1)},children:[o(b,{className:`desktopicon-image`,"aria-hidden":`true`,children:n}),o(x,{className:`desktopicon-label`,children:a??t})]})}),w.displayName=`DesktopIcon`})))()}export{T as n,w as t};