import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Ch6ambxs.js";import{D as r,E as i,O as a,k as o,n as s,r as c,t as l}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as u,t as d}from"./emotion-styled.browser.esm-CmT20dOv.js";import{n as f,r as p}from"./emotion-react.browser.esm-ButOzGB-.js";import{a as m,n as h,r as g}from"./fonts-B09Zz13y.js";import{C as _,E as v,T as y,h as b,v as x}from"./colors-TRrPGWVN.js";import{a as S,r as ee}from"./states-lnDFILZy.js";import{n as C,s as w}from"./bevels-D-iL6tW6.js";import{n as T,r as E}from"./scrollbars-C9vmfB-j.js";var D,O,te,k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=t((()=>{p(),d(),C(),v(),m(),E(),ee(),D=19,O=16,te=9,k=8,A=e=>`repeating-linear-gradient(to ${e}, ${y} 0 1px, transparent 1px 2px)`,j=f`
	.tree-node::before,
	.tree-node::after {
		content: '';
		position: absolute;
		pointer-events: none;
	}

	.tree-node::before {
		top: 0;
		bottom: 0;
		left: ${te}px;
		width: 1px;
		background: ${A(`bottom`)};
	}

	.tree-node:last-of-type::before {
		bottom: auto;
		height: ${9}px;
	}

	.tree-node::after {
		top: ${k}px;
		left: ${10}px;
		width: ${9}px;
		height: 1px;
		background: ${A(`right`)} 1px 0;
	}

	/* The line starts at the first root node instead of above it */
	> .tree-node:first-of-type::before {
		top: ${k}px;
	}

	> .tree-node:first-of-type:last-of-type::before {
		display: none;
	}
`,M=u.span`
	display: inline-flex;
	flex-shrink: 0;
	width: 16px;
	height: 16px;
	margin-right: 2px;
`,N=u.section`
	font-family: ${g};
	font-size: ${h.NORMAL};
	background: ${({$variant:e})=>e===`explorer`?_:x};
	color: ${b};

	${w}

	box-sizing: border-box;
	padding: 2px;
	overflow: auto;
	min-height: 200px;
	cursor: default;

	${T}

	${({$variant:e})=>e!==`file-manager`&&j}
`,P=u.section`
	position: relative;
	font-size: ${h.NORMAL};
	box-sizing: border-box;
	background: transparent;
	color: ${b};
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
`,F=u.div`
	user-select: none;
	font-weight: normal;
	position: relative;
	font-size: ${h.NORMAL};
	font-family: ${g};
	margin: 0;
	padding: 0;
	display: flex;
	align-items: center;
	min-height: ${O}px;
	white-space: nowrap;
`,I=u.span`
	padding: 1px 2px;
	line-height: 14px;

	${({$selected:e})=>e&&S}
`,L=u.div`
	margin-left: ${37}px;
	padding: 2px;
	font-family: ${g};
	font-size: ${h.NORMAL};
	line-height: 1.2;
`,R=u.div`
	display: ${({$expanded:e})=>e?`block`:`none`};
	margin-left: ${D}px;
`,z=u.div``,B=u.div``,V=u.span`
	flex-shrink: 0;
	width: ${D}px;
`,H=u.span`
	position: relative;
	z-index: 1;
	flex-shrink: 0;
	box-sizing: border-box;
	width: 9px;
	height: 9px;
	margin: 0 ${5}px 0 ${5}px;
	border: 1px solid ${y};
	background-color: ${x};
	background-image: linear-gradient(${b}, ${b})
		${({$collapsed:e})=>e&&`, linear-gradient(#000000, #000000)`};
	background-size: 5px 1px ${({$collapsed:e})=>e&&`, 1px 5px`};
	background-position: center;
	background-repeat: no-repeat;
	font-size: 0;
	line-height: 0;
	color: transparent;
	overflow: hidden;
`})))()}var W,G,K,q,J,Y,X,Z,Q,$;function ne(){return(ne=t((()=>{W=e(n()),o(),r(),U(),l(),G={width:16,height:16,viewBox:`0 0 16 16`,shapeRendering:`crispEdges`},K=c(`svg`,{...G,children:[s(`path`,{d:`M1.5 3.5h4l1 1h7v8h-12z`,fill:`#ffff80`,stroke:`#000`}),s(`path`,{d:`M2.5 11.5v-6h10`,fill:`none`,stroke:`#fff`}),s(`path`,{d:`M3 11.5h9.5v-6`,fill:`none`,stroke:`#808000`})]}),q=c(`svg`,{...G,children:[s(`path`,{d:`M1.5 12.5v-9h4l1 1h6v2`,fill:`#ffff80`,stroke:`#000`}),s(`path`,{d:`M1.5 12.5l2-6h11l-2 6z`,fill:`#ffff80`,stroke:`#000`})]}),J=c(`svg`,{...G,children:[s(`path`,{d:`M3.5 1.5h6l3 3v10h-9z`,fill:`#fff`,stroke:`#000`}),s(`path`,{d:`M9.5 1.5v3h3`,fill:`none`,stroke:`#000`}),s(`path`,{d:`M5 7.5h6M5 9.5h6M5 11.5h4`,stroke:`#808080`})]}),Y=({node:e,$variant:t,$path:n,$selectedNode:r,$expanded:i,$focusedPath:a,$onNodeSelect:o,$onToggle:l,$onFocusNode:u,$registerNode:d,$isExpanded:f})=>{let p=!!e.children&&e.children.length>0,m=p?!i:!1,h=r===e.label;return c(P,{$collapsed:m,$variant:t,className:`tree-node`,role:`treeitem`,"aria-label":e.label,"aria-expanded":p?!m:void 0,"aria-selected":h,tabIndex:a===n?0:-1,"data-tree-path":n,ref:e=>d(n,e),children:[c(F,{className:`tree-node-label`,onClick:()=>{u(n),o?.(e.label)},$collapsible:p,$variant:t,$selected:h,children:[p?s(H,{$variant:t,$collapsed:m,onClick:t=>{t.stopPropagation(),p&&l(n,e.label)},"aria-hidden":`true`,children:m?`+`:`−`}):s(V,{"aria-hidden":`true`}),s(M,{"aria-hidden":`true`,children:p?m?K:q:J}),s(I,{className:`tree-node-text`,$selected:h,children:e.label})]}),!p&&e.content&&s(L,{className:`tree-node-content`,children:e.content}),p&&s(R,{$expanded:!m,className:m?``:`tree-expanded`,children:c(z,{className:`tree-node-container`,children:[e.content&&s(L,{className:`tree-node-content`,children:e.content}),s(B,{className:`tree-node-children`,role:`group`,children:e.children?.map((e,i)=>{let c=`${n}.${i}`;return s(Y,{node:e,$path:c,$variant:t,$selectedNode:r,$expanded:f(c),$focusedPath:a,$onNodeSelect:o,$onToggle:l,$onFocusNode:u,$registerNode:d,$isExpanded:f},c)})})]})})]})},X=(e,t,n,r)=>(e.forEach((e,i)=>{let a=`${n}.${i}`;e.children&&e.children.length>0&&((e.collapsed===void 0?!t:!e.collapsed)&&r.add(a),X(e.children??[],t,a,r))}),r),Z=(e,t,n,r,i)=>(e.forEach((e,a)=>{let o=`${t}.${a}`,s=!!e.children&&e.children.length>0;r.push({path:o,hasChildren:s,parentPath:i}),s&&n(o)&&Z(e.children??[],o,n,r,o)}),r),Q=(e,t)=>{let n=t.split(`.`).slice(1).map(Number),r=e,i;for(let e of n)i=r?.[e],r=i?.children;return i},$=(0,W.forwardRef)(({id:e,sx:t,className:n,data:r,variant:o=`default`,defaultCollapsed:c=!1,selectedNode:l,onNodeSelect:u,expandedNodes:d,onNodeToggle:f,...p},m)=>{let h=d!==void 0,[g,_]=(0,W.useState)(()=>X(r,c,`root`,new Set)),[v,y]=(0,W.useState)(null),b=(0,W.useRef)(new Map),x=(0,W.useCallback)(e=>{if(h){let t=Q(r,e);return t?!!d?.includes(t.label):!1}return g.has(e)},[h,d,g,r]),S=(0,W.useCallback)((e,t)=>{let n=x(e);h||_(t=>{let r=new Set(t);return n?r.delete(e):r.add(e),r}),f?.(t,!n),n&&v?.startsWith(`${e}.`)&&(y(e),b.current.get(e)?.focus())},[x,h,f,v]),ee=(0,W.useCallback)((e,t)=>{t?b.current.set(e,t):b.current.delete(e)},[]),C=(0,W.useCallback)(e=>{y(e),b.current.get(e)?.focus()},[]),w=Z(r,`root`,x,[],null),T=w[0]?.path??null;for(let e=v;e&&e!==`root`;e=e.slice(0,e.lastIndexOf(`.`)))if(w.some(t=>t.path===e)){T=e;break}let E=e=>{p.onFocus?.(e);let t=e.target.getAttribute(`data-tree-path`);t&&y(t)},D=e=>{if(p.onKeyDown?.(e),e.defaultPrevented||w.length===0)return;let t=w.findIndex(e=>e.path===T);if(e.key===`ArrowDown`){e.preventDefault();let n=t<0?0:Math.min(t+1,w.length-1);C(w[n].path)}else if(e.key===`ArrowUp`){e.preventDefault();let n=t<=0?0:t-1;C(w[n].path)}else if(e.key===`ArrowRight`){if(e.preventDefault(),t<0)return;let n=w[t];if(n.hasChildren&&!x(n.path)){let e=Q(r,n.path);e&&S(n.path,e.label)}else t<w.length-1&&C(w[t+1].path)}else if(e.key===`ArrowLeft`){if(e.preventDefault(),t<0)return;let n=w[t];if(n.hasChildren&&x(n.path)){let e=Q(r,n.path);e&&S(n.path,e.label)}else n.parentPath&&C(n.parentPath)}else if(e.key===`Home`)e.preventDefault(),C(w[0].path);else if(e.key===`End`)e.preventDefault(),C(w[w.length-1].path);else if(e.key===`Enter`||e.key===` `){if(e.preventDefault(),t<0)return;let n=Q(r,w[t].path);n&&u?.(n.label)}};return s(N,{sx:t,id:e,className:i(`tree-root`,n,a),$variant:o,ref:m,role:`tree`,...p,onKeyDown:D,onFocus:E,children:r.map((e,t)=>{let n=`root.${t}`;return s(Y,{node:e,$path:n,$variant:o,$selectedNode:l,$expanded:x(n),$focusedPath:T,$onNodeSelect:u,$onToggle:(e,t)=>S(e,t),$onFocusNode:C,$registerNode:ee,$isExpanded:x},n)})})}),$.displayName=`Tree`})))()}export{ne as n,$ as t};