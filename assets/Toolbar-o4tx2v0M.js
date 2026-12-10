import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,t as s}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as c,t as l}from"./emotion-styled.browser.esm-Clpgacgy.js";import{a as u,n as d,r as f}from"./fonts-B09Zz13y.js";import{a as p,r as m}from"./system-DvI7BH9r.js";import{n as h,r as g,t as _}from"./states-CK0wJDVQ.js";import{n as v,t as y}from"./patterns-BsFECDg7.js";var b,x,S,C;function w(){return(w=e((()=>{l(),u(),v(),g(),p(),b={small:[`22px`,`20px`],medium:[`24px`,`22px`],large:[`40px`,`38px`]},x=c.div`
	--toolbar-button-size: ${({$size:e})=>b[e][0]};
	--toolbar-button-height: ${({$size:e})=>b[e][1]};
	display: flex;
	align-items: center;
	flex-wrap: wrap;
	gap: 0;
	box-sizing: border-box;
	padding: 2px;
	background: ${m.buttonFace};
	color: ${m.buttonText};
	font-family: ${f};
	font-size: ${d.NORMAL};
	user-select: none;
`,S=c.button`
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
	color: ${m.buttonText};
	font-family: ${f};
	font-size: ${d.NORMAL};
	line-height: 1;
	cursor: pointer;

	${h(-3)}

	/* The thin one-line edge of a flat toolbar button. */
	&:hover:not(:disabled),
	&:focus-visible {
		border-color: ${m.buttonHighlight} ${m.buttonShadow} ${m.buttonShadow}
			${m.buttonHighlight};
	}

	&:active:not(:disabled),
	&[aria-pressed='true'] {
		border-color: ${m.buttonShadow} ${m.buttonHighlight}
			${m.buttonHighlight} ${m.buttonShadow};
		padding: 3px 2px 1px 4px;
	}

	/* A button that stays down is filled with the white and grey dither. */
	&[aria-pressed='true']:not(:hover):not(:active) {
		background-image: ${y};
	}

	&:disabled {
		${_}
		cursor: not-allowed;
	}
`,C=c.div`
	align-self: stretch;
	width: 0;
	margin: 2px 3px;
	border-left: 1px solid ${m.buttonShadow};
	border-right: 1px solid ${m.buttonHighlight};
`})))()}var T,E,D,O,k;function A(){return(A=e((()=>{T=t(),a(),n(),w(),s(),E=`button:not(:disabled)`,D=(0,T.forwardRef)(({className:e,children:t,size:n=`medium`,sx:a,onKeyDown:s,onFocus:c,...l},u)=>{let d=(0,T.useRef)(null),f=()=>Array.from(d.current?.querySelectorAll(E)??[]),p=e=>{f().forEach(t=>{t.tabIndex=t===e?0:-1})},m=()=>{let e=f();p(e.find(e=>e.tabIndex===0)??e[0])};(0,T.useEffect)(m),(0,T.useEffect)(()=>{let e=d.current;if(!e||typeof MutationObserver>`u`)return;let t=new MutationObserver(m);return t.observe(e,{subtree:!0,childList:!0,attributeFilter:[`disabled`]}),()=>t.disconnect()},[]);let h=e=>{if(s?.(e),e.defaultPrevented)return;let t=f(),n=t.indexOf(document.activeElement);if(n<0)return;let r=t.length-1,i;switch(e.key){case`ArrowRight`:i=n===r?0:n+1;break;case`ArrowLeft`:i=n===0?r:n-1;break;case`Home`:i=0;break;case`End`:i=r;break;default:return}e.preventDefault(),t[i].focus()};return o(x,{ref:e=>{d.current=e,typeof u==`function`?u(e):u&&(u.current=e)},sx:a,role:`toolbar`,$size:n,className:r(`toolbar-root`,e,i),...l,onKeyDown:h,onFocus:e=>{c?.(e),e.target.matches(E)&&p(e.target)},children:t})}),D.displayName=`Toolbar`,O=(0,T.forwardRef)(({className:e,children:t,active:n,sx:a,...s},c)=>o(S,{ref:c,type:`button`,sx:a,"aria-pressed":n,className:r(`toolbarbutton-root`,e,i),...s,children:t})),O.displayName=`ToolbarButton`,k=(0,T.forwardRef)(({className:e,sx:t,...n},a)=>o(C,{ref:a,sx:t,role:`separator`,"aria-orientation":`vertical`,className:r(`toolbarseparator-root`,e,i),...n})),k.displayName=`ToolbarSeparator`})))()}export{A as i,O as n,k as r,D as t};