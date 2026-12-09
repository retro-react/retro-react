import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t,n,t as r}from"./iframe-Ch6ambxs.js";import{D as i,E as a,O as o,k as s,n as c,r as l,t as u}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as d,t as f}from"./emotion-styled.browser.esm-CmT20dOv.js";import{n as p,r as m}from"./emotion-react.browser.esm-ButOzGB-.js";import{a as h,n as g,r as _}from"./fonts-B09Zz13y.js";import"./theme-ui-jsx-runtime.browser.esm-BNtpTKc5.js";import{C as v,E as y,t as b,x}from"./colors-TRrPGWVN.js";import{a as S,n as C,r as w}from"./states-lnDFILZy.js";import{a as T,n as E,r as D,s as O}from"./bevels-D-iL6tW6.js";import{n as k,r as A}from"./scrollbars-C9vmfB-j.js";var j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{m(),f(),E(),y(),h(),A(),w(),j=d.div`
	display: flex;
	flex-direction: column;
	box-sizing: border-box;
	${O}
	/* Keeps the content off the inner line of the edge */
	padding: 1px;
	background: ${x};
	color: ${b};
	font-family: ${_};
	font-size: ${g.NORMAL};
	line-height: 1.2;
	overflow: auto;
	${k}
	cursor: default;
	user-select: none;

	&:focus {
		outline: none;
	}

	/* The focus rectangle belongs to the active item, as in Explorer, so the
	   shared focusVisible() helper is not used on the root. */
	&:focus-visible [data-active] .listview-label {
		outline: 1px dotted currentColor;
		outline-offset: -1px;
	}

	[aria-selected='true'] .listview-label {
		${S}
	}
`,M=d.div`
	position: sticky;
	top: 0;
	z-index: 1;
	flex-shrink: 0;
`,N=d.div`
	display: grid;
	align-items: center;
`,P=p`
	display: flex;
	align-items: center;
	gap: 6px;
	box-sizing: border-box;
	width: 100%;
	height: 18px;
	margin: 0;
	padding: 0 5px;
	${T}
	background: ${v};
	color: ${b};
	font: inherit;
	text-align: left;
	white-space: nowrap;
	overflow: hidden;
`,F=d.div`
	${P}
`,I=d.button`
	${P}
	cursor: pointer;

	${C(-3)}

	&:active {
		${D}
		padding: 1px 4px 0 6px;
	}
`,L=d.div`
	flex: 1;
	min-height: 0;
	box-sizing: border-box;
	padding: 2px;

	${({$view:e})=>e===`icons`&&p`
			display: flex;
			flex-wrap: wrap;
			align-content: flex-start;
			gap: 12px 4px;
			padding: 8px;
		`}

	${({$view:e})=>e===`list`&&p`
			display: flex;
			flex-direction: column;
			flex-wrap: wrap;
			align-content: flex-start;
			gap: 0 16px;
		`}
`,R=d.div`
	display: flex;
	align-items: center;
	gap: 4px;
	box-sizing: border-box;
	min-width: 0;
	padding: 1px;

	${({$view:e})=>e===`icons`&&p`
			flex-direction: column;
			width: 76px;
			text-align: center;
		`}
`,z=d.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	flex-shrink: 0;
	width: ${({$large:e})=>e?32:16}px;
	height: ${({$large:e})=>e?32:16}px;
`,B=d.span`
	min-width: 0;
	max-width: 100%;
	padding: 1px 3px;

	${({$wrap:e})=>e?p`
					overflow-wrap: break-word;
				`:p`
					overflow: hidden;
					white-space: nowrap;
					text-overflow: ellipsis;
				`}
`,V=d.div`
	min-width: 0;
	padding: 1px 6px;
	overflow: hidden;
	white-space: nowrap;
	text-overflow: ellipsis;
`,H=d.svg`
	flex-shrink: 0;
`})))()}var W,G,K,q;function J(){return(J=e((()=>{W=t(),s(),i(),U(),n(),u(),G=[],K=[],q=(0,W.forwardRef)(({className:e,items:t,view:n=`icons`,columns:i=G,selectionMode:s=`single`,selectedIds:u,defaultSelectedIds:d=K,onSelectionChange:f,onOpen:p,onSort:m,sortKey:h,sortDirection:g=`ascending`,sx:_,onKeyDown:v,...y},b)=>{let x=(0,W.useId)(),S=(0,W.useRef)(null),[C,w]=(0,W.useState)(d),T=u??C,[E,D]=(0,W.useState)(T[0]),O=(0,W.useRef)(T[0]),k=s===`multiple`,A=n===`details`,P=t.findIndex(e=>e.id===E),U=P<0?0:P,q=e=>`${x}-item-${e}`,J=(0,W.useRef)(!1);(0,W.useEffect)(()=>{J.current?S.current?.querySelector(`[data-active]`)?.scrollIntoView?.({block:`nearest`,inline:`nearest`}):J.current=!0},[E]);let Y=e=>{let n=t.filter(t=>e.includes(t.id)).map(e=>e.id);u===void 0&&w(n),f?.(n)},ee=e=>{let n=Math.max(0,t.findIndex(e=>e.id===O.current));return t.slice(Math.min(n,e),Math.max(n,e)+1).map(e=>e.id)},X=e=>Y(T.includes(e)?T.filter(t=>t!==e):[...T,e]),Z=(e,n)=>{let r=t[e];r&&(D(r.id),n===`range`?Y(ee(e)):(O.current=r.id,n===`replace`&&Y([r.id])))},Q=()=>{let e=Array.from(S.current?.querySelectorAll(`[role="option"]`)??[]),t=e[0]?.offsetTop,n=e.findIndex(e=>e.offsetTop!==t);return n<0?e.length:n},te=e=>{if(v?.(e),e.defaultPrevented||e.target!==e.currentTarget||t.length===0)return;let r=e.ctrlKey||e.metaKey,i=t.length-1,a=n===`icons`,o;switch(e.key){case`ArrowDown`:o=U+(a?Q():1);break;case`ArrowUp`:o=U-(a?Q():1);break;case`ArrowRight`:a&&(o=U+1);break;case`ArrowLeft`:a&&(o=U-1);break;case`Home`:o=0;break;case`End`:o=i;break;case` `:e.preventDefault(),k&&r?X(t[U].id):Z(U,`replace`);return;case`Enter`:e.preventDefault(),p?.(t[U]);return;case`a`:k&&r&&(e.preventDefault(),Y(t.map(e=>e.id)));return}o!==void 0&&(e.preventDefault(),o<0||o>i||(k&&e.shiftKey?Z(o,`range`):k&&r?Z(o,`keep`):Z(o,`replace`)))},ne=(e,n)=>{let r=t[n];k&&e.shiftKey?Z(n,`range`):k&&(e.ctrlKey||e.metaKey)?(Z(n,`keep`),X(r.id)):Z(n,`replace`)},$=i.map(({width:e},t)=>typeof e==`number`?`${e}px`:e??(t===0?`minmax(120px, 2fr)`:`minmax(80px, 1fr)`)).join(` `),re=e=>l(r.Fragment,{children:[e.icon!==void 0&&c(z,{$large:n===`icons`,className:`listview-icon`,"aria-hidden":`true`,children:e.icon}),c(B,{$wrap:n===`icons`,className:`listview-label`,children:e.label})]});return l(j,{ref:b,sx:_,role:A?`grid`:`listbox`,tabIndex:0,"aria-multiselectable":k||void 0,"aria-activedescendant":t.length>0?q(U):void 0,"data-view":n,className:a(`listview-root`,e,o),...y,onKeyDown:te,children:[A&&c(M,{role:`rowgroup`,className:`listview-header`,children:c(N,{role:`row`,style:{gridTemplateColumns:$},children:i.map(e=>{let t=e.key===h,n=l(r.Fragment,{children:[e.label,t&&c(H,{width:`8`,height:`8`,viewBox:`0 0 8 8`,shapeRendering:`crispEdges`,"aria-hidden":`true`,children:c(`path`,{fill:`currentColor`,d:g===`ascending`?`M3 2h2v1H3zM2 3h4v1H2zM1 4h6v1H1zM0 5h8v1H0z`:`M0 2h8v1H0zM1 3h6v1H1zM2 4h4v1H2zM3 5h2v1H3z`})})]});return c(`div`,{role:`columnheader`,"aria-sort":t?g:void 0,children:m&&e.sortable!==!1?c(I,{type:`button`,className:`listview-header-button`,onClick:()=>m(e.key),children:n}):c(F,{children:n})},e.key)})})}),c(L,{ref:S,$view:n,role:A?`rowgroup`:`presentation`,className:`listview-body`,onClick:e=>{e.target===e.currentTarget&&T.length>0&&Y([])},children:t.map((e,t)=>{let r={id:q(t),"aria-selected":T.includes(e.id),"data-active":t===U?``:void 0,className:`listview-item`,onClick:e=>ne(e,t),onDoubleClick:()=>p?.(e)};return A?c(N,{role:`row`,style:{gridTemplateColumns:$},...r,children:i.map((t,r)=>r===0?c(R,{role:`gridcell`,$view:n,children:re(e)},t.key):c(V,{role:`gridcell`,children:e.values?.[t.key]},t.key))},e.id):c(R,{role:`option`,$view:n,...r,children:re(e)},e.id)})})]})}),q.displayName=`ListView`})))()}export{J as n,q as t};