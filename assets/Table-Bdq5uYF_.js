import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t,n,t as r}from"./iframe-Dh0sGHMO.js";import{D as i,E as a,O as ee,k as o,n as s,r as c,t as l}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as u,t as d}from"./emotion-styled.browser.esm-Clpgacgy.js";import{n as f,r as p}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as m,n as h,r as g}from"./fonts-B09Zz13y.js";import"./theme-ui-jsx-runtime.browser.esm-D4qjGOaI.js";import{a as _,d as v,r as y,u as b}from"./system-DvI7BH9r.js";import{a as x,n as S,r as C}from"./states-CK0wJDVQ.js";import{a as w,n as T}from"./getColorScheme-BUj_cEWT.js";import{a as E,n as D,r as O,s as k}from"./bevels-DJGcmqhU.js";import{n as A,r as j}from"./scrollbars-BkVmwXX8.js";var M,N;function P(){return(P=e((()=>{M=e=>`data:image/svg+xml,${encodeURIComponent(e)}`,N=M(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"/></svg>`)})))()}var F;function I(){return(I=e((()=>{F=(e,t)=>`color-mix(in srgb, ${e}, #fff ${t}%)`})))()}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z;function te(){return(te=e((()=>{p(),d(),D(),m(),j(),C(),_(),v(),w(),I(),L=e=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><path d='${e}'/></svg>`)}")`,R={ascending:b(`sort-ascending`,L(`M3 2h2v1H3zM2 3h4v1H2zM1 4h6v1H1zM0 5h8v1H0z`)),descending:b(`sort-descending`,L(`M0 2h8v1H0zM1 3h6v1H1zM2 4h4v1H2zM3 5h2v1H3z`))},z=y.buttonFace,B=`color-mix(in srgb, ${y.buttonFace} 51%, ${y.window})`,V=u.div`
	box-sizing: border-box;
	${k}
	/* Keeps the content off the inner line of the edge */
	padding: 1px;
	background-color: ${y.window};
	color: ${y.windowText};
	${A}
	${S(-2)}
	${({$maxHeight:e})=>e&&`
			max-height: ${e};
			overflow: auto;

			& .retro-table-header {
				position: sticky;
				top: 0;
			}
	`}
`,H=u.table`
	font-family: ${g};
	font-size: ${h.NORMAL};
	line-height: 15px;
	color: ${y.windowText};
	width: 100%;
	border-collapse: separate;
	border-spacing: 0;
	cursor: default;

	${({$bordered:e,$color:t})=>e&&`
		& td {
			border-right: 1px solid ${t===`greyscale`?z:F(T(t),15)};
			border-bottom: 1px solid ${t===`greyscale`?z:F(T(t),15)};
		}

		& td:last-of-type {
			border-right: 0;
		}
	`}
`,U=u.thead`
	box-sizing: border-box;
`,W=u.th`
	box-sizing: border-box;
	${E}
	background-color: ${y.buttonFace};
	color: ${y.buttonText};
	font-weight: normal;
	height: 18px;
	padding: 0 5px;
	white-space: nowrap;
	width: ${e=>e.width||`auto`};
	text-align: ${e=>e.align||`left`};
	z-index: 2;

	${({$sortable:e,sortDirection:t})=>e&&`
		&:active {
			border-color: ${y.buttonDkShadow} ${y.buttonHighlight} ${y.buttonHighlight} ${y.buttonDkShadow};
			box-shadow: inset 1px 1px 0 ${y.buttonShadow}, inset -1px -1px 0 ${y.buttonLight};
			padding: 1px 4px 0 6px;
		}

		${t?`&:after {
			content: '';
			display: inline-block;
			width: 8px;
			height: 8px;
			margin-left: 6px;
			background: ${R[t]} no-repeat center;
		}`:``}
	`}
`,G=u.button`
	appearance: none;
	background: none;
	border: 0;
	padding: 0;
	margin: 0;
	font: inherit;
	color: inherit;
	text-align: inherit;
	cursor: inherit;
	${S(2)}
`,K=u.td`
	padding: 1px 6px;
	width: ${e=>e.width||`auto`};
	text-align: ${e=>e.align||`left`};
`,q=u.tr`
	${({$striped:e,$color:t})=>e&&`
		&:nth-of-type(even) {
			background-color: ${t===`greyscale`?B:t===`warn`?F(T(t),30):F(T(t),55)};
		}
	`}

	/* Rows do not change colour on hover. A clickable row shows the focus
	   rectangle and takes the selection colours while it is pressed. */
	${({$isRowClickEnabled:e})=>e&&f`
			&:active,
			&:active td {
				${x}
			}
			${S(-1)}
		`}
`,J=u.div`
	font-family: ${g};
	font-size: ${h.NORMAL};
	color: ${y.buttonText};
	display: flex;
	justify-content: end;
	align-items: center;
	padding: 6px 0 0;
`,Y=u.button`
	box-sizing: border-box;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 23px;
	height: 23px;
	margin: 0;
	padding: 0;
	color: ${y.buttonText};
	background-color: ${y.buttonFace};
	${E}
	${S(-4)}

	&:active:not(:disabled) {
		${O}
		padding: 1px 0 0 1px;
	}
`,X=u.img`
	width: 16px;
	height: 16px;

	&.retro-arrow-left {
		transform: rotate(180deg);
	}

	${({$disabled:e})=>e&&`
		opacity: 0.4;
	`}
`,Z=u.span({margin:`0 8px`,fontSize:h.NORMAL})})))()}var Q,$;function ne(){return(ne=e((()=>{Q=t(),P(),o(),i(),te(),n(),l(),$=(0,Q.forwardRef)(({id:e,className:t,columnWidths:n,columnAlign:i=`left`,color:o=`greyscale`,sortable:l=!1,headers:u=[],data:d=[],striped:f=!1,bordered:p=!0,paginationOptions:m={pageSize:10,initialPage:1},maxHeight:h,pagination:g=!1,onRowClick:_,paginationLabel:v,sx:y,...b},x)=>{let S=!!_,[C,w]=(0,Q.useState)(null),[T,E]=(0,Q.useState)(m&&m.initialPage||1),D=m?Math.max(1,m.pageSize):d.length||1,O=g?Math.max(1,Math.ceil(d.length/D)):1,k=Math.min(Math.max(1,T),O);(0,Q.useEffect)(()=>{k!==T&&E(k)},[k,T]);let A=(0,Q.useMemo)(()=>{let e=[...d];if(C!==null){let t=(e,t)=>{let n=e=>typeof e==`string`||typeof e==`number`;if(typeof e==`number`&&typeof t==`number`)return e-t;let r=n(e)?String(e):``,i=n(t)?String(t):``;return r.localeCompare(i)};e.sort((e,n)=>{let r=t(e[C.key],n[C.key]);return C.direction===`ascending`?r:-r})}return e},[C,d]),j=(0,Q.useCallback)(e=>{if(!l)return;let t=`ascending`;C&&C.key===e&&C.direction===`ascending`&&(t=`descending`),w({key:e,direction:t})},[l,C]),M=(0,Q.useMemo)(()=>g?A.slice((k-1)*D,k*D):A,[g,D,k,A]),P=(0,Q.useRef)(null),[F,I]=(0,Q.useState)(!1);(0,Q.useEffect)(()=>{let e=P.current;if(!h||!e){I(!1);return}let t=()=>I(e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth);if(t(),typeof ResizeObserver>`u`)return;let n=new ResizeObserver(t);return n.observe(e),e.firstElementChild&&n.observe(e.firstElementChild),()=>n.disconnect()},[h]);let L=b[`aria-label`],R=b[`aria-labelledby`],z=!!(L||R),B=(e,t)=>{e.target===e.currentTarget&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),_?.(t))};return c(r.Fragment,{children:[s(V,{ref:P,$maxHeight:h,className:`table-wrapper`,tabIndex:F?0:void 0,role:F&&z?`region`:void 0,"aria-label":F&&z?L:void 0,"aria-labelledby":F&&z?R:void 0,children:c(H,{$color:o,$bordered:p,$maxHeight:h,className:a(`table-root`,t,ee),ref:x,id:e,sx:y,...b,children:[s(U,{className:`retro-table-header`,children:s(q,{$color:o,children:u.map((e,t)=>s(W,{className:`retro-table-header-cell`,$color:o,$sortable:l,onClick:()=>j(t),sortDirection:t===C?.key?C?.direction:void 0,"aria-sort":l?t===C?.key?C.direction:`none`:void 0,width:n&&Array.isArray(n)?n[t]:void 0,align:Array.isArray(i)?i[t]:i,children:l?s(G,{type:`button`,children:e}):e},`retro-header-${t}`))})}),s(`tbody`,{children:M.map((e,t)=>s(q,{className:`retro-table-row`,$color:o,$striped:f,$isRowClickEnabled:S,onClick:()=>_?.(e),tabIndex:S?0:void 0,onKeyDown:S?t=>B(t,e):void 0,sx:{cursor:S?`pointer`:`inherit`},children:e.map((e,r)=>s(K,{className:`retro-table-cell`,width:n&&Array.isArray(n)?n[r]:void 0,align:Array.isArray(i)?i[r]:i,children:e},`retro-cell-${t}-${r}`))},`retro-row-${t}`))})]})}),g&&c(J,{$bordered:p,className:a(`table-pagination`,`retro-ui`),children:[s(Y,{type:`button`,disabled:k===1,onClick:()=>E(k-1),className:`retro-pagination-button`,children:s(X,{$disabled:k===1,className:`retro-pagination-arrow retro-arrow-left`,alt:`Previous page`,src:N})}),s(Z,{children:v?v(k,O):`Page ${k} of ${O}`}),s(Y,{type:`button`,disabled:k>=O,onClick:()=>E(k+1),className:`retro-pagination-button`,children:s(X,{$disabled:k>=O,className:`retro-pagination-arrow retro-arrow-right`,alt:`Next page`,src:N})})]})]})}),$.displayName=`Table`})))()}export{ne as n,$ as t};