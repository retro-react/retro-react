import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Dh0sGHMO.js";import{D as r,E as i,O as a,k as o,n as s,r as c,t as l}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as u,t as d}from"./emotion-styled.browser.esm-Clpgacgy.js";import{n as f,r as p}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as m,n as h,r as g}from"./fonts-B09Zz13y.js";import{a as _,r as v}from"./system-DvI7BH9r.js";import{a as y,r as b}from"./states-CK0wJDVQ.js";import{n as x,s as S}from"./bevels-DJGcmqhU.js";import{n as C,r as w}from"./scrollbars-BkVmwXX8.js";var T,E,D,O,k,A,j,ee,M,N,P,F,I,L,R,z,B;function V(){return(V=t((()=>{p(),d(),x(),m(),w(),b(),_(),T=19,E=16,D=9,O=8,k=e=>`repeating-linear-gradient(to ${e}, ${v.buttonShadow} 0 1px, transparent 1px 2px)`,A=f`
	.tree-node::before,
	.tree-node::after {
		content: '';
		position: absolute;
		pointer-events: none;
	}

	.tree-node::before {
		top: 0;
		bottom: 0;
		left: ${D}px;
		width: 1px;
		background: ${k(`bottom`)};
	}

	.tree-node:last-of-type::before {
		bottom: auto;
		height: ${9}px;
	}

	.tree-node::after {
		top: ${O}px;
		left: ${10}px;
		width: ${9}px;
		height: 1px;
		background: ${k(`right`)} 1px 0;
	}

	/* The line starts at the first root node instead of above it */
	> .tree-node:first-of-type::before {
		top: ${O}px;
	}

	> .tree-node:first-of-type:last-of-type::before {
		display: none;
	}
`,j=u.span`
	display: inline-flex;
	flex-shrink: 0;
	width: 16px;
	height: 16px;
	margin-right: 2px;
`,ee=u.div`
	font-family: ${g};
	font-size: ${h.NORMAL};
	background: ${({$variant:e})=>e===`explorer`?v.buttonFace:v.window};
	color: ${({$variant:e})=>e===`explorer`?v.buttonText:v.windowText};

	${S}

	box-sizing: border-box;
	padding: 2px;
	overflow: auto;
	min-height: 200px;
	cursor: default;

	${C}

	${({$variant:e})=>e!==`file-manager`&&A}
`,M=u.div`
	position: relative;
	font-size: ${h.NORMAL};
	box-sizing: border-box;
	background: transparent;
	color: inherit;
	border: none;
	padding: 0;
	margin: 0;

	/* The focus rectangle goes around the node's own label, not its subtree */
	&:focus {
		outline: none;
	}

	&:focus-visible > .tree-node-label > .tree-node-text {
		outline: 1px dotted currentColor;
		outline-offset: -1px;
	}
`,N=u.div`
	user-select: none;
	font-weight: normal;
	position: relative;
	font-size: ${h.NORMAL};
	font-family: ${g};
	margin: 0;
	padding: 0;
	display: flex;
	align-items: center;
	min-height: ${E}px;
	white-space: nowrap;
`,P=u.span`
	padding: 1px 2px;
	line-height: 14px;

	${({$selected:e})=>e&&y}
`,F=u.div`
	margin-left: ${37}px;
	padding: 2px;
	font-family: ${g};
	font-size: ${h.NORMAL};
	line-height: 1.2;
`,I=u.div`
	display: ${({$expanded:e})=>e?`block`:`none`};
	margin-left: ${T}px;
`,L=u.div``,R=u.div``,z=u.span`
	flex-shrink: 0;
	width: ${T}px;
`,B=u.span`
	position: relative;
	z-index: 1;
	flex-shrink: 0;
	box-sizing: border-box;
	width: 9px;
	height: 9px;
	margin: 0 ${5}px 0 ${5}px;
	border: 1px solid ${v.buttonShadow};
	background-color: ${v.window};
	background-image: linear-gradient(${v.windowText}, ${v.windowText})
		${({$collapsed:e})=>e&&`, linear-gradient(${v.windowText}, ${v.windowText})`};
	background-size: 5px 1px ${({$collapsed:e})=>e&&`, 1px 5px`};
	background-position: center;
	background-repeat: no-repeat;
	font-size: 0;
	line-height: 0;
	color: transparent;
	overflow: hidden;
`})))()}var H,U,W,G,te,K,q,J,Y,X,Z,Q,$;function ne(){return(ne=t((()=>{H=e(n()),o(),r(),V(),l(),U={width:16,height:16,viewBox:`0 0 16 16`,shapeRendering:`crispEdges`},W=c(`svg`,{...U,children:[s(`path`,{d:`M1.5 3.5h4l1 1h7v8h-12z`,fill:`#ffff80`,stroke:`#000`}),s(`path`,{d:`M2.5 11.5v-6h10`,fill:`none`,stroke:`#fff`}),s(`path`,{d:`M3 11.5h9.5v-6`,fill:`none`,stroke:`#808000`})]}),G=c(`svg`,{...U,children:[s(`path`,{d:`M1.5 12.5v-9h4l1 1h6v2`,fill:`#ffff80`,stroke:`#000`}),s(`path`,{d:`M1.5 12.5l2-6h11l-2 6z`,fill:`#ffff80`,stroke:`#000`})]}),te=c(`svg`,{...U,children:[s(`path`,{d:`M3.5 1.5h6l3 3v10h-9z`,fill:`#fff`,stroke:`#000`}),s(`path`,{d:`M9.5 1.5v3h3`,fill:`none`,stroke:`#000`}),s(`path`,{d:`M5 7.5h6M5 9.5h6M5 11.5h4`,stroke:`#808080`})]}),K=e=>e.id??e.label,q=(e,t)=>e?.id===void 0?`path:${t}`:`id:${e.id}`,J=({node:e,$variant:t,$path:n,$idPrefix:r,$selectedNode:i,$expanded:a,$focusedPath:o,$onNodeSelect:l,$onToggle:u,$onFocusNode:d,$registerNode:f,$isExpanded:p})=>{let m=!!e.children&&e.children.length>0,h=m?!a:!1,g=i===K(e),_=`${r}-${n}`;return c(M,{$collapsed:h,$variant:t,className:`tree-node`,role:`treeitem`,"aria-labelledby":_,"aria-expanded":m?!h:void 0,"aria-selected":g,tabIndex:o===n?0:-1,"data-tree-path":n,ref:e=>f(n,e),children:[c(N,{className:`tree-node-label`,onClick:()=>{d(n),l?.(K(e))},$collapsible:m,$variant:t,$selected:g,children:[m?s(B,{$variant:t,$collapsed:h,onClick:t=>{t.stopPropagation(),m&&u(n,K(e))},"aria-hidden":`true`,children:h?`+`:`−`}):s(z,{"aria-hidden":`true`}),s(j,{"aria-hidden":`true`,children:m?h?e.icon??W:e.expandedIcon??e.icon??G:e.icon??te}),s(P,{id:_,className:`tree-node-text`,$selected:g,children:e.label})]}),!m&&e.content&&s(F,{className:`tree-node-content`,children:e.content}),m&&s(I,{$expanded:!h,className:h?``:`tree-expanded`,children:c(L,{className:`tree-node-container`,children:[e.content&&s(F,{className:`tree-node-content`,children:e.content}),s(R,{className:`tree-node-children`,role:`group`,children:e.children?.map((e,a)=>{let c=`${n}.${a}`;return s(J,{node:e,$path:c,$idPrefix:r,$variant:t,$selectedNode:i,$expanded:p(c),$focusedPath:o,$onNodeSelect:l,$onToggle:u,$onFocusNode:d,$registerNode:f,$isExpanded:p},q(e,c))})})]})})]})},Y=(e,t,n,r)=>(e.forEach((e,i)=>{let a=`${n}.${i}`;e.children&&e.children.length>0&&((e.collapsed===void 0?!t:!e.collapsed)&&r.add(q(e,a)),Y(e.children??[],t,a,r))}),r),X=(e,t,n,r,i)=>(e.forEach((e,a)=>{let o=`${t}.${a}`,s=!!e.children&&e.children.length>0;r.push({path:o,hasChildren:s,parentPath:i}),s&&n(o)&&X(e.children??[],o,n,r,o)}),r),Z=(e,t)=>{let n=t.split(`.`).slice(1).map(Number),r=e,i;for(let e of n)i=r?.[e],r=i?.children;return i},Q=(e,t,n=`root`)=>{if(t.startsWith(`path:`)){let n=t.slice(5),r=Z(e,n);return r&&r.id===void 0?n:null}for(let r=0;r<e.length;r++){let i=`${n}.${r}`;if(q(e[r],i)===t)return i;let a=Q(e[r].children??[],t,i);if(a)return a}return null},$=(0,H.forwardRef)(({id:e,sx:t,className:n,data:r,variant:o=`default`,defaultCollapsed:c=!1,selectedNode:l,onNodeSelect:u,expandedNodes:d,onNodeToggle:f,...p},m)=>{let h=d!==void 0,[g,_]=(0,H.useState)(()=>Y(r,c,`root`,new Set)),[v,y]=(0,H.useState)(null),b=v?Q(r,v):null,x=(0,H.useCallback)(e=>y(q(Z(r,e),e)),[r]),S=(0,H.useRef)(new Map),C=(0,H.useId)(),w=(0,H.useCallback)(e=>{if(h){let t=Z(r,e);return t?!!d?.includes(K(t)):!1}return g.has(q(Z(r,e),e))},[h,d,g,r]),T=(0,H.useCallback)((e,t)=>{let n=w(e);if(!h){let t=q(Z(r,e),e);_(e=>{let r=new Set(e);return n?r.delete(t):r.add(t),r})}f?.(t,!n),n&&b?.startsWith(`${e}.`)&&(x(e),S.current.get(e)?.focus())},[w,h,f,b,x,r]),E=(0,H.useCallback)((e,t)=>{t?S.current.set(e,t):S.current.delete(e)},[]),D=(0,H.useCallback)(e=>{x(e),S.current.get(e)?.focus()},[x]),O=X(r,`root`,w,[],null),k=O[0]?.path??null;for(let e=b;e&&e!==`root`;e=e.slice(0,e.lastIndexOf(`.`)))if(O.some(t=>t.path===e)){k=e;break}let A=e=>{p.onFocus?.(e);let t=e.target.getAttribute(`data-tree-path`);t&&x(t)},j=e=>{if(p.onKeyDown?.(e),e.defaultPrevented||O.length===0)return;let t=O.findIndex(e=>e.path===k);if(e.key===`ArrowDown`){e.preventDefault();let n=t<0?0:Math.min(t+1,O.length-1);D(O[n].path)}else if(e.key===`ArrowUp`){e.preventDefault();let n=t<=0?0:t-1;D(O[n].path)}else if(e.key===`ArrowRight`){if(e.preventDefault(),t<0)return;let n=O[t];if(n.hasChildren&&!w(n.path)){let e=Z(r,n.path);e&&T(n.path,K(e))}else t<O.length-1&&D(O[t+1].path)}else if(e.key===`ArrowLeft`){if(e.preventDefault(),t<0)return;let n=O[t];if(n.hasChildren&&w(n.path)){let e=Z(r,n.path);e&&T(n.path,K(e))}else n.parentPath&&D(n.parentPath)}else if(e.key===`Home`)e.preventDefault(),D(O[0].path);else if(e.key===`End`)e.preventDefault(),D(O[O.length-1].path);else if(e.key===`Enter`||e.key===` `){if(e.preventDefault(),t<0)return;let n=Z(r,O[t].path);n&&u?.(K(n))}};return s(ee,{sx:t,id:e,className:i(`tree-root`,n,a),$variant:o,ref:m,role:`tree`,...p,onKeyDown:j,onFocus:A,children:r.map((e,t)=>{let n=`root.${t}`;return s(J,{node:e,$path:n,$idPrefix:C,$variant:o,$selectedNode:l,$expanded:w(n),$focusedPath:k,$onNodeSelect:u,$onToggle:(e,t)=>T(e,t),$onFocusNode:D,$registerNode:E,$isExpanded:w},q(e,n))})})}),$.displayName=`Tree`})))()}export{ne as n,$ as t};