import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t,n,t as r}from"./iframe-Dh0sGHMO.js";import{D as i,E as a,O as o,k as s,n as c,r as l,t as u}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as d,t as f}from"./emotion-styled.browser.esm-Clpgacgy.js";import{n as p,r as m}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as h,n as g,r as _}from"./fonts-B09Zz13y.js";import"./theme-ui-jsx-runtime.browser.esm-D4qjGOaI.js";import{a as v,r as y}from"./system-DvI7BH9r.js";import{a as b,n as x,r as S,t as C}from"./states-CK0wJDVQ.js";import{a as w,i as T,n as E,o as D,r as O}from"./bevels-DJGcmqhU.js";import{n as k,t as A}from"./patterns-BsFECDg7.js";import{_ as ee,a as j,d as te,f as ne,h as re,i as ie,l as ae,o as oe,p as se,s as ce,u as le}from"./Menu-D3RJeU1e.js";var M,N,P,F,I,L,R,z,B,V,H,U,ue,de,fe,pe,me;function he(){return(he=e((()=>{m(),f(),E(),h(),k(),S(),v(),se(),M=p`
	display: inline-flex;
	align-items: center;
	gap: 4px;
	box-sizing: border-box;
	height: 22px;
	margin: 0;
	padding: 0 4px;
	${w}
	background: ${y.buttonFace};
	color: ${y.buttonText};
	font-family: ${_};
	font-size: ${g.NORMAL};
	line-height: 1;
	cursor: pointer;
	user-select: none;

	${x(-4)}

	&:disabled {
		${C}
		cursor: not-allowed;
	}
`,N=p`
	${O}
	padding: 1px 3px 0 5px;
`,P=d.div`
	position: ${({$position:e})=>e};
	${({$position:e})=>e!==`static`&&p`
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
	border-top: 1px solid ${y.buttonLight};
	box-shadow: inset 0 1px 0 ${y.buttonHighlight};
	background: ${y.buttonFace};
	color: ${y.buttonText};
	font-family: ${_};
	font-size: ${g.NORMAL};
	user-select: none;
`,F=d.button`
	${M}
	flex-shrink: 0;
	font-weight: bold;

	&:active:not(:disabled),
	&[aria-expanded='true'] {
		${N}
	}
`,I=d.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 16px;
	height: 16px;
	flex-shrink: 0;
`,L=d.div`
	position: relative;
	display: inline-flex;
	flex-shrink: 0;
`,R=d.div`
	position: absolute;
	left: 0;
	bottom: 100%;
	/* Rests on the top edge of the taskbar. */
	margin-bottom: 3px;
	display: flex;
	box-sizing: border-box;
	min-width: 180px;
	padding: 2px;
	${T}
	background: ${y.menu};
	color: ${y.menuText};
	font-family: ${_};
	font-size: ${g.NORMAL};
	z-index: 1;
`,z=d.div`
	display: flex;
	align-items: center;
	flex-shrink: 0;
	box-sizing: border-box;
	width: 21px;
	padding: 4px 0;
	background: ${y.activeTitle};
	color: ${y.activeTitleText};
	font-size: ${g.LARGE};
	font-weight: bold;
	line-height: 21px;
	white-space: nowrap;
	/* Reads bottom to top, starting at the bottom edge. */
	writing-mode: vertical-rl;
	transform: rotate(180deg);
`,B=d.ul`
	flex: 1;
	min-width: 0;
	margin: 0;
	padding: 0;
	list-style: none;

	&:focus {
		outline: none;
	}
`,V=d.li`
	position: relative;
	display: flex;
	align-items: center;
	gap: 8px;
	box-sizing: border-box;
	min-height: 36px;
	padding: 2px 24px 2px 6px;
	color: ${y.menuText};
	white-space: nowrap;
	cursor: default;

	/* The navy bar is the focus indicator of a menu row. */
	&:focus {
		outline: none;
	}

	&:hover,
	&:focus,
	&[aria-expanded='true'] {
		${b}
	}

	&[aria-disabled='true'] {
		${C}
		background-color: transparent;
		cursor: default;
	}
`,H=d(ce)`
	right: 8px;
`,U=d.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 32px;
	height: 32px;
	flex-shrink: 0;
`,ue=d.li`
	height: 0;
	margin: 3px 1px;
	border-top: 1px solid ${y.buttonShadow};
	border-bottom: 1px solid ${y.buttonHighlight};
`,de=d.button`
	${M}
	flex: 0 1 160px;
	min-width: 0;
	text-align: left;

	&:active:not(:disabled) {
		${N}
	}

	&[aria-pressed='true'] {
		${N}
		background-image: ${A};
		font-weight: bold;
	}
`,fe=d.span`
	flex: 1;
	min-width: 0;
	overflow: hidden;
	white-space: nowrap;
	text-overflow: ellipsis;
	/* Keeps descenders inside the clipped box. */
	line-height: 1.3;
`,pe=d.div`
	display: flex;
	align-items: center;
	gap: 4px;
	flex-shrink: 0;
	box-sizing: border-box;
	height: 22px;
	margin-left: auto;
	padding: 0 8px;
	${D}
	background: ${y.buttonFace};
`,me=d.time`
	font-family: ${_};
	font-size: ${g.NORMAL};
	color: ${y.buttonText};
	white-space: nowrap;
`})))()}var W,G,K,q,J,Y,X,Z,Q,ge,$;function _e(){return(_e=e((()=>{W=t(),s(),i(),ie(),se(),he(),n(),u(),G=(0,W.forwardRef)(({className:e,children:t,position:n=`fixed`,sx:r,...i},s)=>c(P,{ref:s,sx:r,$position:n,className:a(`taskbar-root`,e,o),...i,children:t})),G.displayName=`Taskbar`,K=(0,W.forwardRef)(({className:e,children:t=`Start`,icon:n,sx:r,...i},s)=>l(F,{ref:s,type:`button`,sx:r,className:a(`startbutton-root`,e,o),...i,children:[n&&c(I,{className:`startbutton-icon`,"aria-hidden":`true`,children:n}),t]})),K.displayName=`StartButton`,q=(0,W.createContext)(null),J=(0,W.forwardRef)(({className:e,children:t,label:n=`Start`,icon:r,banner:i,open:s,defaultOpen:u=!1,onOpenChange:d,sx:f,onKeyDown:p,...m},h)=>{let g=(0,W.useId)(),_=`${g}-button`,v=`${g}-menu`,[y,b]=(0,W.useState)(u),x=s??y,S=(0,W.useRef)(null),C=(0,W.useRef)(null),w=(0,W.useRef)(null),T=ee(),E=(0,W.useRef)(null),D=(0,W.useRef)(x),O=e=>{s===void 0&&b(e),d?.(e)},k=(0,W.useRef)(O);k.current=O;let A=()=>te(w.current),j=()=>{O(!1),C.current?.focus()};(0,W.useEffect)(()=>{let e=x&&!D.current;if(D.current=x,!x)return;let t=E.current??(e?`first`:null);if(E.current=null,t===`menu`)w.current?.focus();else if(t){let e=A();e[t===`first`?0:e.length-1]?.focus()}},[x]),(0,W.useEffect)(()=>{if(!x)return;let e=e=>{S.current?.contains(e.target)||k.current(!1)};return document.addEventListener(`mousedown`,e),()=>document.removeEventListener(`mousedown`,e)},[x]);let ie=e=>{if(p?.(e),!e.defaultPrevented){if(!x)e.target===C.current&&(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(e.preventDefault(),E.current=e.key===`ArrowUp`?`last`:`first`,O(!0));else switch(e.key){case`Escape`:e.preventDefault(),e.stopPropagation(),j();break;case`Tab`:j();break;default:ne(e,w.current,null,T)}}};return l(L,{ref:re(S,h),sx:f,"data-state":x?`open`:`closed`,className:a(`startmenu-root`,e,o),...m,onKeyDown:ie,children:[c(K,{ref:C,id:_,icon:r,"aria-haspopup":`menu`,"aria-expanded":x,"aria-controls":x?v:void 0,onClick:e=>{E.current=e.detail===0?`first`:`menu`,O(!x)},children:n}),x&&l(R,{className:`startmenu-popup`,children:[i&&c(z,{className:`startmenu-banner`,"aria-hidden":`true`,children:i}),c(B,{ref:w,id:v,role:`menu`,"aria-labelledby":_,tabIndex:-1,className:`startmenu-list`,onClick:e=>{let t=le(e);t&&!e.defaultPrevented&&!t.classList.contains(`startmenuitem-root`)&&j()},children:c(ae.Provider,{value:T,children:c(q.Provider,{value:j,children:t})})}),c(oe,{container:w,to:C})]})]})}),J.displayName=`StartMenu`,Y=(0,W.forwardRef)(({className:e,children:t,id:n,icon:i,disabled:s=!1,submenu:u,sx:d,onClick:f,onMouseEnter:p,onMouseLeave:m,...h},g)=>{let _=(0,W.useContext)(q),v=j({id:n,submenu:u,disabled:s});return l(r.Fragment,{children:[l(V,{ref:re(v.anchorRef,g),id:v.itemId,sx:d,role:`menuitem`,tabIndex:-1,...v.ariaProps,"aria-disabled":s||void 0,className:a(`startmenuitem-root`,e,o),...h,onClick:e=>{s||(f?.(e),e.defaultPrevented||(v.hasSubmenu?v.openSubmenu(e):_?.()))},onMouseEnter:e=>{p?.(e),e.defaultPrevented||(v.onMouseEnter(),s||e.currentTarget.focus())},onMouseLeave:e=>{m?.(e),v.onMouseLeave()},children:[c(U,{className:`startmenuitem-icon`,"aria-hidden":`true`,children:i}),t,v.hasSubmenu&&c(H,{shape:`arrow`,disabled:s})]}),v.submenuElement]})}),Y.displayName=`StartMenuItem`,X=(0,W.forwardRef)(({className:e,sx:t,...n},r)=>c(ue,{ref:r,sx:t,role:`separator`,className:a(`startmenuseparator-root`,e,o),...n})),X.displayName=`StartMenuSeparator`,Z=(0,W.forwardRef)(({className:e,children:t,active:n=!1,icon:r,sx:i,...s},u)=>l(de,{ref:u,type:`button`,sx:i,"aria-pressed":n,className:a(`taskbarbutton-root`,e,o),...s,children:[r&&c(I,{className:`taskbarbutton-icon`,"aria-hidden":`true`,children:r}),c(fe,{className:`taskbarbutton-label`,children:t})]})),Z.displayName=`TaskbarButton`,Q=(0,W.forwardRef)(({className:e,children:t,sx:n,...r},i)=>c(pe,{ref:i,sx:n,className:a(`taskbartray-root`,e,o),...r,children:t})),Q.displayName=`TaskbarTray`,ge=e=>e.toLocaleTimeString([],{hour:`numeric`,minute:`2-digit`}),$=(0,W.forwardRef)(({className:e,date:t,format:n=ge,sx:r,...i},s)=>{let[l,u]=(0,W.useState)(null),d=t===void 0;(0,W.useEffect)(()=>{if(!d)return;let e,t=()=>{u(new Date),e=setTimeout(t,6e4-Date.now()%6e4)};return t(),()=>clearTimeout(e)},[d]);let f=t??l,p=f&&!Number.isNaN(f.getTime())?f:null;return c(me,{ref:s,sx:r,dateTime:p?.toISOString(),className:a(`taskbarclock-root`,e,o),...i,children:p?n(p):`\xA0`})}),$.displayName=`TaskbarClock`})))()}export{G as a,Q as c,X as i,_e as l,J as n,Z as o,Y as r,$ as s,K as t};