import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as l,t as u}from"./emotion-styled.browser.esm-CmT20dOv.js";import{n as d,r as f}from"./emotion-react.browser.esm-ButOzGB-.js";import{a as p,n as m,r as h}from"./fonts-B09Zz13y.js";import{C as g,E as _,S as v,T as y,t as b,w as x,x as S}from"./colors-TRrPGWVN.js";import{a as C,n as w,r as T,t as E}from"./states-lnDFILZy.js";import{a as D,i as O,n as k,o as A,r as ee}from"./bevels-D-iL6tW6.js";import{n as te,t as ne}from"./patterns-qS6WADRK.js";var j,M,N,P,F,re,ie,ae,oe,I,L,R,z,B,V,H;function U(){return(U=e((()=>{f(),u(),k(),_(),p(),te(),T(),j=d`
	display: inline-flex;
	align-items: center;
	gap: 4px;
	box-sizing: border-box;
	height: 22px;
	margin: 0;
	padding: 0 4px;
	${D}
	background: ${g};
	color: ${b};
	font-family: ${h};
	font-size: ${m.NORMAL};
	line-height: 1;
	cursor: pointer;
	user-select: none;

	${w(-4)}

	&:disabled {
		${E}
		cursor: not-allowed;
	}
`,M=d`
	${ee}
	padding: 1px 3px 0 5px;
`,N=l.div`
	position: ${({$position:e})=>e};
	${({$position:e})=>e!==`static`&&d`
			left: 0;
			right: 0;
			bottom: 0;
			z-index: 300;
		`}
	display: flex;
	align-items: center;
	gap: 3px;
	box-sizing: border-box;
	min-height: 28px;
	padding: 2px;
	/* Only the top edge of the taskbar is on screen. */
	border: 0;
	border-top: 1px solid #dfdfdf;
	box-shadow: inset 0 1px 0 ${x};
	background: ${g};
	color: ${b};
	font-family: ${h};
	font-size: ${m.NORMAL};
	user-select: none;
`,P=l.button`
	${j}
	flex-shrink: 0;
	font-weight: bold;

	&:active:not(:disabled),
	&[aria-expanded='true'] {
		${M}
	}
`,F=l.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 16px;
	height: 16px;
	flex-shrink: 0;
`,re=l.div`
	position: relative;
	display: inline-flex;
	flex-shrink: 0;
`,ie=l.div`
	position: absolute;
	left: 0;
	bottom: 100%;
	/* Rests on the top edge of the taskbar. */
	margin-bottom: 3px;
	display: flex;
	box-sizing: border-box;
	min-width: 180px;
	padding: 2px;
	${O}
	background: ${g};
	color: ${b};
	font-family: ${h};
	font-size: ${m.NORMAL};
	z-index: 1;
`,ae=l.div`
	display: flex;
	align-items: center;
	flex-shrink: 0;
	box-sizing: border-box;
	width: 21px;
	padding: 4px 0;
	background: ${v};
	color: ${S};
	font-size: ${m.LARGE};
	font-weight: bold;
	line-height: 21px;
	white-space: nowrap;
	/* Reads bottom to top, starting at the bottom edge. */
	writing-mode: vertical-rl;
	transform: rotate(180deg);
`,oe=l.ul`
	flex: 1;
	min-width: 0;
	margin: 0;
	padding: 0;
	list-style: none;

	&:focus {
		outline: none;
	}
`,I=l.li`
	display: flex;
	align-items: center;
	gap: 8px;
	box-sizing: border-box;
	min-height: 36px;
	padding: 2px 24px 2px 6px;
	color: ${b};
	white-space: nowrap;
	cursor: default;

	/* The navy bar is the focus indicator of a menu row. */
	&:focus {
		outline: none;
	}

	&:hover,
	&:focus {
		${C}
	}

	&[aria-disabled='true'] {
		${E}
		background-color: transparent;
		cursor: default;
	}
`,L=l.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 32px;
	height: 32px;
	flex-shrink: 0;
`,R=l.li`
	height: 0;
	margin: 3px 1px;
	border-top: 1px solid ${y};
	border-bottom: 1px solid ${x};
`,z=l.button`
	${j}
	flex: 0 1 160px;
	min-width: 0;
	text-align: left;

	&:active:not(:disabled) {
		${M}
	}

	&[aria-pressed='true'] {
		${M}
		background-image: ${ne};
		font-weight: bold;
	}
`,B=l.span`
	flex: 1;
	min-width: 0;
	overflow: hidden;
	white-space: nowrap;
	text-overflow: ellipsis;
	/* Keeps descenders inside the clipped box. */
	line-height: 1.3;
`,V=l.div`
	display: flex;
	align-items: center;
	gap: 4px;
	flex-shrink: 0;
	box-sizing: border-box;
	height: 22px;
	margin-left: auto;
	padding: 0 8px;
	${A}
	background: ${g};
`,H=l.time`
	font-family: ${h};
	font-size: ${m.NORMAL};
	color: ${b};
	white-space: nowrap;
`})))()}var W,G,K,q,J,Y,X,Z,Q,se,$;function ce(){return(ce=e((()=>{W=t(),a(),n(),U(),c(),G=(0,W.forwardRef)(({className:e,children:t,position:n=`fixed`,sx:a,...s},c)=>o(N,{ref:c,sx:a,$position:n,className:r(`taskbar-root`,e,i),...s,children:t})),G.displayName=`Taskbar`,K=(0,W.forwardRef)(({className:e,children:t=`Start`,icon:n,sx:a,...c},l)=>s(P,{ref:l,type:`button`,sx:a,className:r(`startbutton-root`,e,i),...c,children:[n&&o(F,{className:`startbutton-icon`,"aria-hidden":`true`,children:n}),t]})),K.displayName=`StartButton`,q=(0,W.createContext)(null),J=(0,W.forwardRef)(({className:e,children:t,label:n=`Start`,icon:a,banner:c,open:l,defaultOpen:u=!1,onOpenChange:d,sx:f,onKeyDown:p,...m},h)=>{let g=(0,W.useId)(),_=`${g}-button`,v=`${g}-menu`,[y,b]=(0,W.useState)(u),x=l??y,S=(0,W.useRef)(null),C=(0,W.useRef)(null),w=(0,W.useRef)(null),T=(0,W.useRef)(null),E=e=>{l===void 0&&b(e),d?.(e)},D=(0,W.useRef)(E);D.current=E;let O=()=>Array.from(w.current?.querySelectorAll(`[role="menuitem"]:not([aria-disabled="true"])`)??[]),k=()=>{E(!1),C.current?.focus()};(0,W.useEffect)(()=>{if(!x)return;let e=T.current;if(T.current=null,e===`menu`)w.current?.focus();else if(e){let t=O();t[e===`first`?0:t.length-1]?.focus()}},[x]),(0,W.useEffect)(()=>{if(!x)return;let e=e=>{S.current?.contains(e.target)||D.current(!1)};return document.addEventListener(`mousedown`,e),()=>document.removeEventListener(`mousedown`,e)},[x]);let A=e=>{if(p?.(e),e.defaultPrevented)return;if(!x){e.target===C.current&&(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(e.preventDefault(),T.current=e.key===`ArrowUp`?`last`:`first`,E(!0));return}let t=O(),n=t.indexOf(document.activeElement),r=t.length-1;switch(e.key){case`Escape`:e.preventDefault(),e.stopPropagation(),k();break;case`Tab`:k();break;case`ArrowDown`:e.preventDefault(),t[n>=r?0:n+1]?.focus();break;case`ArrowUp`:e.preventDefault(),t[n<=0?r:n-1]?.focus();break;case`Home`:e.preventDefault(),t[0]?.focus();break;case`End`:e.preventDefault(),t[r]?.focus();break;case`Enter`:case` `:n>=0&&(e.preventDefault(),t[n].click())}};return s(re,{ref:e=>{S.current=e,typeof h==`function`?h(e):h&&(h.current=e)},sx:f,"data-state":x?`open`:`closed`,className:r(`startmenu-root`,e,i),...m,onKeyDown:A,children:[o(K,{ref:C,id:_,icon:a,"aria-haspopup":`menu`,"aria-expanded":x,"aria-controls":x?v:void 0,onClick:e=>{T.current=e.detail===0?`first`:`menu`,E(!x)},children:n}),x&&s(ie,{className:`startmenu-popup`,children:[c&&o(ae,{className:`startmenu-banner`,"aria-hidden":`true`,children:c}),o(oe,{ref:w,id:v,role:`menu`,"aria-labelledby":_,tabIndex:-1,className:`startmenu-list`,children:o(q.Provider,{value:k,children:t})})]})]})}),J.displayName=`StartMenu`,Y=(0,W.forwardRef)(({className:e,children:t,icon:n,disabled:a=!1,sx:c,onClick:l,onMouseEnter:u,...d},f)=>{let p=(0,W.useContext)(q);return s(I,{ref:f,sx:c,role:`menuitem`,tabIndex:-1,"aria-disabled":a||void 0,className:r(`startmenuitem-root`,e,i),...d,onClick:e=>{a||(l?.(e),e.defaultPrevented||p?.())},onMouseEnter:e=>{u?.(e),!e.defaultPrevented&&!a&&e.currentTarget.focus()},children:[o(L,{className:`startmenuitem-icon`,"aria-hidden":`true`,children:n}),t]})}),Y.displayName=`StartMenuItem`,X=(0,W.forwardRef)(({className:e,sx:t,...n},a)=>o(R,{ref:a,sx:t,role:`separator`,className:r(`startmenuseparator-root`,e,i),...n})),X.displayName=`StartMenuSeparator`,Z=(0,W.forwardRef)(({className:e,children:t,active:n=!1,icon:a,sx:c,...l},u)=>s(z,{ref:u,type:`button`,sx:c,"aria-pressed":n,className:r(`taskbarbutton-root`,e,i),...l,children:[a&&o(F,{className:`taskbarbutton-icon`,"aria-hidden":`true`,children:a}),o(B,{className:`taskbarbutton-label`,children:t})]})),Z.displayName=`TaskbarButton`,Q=(0,W.forwardRef)(({className:e,children:t,sx:n,...a},s)=>o(V,{ref:s,sx:n,className:r(`taskbartray-root`,e,i),...a,children:t})),Q.displayName=`TaskbarTray`,se=e=>e.toLocaleTimeString([],{hour:`numeric`,minute:`2-digit`}),$=(0,W.forwardRef)(({className:e,date:t,format:n=se,sx:a,...s},c)=>{let[l,u]=(0,W.useState)(null),d=t===void 0;(0,W.useEffect)(()=>{if(!d)return;let e,t=()=>{u(new Date),e=setTimeout(t,6e4-Date.now()%6e4)};return t(),()=>clearTimeout(e)},[d]);let f=t??l,p=f&&!Number.isNaN(f.getTime())?f:null;return o(H,{ref:c,sx:a,dateTime:p?.toISOString(),className:r(`taskbarclock-root`,e,i),...s,children:p?n(p):`\xA0`})}),$.displayName=`TaskbarClock`})))()}export{G as a,Q as c,X as i,ce as l,J as n,Z as o,Y as r,$ as s,K as t};