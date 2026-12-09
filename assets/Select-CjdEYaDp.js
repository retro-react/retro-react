import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as l,t as u}from"./emotion-styled.browser.esm-CmT20dOv.js";import{n as d,r as f}from"./emotion-react.browser.esm-ButOzGB-.js";import{a as p,i as m,r as h}from"./fonts-B09Zz13y.js";import{C as g,E as _,S as v,T as y,h as b,v as x}from"./colors-TRrPGWVN.js";import{n as S,r as C,t as w}from"./states-lnDFILZy.js";import{a as T,i as E,n as D,r as O,s as k}from"./bevels-D-iL6tW6.js";import{a as A,c as j,d as M,i as N,n as P,o as F,r as I,t as L}from"./fieldStyles-Chm2U6Kz.js";var R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{f(),u(),D(),_(),p(),C(),M(),R=e=>{let t=P[e].height-4,n=e=>`linear-gradient(${e}, ${e}) 2px 2px / calc(100% - 20px) calc(100% - 4px) no-repeat`;return d`
		background:
			${N(t)} right 1px top 1px no-repeat,
			${n(`transparent`)},
			${x};

		&:focus:not(:disabled) {
			outline: none;
			color: ${x};
			background:
				${N(t)} right 1px top 1px no-repeat,
				${n(v)},
				${x};
		}

		&:active:not(:disabled) {
			background:
				${N(t,`pressed`)} right 1px top 1px no-repeat,
				${n(`transparent`)},
				${x};
			color: ${b};
		}

		&:disabled {
			background:
				${N(t,`disabled`)} right 1px top 1px no-repeat,
				${g};
			${w}
			cursor: not-allowed;
		}

		@media (forced-colors: active) {
			&:focus:not(:disabled) {
				forced-color-adjust: none;
				background: Highlight;
				color: HighlightText;
			}
		}
	`},z=(e,t)=>{switch(e){case`filled`:return d`
				${E}
				background: ${I()} right 6px center no-repeat
					${g};
				color: ${b};

				${S(-3)}

				&:disabled {
					${w}
					cursor: not-allowed;
				}
			`;case`outlined`:return d`
				border: 1px solid ${y};
				box-shadow: none;
				color: ${b};
				${R(t)}

				&:focus {
					border-color: ${b};
				}
			`;case`terminal`:return d`
				${k}
				background: ${I(`#90ee90`)} right 6px center no-repeat #1a1a1a;
				color: #90ee90;
				font-family: ${m};
				letter-spacing: 0.02em;

				${S(-3)}

				&:disabled {
					background-color: #0f0f0f;
					color: #444;
					cursor: not-allowed;
				}

				option {
					background: #1a1a1a;
					color: #90ee90;
				}
			`;default:return d`
				${k}
				color: ${b};
				${R(t)}
			`}},B=l.div`
	position: relative;
	display: inline-block;
	width: 100%;
	font-family: ${h};
`,V=l.select`
	${A}
	width: auto;
	min-width: ${e=>e.$size===`small`?`150px`:`200px`};
	height: ${e=>P[e.$size].height}px;
	font-size: ${e=>P[e.$size].fontSize};
	padding: 0 20px 0 4px;
	outline: none;
	cursor: default;

	option {
		font-family: ${h};
		background: ${x};
		color: ${b};
		padding: 2px 6px;
	}

	${e=>z(e.$variant,e.$size)}
`,H=l.button`
	position: absolute;
	box-sizing: border-box;
	right: 18px;
	top: 2px;
	bottom: 2px;
	width: 16px;
	margin: 0;
	padding: 0;
	background: ${L} center no-repeat ${g};
	${T}
	${S(-3)}
	color: ${b};
	cursor: pointer;

	&:active:not(:disabled) {
		${O}
		background-position: calc(50% + 1px) calc(50% + 1px);
	}

	&:disabled {
		cursor: not-allowed;
	}
`,U=l.div`
	display: inline-flex;
	flex-direction: column;
	position: relative;
	font-family: ${h};
`,W=l.label`
	${j}

	${({$variant:e})=>e===`terminal`&&d`
			font-family: ${`
  'Consolas', 
  'Monaco', 
  'Lucida Console', 
  'Liberation Mono', 
  'DejaVu Sans Mono', 
  'Courier New', 
  monospace
`};
			color: #90ee90;
			text-shadow: 0 0 8px #90ee90;
		`}
`,G=l.span`
	${F}
`})))()}var q,J;function Y(){return(Y=e((()=>{q=t(),a(),n(),K(),c(),J=(0,q.forwardRef)(({id:e,className:t,variant:n=`classic`,size:a=`medium`,sx:c,label:l,children:u,disabled:d=!1,errorMessage:f,required:p=!1,clearable:m=!0,onChange:h,value:g,defaultValue:_,"aria-describedby":v,...y},b)=>{let x=g!==void 0,S=(0,q.useRef)(null),[C,w]=(0,q.useState)(_===void 0?``:String(_)),T=x?g:C,E=(0,q.useId)(),D=e??E,O=`${D}-error`,k=e=>{x||w(e.target.value),h&&h(e)},A=()=>{let e=S.current;e&&(e.value=``,e.dispatchEvent(new Event(`change`,{bubbles:!0})))},j={"aria-label":l?void 0:`Select an option`,"aria-disabled":d||void 0,"aria-invalid":f?!0:void 0,"aria-required":p||void 0,"aria-describedby":r(v,f?O:void 0)||void 0};return s(U,{sx:c,className:r(`select-root`,t,i),children:[l&&o(W,{htmlFor:D,$variant:n,className:`select-label`,title:l,children:l}),s(B,{children:[o(V,{id:D,ref:e=>{S.current=e,typeof b==`function`?b(e):b&&(b.current=e)},$variant:n,$size:a,className:`select-input`,disabled:d,required:p,value:T??``,onChange:k,...j,...y,children:u}),m&&T&&!p&&!d&&o(H,{type:`button`,className:`select-clear-button`,onClick:A,"aria-label":`Remove button`})]}),f&&o(G,{id:O,className:`select-error`,children:f})]})}),J.displayName=`Select`})))()}export{Y as n,J as t};