import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n,n as r,t as i}from"./iframe-Dh0sGHMO.js";import{t as a}from"./jsx-runtime-DclU3Yl9.js";import{D as o,E as s,O as c,k as l,n as u,r as d,t as f}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as p,t as m}from"./emotion-styled.browser.esm-Clpgacgy.js";import{a as h,n as g,r as _}from"./fonts-B09Zz13y.js";import"./theme-ui-jsx-runtime.browser.esm-D4qjGOaI.js";import{a as v,n as ee,r as y}from"./system-DvI7BH9r.js";import{a as te,r as ne,t as b}from"./states-CK0wJDVQ.js";import{i as x,n as S}from"./bevels-DJGcmqhU.js";var C,w,T,E,D,O,re,k,A,j,M,N,P,ie,F,I,L,ae,R,oe,z,B;function V(){return(V=t((()=>{m(),C=e(n()),v(),w=a(),T=typeof window>`u`?C.useEffect:C.useLayoutEffect,E=`[role="menu"]`,D=`[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]`,O=e=>e?Array.from(e.querySelectorAll(D)).filter(t=>t.getAttribute(`aria-disabled`)!==`true`&&t.closest(`[role="menu"]`)===e):[],re=e=>{let t=e.target.closest(D);return!t||!e.currentTarget.contains(t)||t.getAttribute(`aria-disabled`)===`true`||t.hasAttribute(`aria-haspopup`)?null:t},k=(...e)=>t=>{for(let n of e)typeof n==`function`?n(t):n&&(n.current=t)},A=(0,C.createContext)(null),j=(0,C.createContext)(null),M=(e=!1)=>{let[t,n]=(0,C.useState)(null),r=(0,C.useRef)(0),i=(0,C.useRef)(null);i.current=t?.id??null;let a=(0,C.useRef)(void 0);return(0,C.useEffect)(()=>()=>clearTimeout(a.current),[]),(0,C.useMemo)(()=>{let o=()=>clearTimeout(a.current),s=(e,t=!1)=>{o(),n(e===null?null:{id:e,focus:t,request:++r.current})};return{openId:t?.id??null,focusFirst:t?.focus??!1,focusRequest:t?.request??0,gutter:e,open:s,cancelHover:o,hover:e=>{o(),e!==i.current&&(a.current=setTimeout(()=>s(e),300))}}},[t,e])},N=({container:e,to:t})=>(T(()=>{let n=e.current;return()=>{n?.contains(document.activeElement)&&t.current?.focus()}},[]),null),P=e=>e instanceof HTMLElement&&(e.isContentEditable||e.matches(`input, textarea, select, [role="textbox"]`)),ie=e=>e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.metaKey&&!e.altKey,F=(e,t,n,r)=>{if(!t)return;let i=e.target.closest(E);if(i&&i!==t)return;let a=O(t),o=a.indexOf(document.activeElement),s=t=>{e.preventDefault(),a[t]?.focus(),r?.openId&&r.open(null)},c=a.length-1;switch(e.key){case`ArrowDown`:a.length&&s(o<0||o>=c?0:o+1);return;case`ArrowUp`:a.length&&s(o<=0?c:o-1);return;case`Home`:case`End`:a.length&&s(e.key===`Home`?0:c);return;case`Enter`:case` `:o>=0&&(e.preventDefault(),a[o].click());return;case`ArrowRight`:o>=0&&a[o].hasAttribute(`aria-haspopup`)&&(e.preventDefault(),a[o].click());return;case`ArrowLeft`:case`Escape`:n&&(e.preventDefault(),e.stopPropagation(),n());return}if(!ie(e)||P(e.target))return;let l=e.key.toLowerCase(),u=a.filter(e=>e.dataset.mnemonic===l);if(u.length===1){e.preventDefault(),u[0].focus(),u[0].click();return}let d=u.length?u:a.filter(e=>(e.textContent??``).trim().toLowerCase().startsWith(l));d.length&&s(a.indexOf(d.find(e=>a.indexOf(e)>o)??d[0]))},I=(e,t)=>{if(typeof e!=`string`||!t)return e;let n=e.indexOf(t),r=n>=0?n:e.toLowerCase().indexOf(t.toLowerCase());return r<0?e:(0,w.jsxs)(w.Fragment,{children:[e.slice(0,r),(0,w.jsx)(L,{className:`menu-mnemonic`,children:e[r]}),e.slice(r+1)]})},L=p.span`
	text-decoration: underline;
`,ae=(e,t,n)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${e}' height='${t}' shape-rendering='crispEdges'><path d='${n}'/></svg>`)}")`,R={check:[7,7,`M7 0H6v1H5v1H4v1H3v1H2V3H1V2H0v3h1v1h1v1h1V6h1V5h1V4h1V3h1V0z`],bullet:[6,7,`M1 0h4v1h1v4H5v1H1V5H0V1h1z`],arrow:[4,7,`M0 0h1v7H0zM1 1h1v5H1zM2 2h1v3H2zM3 3h1v1H3z`]},oe=p.span`
	position: absolute;
	top: 0;
	bottom: 0;
	display: flex;
	align-items: center;
	pointer-events: none;
	/* Embossed like disabled text. A filter on the masked element itself
	   would be masked away, so it sits on this wrapper. */
	filter: ${({$disabled:e})=>e?`drop-shadow(1px 1px 0 ${ee})`:`none`};
`,z=p.span`
	display: block;
	width: ${({$shape:e})=>R[e][0]}px;
	height: ${({$shape:e})=>R[e][1]}px;
	background-color: currentColor;
	mask: ${({$shape:e})=>{let[t,n,r]=R[e];return ae(t,n,r)}}
		no-repeat;
	forced-color-adjust: none;
`,B=({shape:e,disabled:t=!1,className:n,style:r})=>(0,w.jsx)(oe,{"aria-hidden":`true`,className:n,style:r,$disabled:t,children:(0,w.jsx)(z,{$shape:e})})})))()}var H,U,W,G,K,se,ce,le,ue,de;function fe(){return(fe=t((()=>{m(),S(),h(),ne(),v(),V(),H=p.div`
	position: relative;
	display: inline-block;
	box-sizing: border-box;
	${x}
	/* One pixel of face between the edge and the rows, as in Windows 95. */
	padding: 2px;
	background-color: ${y.menu};
	color: ${y.menuText};
	font-family: ${_};
	font-size: ${g.NORMAL};
	min-width: 150px;
`,U=p.ul`
	list-style: none;
	margin: 0;
	padding: 0;
`,W=p.li`
	height: 0;
	margin: 3px 1px;
	padding: 0;
	border: none;
	border-top: 1px solid ${y.buttonShadow};
	border-bottom: 1px solid ${y.buttonHighlight};
`,G=p.li`
	box-sizing: border-box;
	min-height: 17px;
	padding: 2px 16px;
	${({$extended:e})=>e&&`
		display: flex;
		align-items: center;
	`}
	/* A menu with icons leaves a 16px column for them. */
	${({$gutter:e})=>e&&`
		min-height: 20px;
		padding-left: 24px;
	`}
	font-family: ${_};
	font-size: ${g.NORMAL};
	line-height: 13px;
	background-color: transparent;
	color: ${y.menuText};
	cursor: default;
	position: relative;

	/* The navy bar is the focus indicator of a menu row. */
	&:focus {
		outline: none;
	}

	&:hover,
	&:active,
	&:focus-visible,
	&[aria-expanded='true'] {
		${te}
	}

	&[aria-disabled='true'] {
		${b}
		cursor: default;

		&:hover,
		&:active,
		&:focus-visible,
		&[aria-expanded='true'] {
			background-color: transparent;
			color: ${y.grayText};
		}
	}
`,K=p.span`
	flex: 1 0 auto;
`,se=p.span`
	flex-shrink: 0;
	padding-left: 24px;
`,ce=p(B)`
	left: ${({$left:e})=>e}px;
`,le=p(B)`
	right: 6px;
`,ue=p.span`
	position: absolute;
	top: 0;
	bottom: 0;
	left: 3px;
	display: flex;
	align-items: center;
	justify-content: center;
	width: 16px;

	& > svg,
	& > img {
		display: block;
		max-width: 16px;
		max-height: 16px;
	}
`,de=p.li`
	display: contents;
`})))()}var q,J,Y,X,pe,Z,me,Q,$;function he(){return(he=t((()=>{m(),q=e(n()),l(),o(),fe(),V(),r(),f(),J=e=>q.Children.toArray(e).flatMap(e=>q.isValidElement(e)&&e.type===q.Fragment?J(e.props.children):[e]),Y=(0,q.forwardRef)(({id:e,sx:t,className:n,children:r,separators:i=!1,onKeyDown:a,...o},l)=>{let f=(0,q.useRef)(null),p=(0,q.useContext)(j),m=J(r),h=M(m.some(e=>q.isValidElement(e)&&e.props.icon!=null)),g=e=>{a?.(e),e.defaultPrevented||F(e,f.current,p,h)},_=m.findIndex(e=>q.isValidElement(e)&&e.type!==X&&!e.props.disabled);return u(H,{id:e,sx:t,ref:k(f,l),role:`menu`,className:s(`menu-root`,`menu-container`,n,c),...o,onKeyDown:g,children:u(U,{role:`none`,children:u(A.Provider,{value:h,children:u(j.Provider,{value:null,children:m.map((e,t)=>d(q.Fragment,{children:[q.isValidElement(e)&&e.type!==X?q.cloneElement(e,{tabIndex:t===_?0:-1}):e,i&&t!==m.length-1&&u(W,{role:`separator`,className:`menu-item-divider`})]},t))})})})})}),Y.displayName=`Menu`,X=(0,q.forwardRef)(({className:e,...t},n)=>u(W,{ref:n,role:`separator`,className:s(`menu-item-divider`,e),...t})),X.displayName=`MenuSeparator`,pe=p(Y)`
	position: fixed;
	/* Above the rows that follow its item. */
	z-index: 1;
	white-space: nowrap;
`,Z=3,me=({id:e,labelledBy:t,anchor:n,focusFirst:r,focusRequest:i,onClose:a,children:o})=>{let s=(0,q.useRef)(null);return T(()=>{let e=s.current;if(!e)return;let t=()=>{let t=n.current?.getBoundingClientRect();if(!t)return;e.style.left=`0px`,e.style.top=`0px`;let r=e.getBoundingClientRect(),{width:i,height:a}=r,o=t.right-Z,s=`right`;o+i>window.innerWidth&&t.left-i>0&&(o=t.left-i+Z,s=`left`);let c=t.top-Z;c+a>window.innerHeight&&(c=Math.max(0,window.innerHeight-a)),e.dataset.side=s,e.style.left=`${o-r.left}px`,e.style.top=`${c-r.top}px`};return t(),window.addEventListener(`scroll`,t,!0),window.addEventListener(`resize`,t),()=>{window.removeEventListener(`scroll`,t,!0),window.removeEventListener(`resize`,t)}},[]),T(()=>{r&&O(s.current)[0]?.focus()},[i]),u(de,{role:`none`,className:`menu-submenu`,children:d(j.Provider,{value:a,children:[u(pe,{ref:s,id:e,"aria-labelledby":t,className:`menu-submenu-menu`,children:o}),u(N,{container:s,to:n})]})})},Q=({id:e,submenu:t,disabled:n})=>{let r=(0,q.useId)(),i=(0,q.useContext)(A),a=M(),o=i??a,s=(0,q.useRef)(null),c=t!=null&&t!==!1,l=e??(c?r:void 0),d=c&&!n&&o.openId===l,f=`${l}-submenu`;return{itemId:l,anchorRef:s,hasSubmenu:c,gutter:o.gutter,ariaProps:c?{"aria-haspopup":`menu`,"aria-expanded":d,"aria-controls":d?f:void 0}:{},onMouseEnter:()=>{o.hover(c&&!n?l:null)},onMouseLeave:()=>o.cancelHover(),openSubmenu:e=>{c&&!n&&o.open(l,e.detail===0)},submenuElement:d?u(me,{id:f,labelledBy:l,anchor:s,focusFirst:o.focusFirst,focusRequest:o.focusRequest,onClose:()=>{s.current?.focus(),o.open(null)},children:t}):null}},$=(0,q.forwardRef)(({children:e,sx:t,className:n,id:r,tabIndex:a=0,disabled:o=!1,shortcut:l,checked:f,radio:p=!1,icon:m,mnemonic:h,submenu:g,onClick:_,onKeyDown:v,onMouseEnter:ee,onMouseLeave:y,...te},ne)=>{let b=Q({id:r,submenu:g,disabled:o}),x=b.gutter||m!=null,S=x||l!=null,C=p?`menuitemradio`:f===void 0?`menuitem`:`menuitemcheckbox`,w=I(e,h);return d(i.Fragment,{children:[d(G,{ref:k(b.anchorRef,ne),id:b.itemId,role:C,"aria-checked":C===`menuitem`?void 0:!!f,...b.ariaProps,"data-mnemonic":h?h[0].toLowerCase():void 0,tabIndex:o?-1:a,"aria-disabled":o||void 0,"data-disabled":o||void 0,className:s(`menu-item`,n,c),sx:t,$gutter:x,$extended:S,onClick:o?e=>{e.preventDefault(),e.stopPropagation()}:e=>{_?.(e),e.defaultPrevented||b.openSubmenu(e)},onKeyDown:o?void 0:v,onMouseEnter:e=>{ee?.(e),e.defaultPrevented||b.onMouseEnter()},onMouseLeave:e=>{y?.(e),b.onMouseLeave()},...te,children:[f&&u(ce,{shape:p?`bullet`:`check`,disabled:o,$left:x?8:p?5:4}),m!=null&&!f&&u(ue,{"aria-hidden":`true`,className:`menu-item-icon`,children:m}),S?u(K,{className:`menu-item-label`,children:w}):w,l!=null&&u(se,{"aria-hidden":`true`,className:`menu-item-shortcut`,children:l}),b.hasSubmenu&&u(le,{shape:`arrow`,disabled:o})]}),b.submenuElement]})}),$.displayName=`MenuItem`})))()}export{M as _,Q as a,E as c,O as d,F as f,T as g,k as h,he as i,A as l,P as m,$ as n,N as o,V as p,X as r,B as s,Y as t,re as u,I as v};