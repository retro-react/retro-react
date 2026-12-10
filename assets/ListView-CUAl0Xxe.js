import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t,n,t as r}from"./iframe-Dh0sGHMO.js";import{D as i,E as a,O as o,k as s,n as c,r as l,t as u}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as d,t as f}from"./emotion-styled.browser.esm-Clpgacgy.js";import{n as p,r as m}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as h,n as g,r as _}from"./fonts-B09Zz13y.js";import"./theme-ui-jsx-runtime.browser.esm-D4qjGOaI.js";import{a as v,r as y}from"./system-DvI7BH9r.js";import{a as b,n as x,r as S}from"./states-CK0wJDVQ.js";import{a as C,n as w,r as T,s as E}from"./bevels-DJGcmqhU.js";import{n as D,r as O}from"./scrollbars-BkVmwXX8.js";var k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{m(),f(),w(),h(),O(),S(),v(),k=d.div`
	display: flex;
	flex-direction: column;
	box-sizing: border-box;
	${E}
	/* Keeps the content off the inner line of the edge */
	padding: 1px;
	background: ${y.window};
	color: ${y.windowText};
	font-family: ${_};
	font-size: ${g.NORMAL};
	line-height: 1.2;
	overflow: auto;
	${D}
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
		${b}
	}
`,A=d.div`
	position: sticky;
	top: 0;
	z-index: 1;
	flex-shrink: 0;
`,j=d.div`
	display: grid;
	align-items: center;
`,M=p`
	display: flex;
	align-items: center;
	gap: 6px;
	box-sizing: border-box;
	width: 100%;
	height: 18px;
	margin: 0;
	padding: 0 5px;
	${C}
	background: ${y.buttonFace};
	color: ${y.buttonText};
	font: inherit;
	text-align: left;
	white-space: nowrap;
	overflow: hidden;
`,N=d.div`
	${M}
`,P=d.button`
	${M}
	cursor: pointer;

	${x(-3)}

	&:active {
		${T}
		padding: 1px 4px 0 6px;
	}
`,F=d.div`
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
`,I=d.div`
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
`,L=d.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	flex-shrink: 0;
	width: ${({$large:e})=>e?32:16}px;
	height: ${({$large:e})=>e?32:16}px;
`,R=d.span`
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
`,z=d.div`
	min-width: 0;
	padding: 1px 6px;
	overflow: hidden;
	white-space: nowrap;
	text-overflow: ellipsis;
`,B=d.svg`
	flex-shrink: 0;
`})))()}var H,U,W,G;function K(){return(K=e((()=>{H=t(),s(),i(),V(),n(),u(),U=[],W=[],G=(0,H.forwardRef)(({className:e,items:t,view:n=`icons`,columns:i=U,selectionMode:s=`single`,selectedIds:u,defaultSelectedIds:d=W,onSelectionChange:f,onOpen:p,onSort:m,sortKey:h,sortDirection:g=`ascending`,onItemContextMenu:_,sx:v,onKeyDown:y,onContextMenu:b,...x},S)=>{let C=(0,H.useId)(),w=(0,H.useRef)(null),[T,E]=(0,H.useState)(d),D=u??T,[O,M]=(0,H.useState)(D[0]),V=(0,H.useRef)(D[0]),G=s===`multiple`,K=n===`details`,q=t.findIndex(e=>e.id===O),J=q<0?0:q,Y=e=>`${C}-item-${e}`,X=(0,H.useRef)(!1);(0,H.useEffect)(()=>{X.current?w.current?.querySelector(`[data-active]`)?.scrollIntoView?.({block:`nearest`,inline:`nearest`}):X.current=!0},[O]);let Z=e=>{let n=t.filter(t=>e.includes(t.id)).map(e=>e.id);u===void 0&&E(n),f?.(n)},ee=e=>{let n=Math.max(0,t.findIndex(e=>e.id===V.current));return t.slice(Math.min(n,e),Math.max(n,e)+1).map(e=>e.id)},Q=e=>Z(D.includes(e)?D.filter(t=>t!==e):[...D,e]),$=(e,n)=>{let r=t[e];r&&(M(r.id),n===`range`?Z(ee(e)):(V.current=r.id,n===`replace`&&Z([r.id])))},te=()=>{let e=Array.from(w.current?.querySelectorAll(`[role="option"]`)??[]),t=e[0]?.offsetTop,n=e.findIndex(e=>e.offsetTop!==t);return n<0?e.length:n},ne=e=>{let n=t[e];return D.includes(n.id)?M(n.id):$(e,`replace`),n},re=e=>{if(b?.(e),e.defaultPrevented||!_)return;let t=e.target.closest(`.listview-item`);if(!t||!w.current?.contains(t)){e.target===w.current&&D.length>0&&Z([]);return}let n=Array.from(w.current.querySelectorAll(`.listview-item`)).indexOf(t);n<0||_(ne(n),e)},ie=e=>{if(y?.(e),e.defaultPrevented||e.target!==e.currentTarget||t.length===0)return;if(_&&(e.key===`ContextMenu`||e.key===`F10`&&e.shiftKey)){_(ne(J),e);return}let r=e.ctrlKey||e.metaKey,i=t.length-1,a=n===`icons`,o;switch(e.key){case`ArrowDown`:o=J+(a?te():1);break;case`ArrowUp`:o=J-(a?te():1);break;case`ArrowRight`:a&&(o=J+1);break;case`ArrowLeft`:a&&(o=J-1);break;case`Home`:o=0;break;case`End`:o=i;break;case` `:e.preventDefault(),G&&r?Q(t[J].id):$(J,`replace`);return;case`Enter`:e.preventDefault(),p?.(t[J]);return;case`a`:G&&r&&(e.preventDefault(),Z(t.map(e=>e.id)));return}o!==void 0&&(e.preventDefault(),o<0||o>i||(G&&e.shiftKey?$(o,`range`):G&&r?$(o,`keep`):$(o,`replace`)))},ae=(e,n)=>{let r=t[n];G&&e.shiftKey?$(n,`range`):G&&(e.ctrlKey||e.metaKey)?($(n,`keep`),Q(r.id)):$(n,`replace`)},oe=i.map(({width:e},t)=>typeof e==`number`?`${e}px`:e??(t===0?`minmax(120px, 2fr)`:`minmax(80px, 1fr)`)).join(` `),se=e=>l(r.Fragment,{children:[e.icon!==void 0&&c(L,{$large:n===`icons`,className:`listview-icon`,"aria-hidden":`true`,children:e.icon}),c(R,{$wrap:n===`icons`,className:`listview-label`,children:e.label})]});return l(k,{ref:S,sx:v,role:K?`grid`:`listbox`,tabIndex:0,"aria-multiselectable":G||void 0,"aria-activedescendant":t.length>0?Y(J):void 0,"data-view":n,className:a(`listview-root`,e,o),...x,onKeyDown:ie,onContextMenu:re,children:[K&&c(A,{role:`rowgroup`,className:`listview-header`,children:c(j,{role:`row`,style:{gridTemplateColumns:oe},children:i.map(e=>{let t=e.key===h,n=l(r.Fragment,{children:[e.label,t&&c(B,{width:`8`,height:`8`,viewBox:`0 0 8 8`,shapeRendering:`crispEdges`,"aria-hidden":`true`,children:c(`path`,{fill:`currentColor`,d:g===`ascending`?`M3 2h2v1H3zM2 3h4v1H2zM1 4h6v1H1zM0 5h8v1H0z`:`M0 2h8v1H0zM1 3h6v1H1zM2 4h4v1H2zM3 5h2v1H3z`})})]});return c(`div`,{role:`columnheader`,"aria-sort":t?g:void 0,children:m&&e.sortable!==!1?c(P,{type:`button`,className:`listview-header-button`,onClick:()=>m(e.key),children:n}):c(N,{children:n})},e.key)})})}),c(F,{ref:w,$view:n,role:K?`rowgroup`:`presentation`,className:`listview-body`,onClick:e=>{e.target===e.currentTarget&&D.length>0&&Z([])},children:t.map((e,t)=>{let r={id:Y(t),"aria-selected":D.includes(e.id),"data-active":t===J?``:void 0,className:`listview-item`,onClick:e=>ae(e,t),onDoubleClick:()=>p?.(e)};return K?c(j,{role:`row`,style:{gridTemplateColumns:oe},...r,children:i.map((t,r)=>r===0?c(I,{role:`gridcell`,$view:n,children:se(e)},t.key):c(z,{role:`gridcell`,children:e.values?.[t.key]},t.key))},e.id):c(I,{role:`option`,$view:n,...r,children:se(e)},e.id)})})]})}),G.displayName=`ListView`})))()}export{K as n,G as t};