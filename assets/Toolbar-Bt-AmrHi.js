import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{D as n,E as r,O as i,k as a,n as o,t as s}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as c,t as l}from"./emotion-styled.browser.esm-CmT20dOv.js";import{a as u,n as d,r as f}from"./fonts-B09Zz13y.js";import{C as p,E as m,T as h,t as g,w as _}from"./colors-TRrPGWVN.js";import{n as v,r as y,t as b}from"./states-lnDFILZy.js";import{n as x,t as S}from"./patterns-qS6WADRK.js";var C,w,T,E;function D(){return(D=e((()=>{l(),m(),u(),x(),y(),C={small:[`22px`,`20px`],medium:[`24px`,`22px`],large:[`40px`,`38px`]},w=c.div`
	--toolbar-button-size: ${({$size:e})=>C[e][0]};
	--toolbar-button-height: ${({$size:e})=>C[e][1]};
	display: flex;
	align-items: center;
	flex-wrap: wrap;
	gap: 0;
	box-sizing: border-box;
	padding: 2px;
	background: ${p};
	color: ${g};
	font-family: ${f};
	font-size: ${d.NORMAL};
	user-select: none;
`,T=c.button`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: 4px;
	box-sizing: border-box;
	min-width: var(--toolbar-button-size, 24px);
	height: var(--toolbar-button-height, 22px);
	margin: 0;
	padding: 2px 3px;
	/* Flat until hovered: the edge only swaps in its colours. */
	border: 1px solid transparent;
	border-radius: 0;
	background: transparent;
	color: ${g};
	font-family: ${f};
	font-size: ${d.NORMAL};
	line-height: 1;
	cursor: pointer;

	${v(-3)}

	/* The thin one-line edge of a flat toolbar button. */
	&:hover:not(:disabled),
	&:focus-visible {
		border-color: ${_} ${h}
			${h} ${_};
	}

	&:active:not(:disabled),
	&[aria-pressed='true'] {
		border-color: ${h} ${_}
			${_} ${h};
		padding: 3px 2px 1px 4px;
	}

	/* A button that stays down is filled with the white and grey dither. */
	&[aria-pressed='true']:not(:hover):not(:active) {
		background-image: ${S};
	}

	&:disabled {
		${b}
		cursor: not-allowed;
	}
`,E=c.div`
	align-self: stretch;
	width: 0;
	margin: 2px 3px;
	border-left: 1px solid ${h};
	border-right: 1px solid ${_};
`})))()}var O,k,A,j,M;function N(){return(N=e((()=>{O=t(),a(),n(),D(),s(),k=`button:not(:disabled)`,A=(0,O.forwardRef)(({className:e,children:t,size:n=`medium`,sx:a,onKeyDown:s,onFocus:c,...l},u)=>{let d=(0,O.useRef)(null),f=()=>Array.from(d.current?.querySelectorAll(k)??[]),p=e=>{f().forEach(t=>{t.tabIndex=t===e?0:-1})},m=()=>{let e=f();p(e.find(e=>e.tabIndex===0)??e[0])};(0,O.useEffect)(m),(0,O.useEffect)(()=>{let e=d.current;if(!e||typeof MutationObserver>`u`)return;let t=new MutationObserver(m);return t.observe(e,{subtree:!0,childList:!0,attributeFilter:[`disabled`]}),()=>t.disconnect()},[]);let h=e=>{if(s?.(e),e.defaultPrevented)return;let t=f(),n=t.indexOf(document.activeElement);if(n<0)return;let r=t.length-1,i;switch(e.key){case`ArrowRight`:i=n===r?0:n+1;break;case`ArrowLeft`:i=n===0?r:n-1;break;case`Home`:i=0;break;case`End`:i=r;break;default:return}e.preventDefault(),t[i].focus()};return o(w,{ref:e=>{d.current=e,typeof u==`function`?u(e):u&&(u.current=e)},sx:a,role:`toolbar`,$size:n,className:r(`toolbar-root`,e,i),...l,onKeyDown:h,onFocus:e=>{c?.(e),e.target.matches(k)&&p(e.target)},children:t})}),A.displayName=`Toolbar`,j=(0,O.forwardRef)(({className:e,children:t,active:n,sx:a,...s},c)=>o(T,{ref:c,type:`button`,sx:a,"aria-pressed":n,className:r(`toolbarbutton-root`,e,i),...s,children:t})),j.displayName=`ToolbarButton`,M=(0,O.forwardRef)(({className:e,sx:t,...n},a)=>o(E,{ref:a,sx:t,role:`separator`,"aria-orientation":`vertical`,className:r(`toolbarseparator-root`,e,i),...n})),M.displayName=`ToolbarSeparator`})))()}export{N as i,j as n,M as r,A as t};