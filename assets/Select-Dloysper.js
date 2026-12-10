import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{n as d,r as f}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as p,i as m,r as h}from"./fonts-B09Zz13y.js";import{a as g,r as _}from"./system-DvI7BH9r.js";import{n as v,r as y,t as b}from"./states-CK0wJDVQ.js";import{a as x,i as S,n as C,r as w,s as T}from"./bevels-DJGcmqhU.js";import{a as E,c as D,d as O,i as k,n as A,o as j,r as M,t as N}from"./fieldStyles-DP1-7ibv.js";var P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{f(),u(),C(),p(),y(),g(),O(),P=e=>{let t=A[e].height-4,n=e=>`linear-gradient(${e}, ${e}) 2px 2px / calc(100% - 20px) calc(100% - 4px) no-repeat`;return d`
		background:
			${k(t)} right 1px top 1px no-repeat,
			${n(`transparent`)},
			${_.window};

		&:focus:not(:disabled) {
			outline: none;
			color: ${_.highlightText};
			background:
				${k(t)} right 1px top 1px no-repeat,
				${n(_.highlight)},
				${_.window};
		}

		&:active:not(:disabled) {
			background:
				${k(t,`pressed`)} right 1px top 1px no-repeat,
				${n(`transparent`)},
				${_.window};
			color: ${_.windowText};
		}

		&:disabled {
			background:
				${k(t,`disabled`)} right 1px top 1px no-repeat,
				${_.buttonFace};
			${b}
			cursor: not-allowed;
		}

		@media (forced-colors: active) {
			&:focus:not(:disabled) {
				forced-color-adjust: none;
				background: Highlight;
				color: HighlightText;
			}
		}
	`},F=(e,t)=>{switch(e){case`filled`:return d`
				${S}
				background: ${M()} right 6px center no-repeat
					${_.buttonFace};
				color: ${_.buttonText};

				${v(-3)}

				&:disabled {
					${b}
					cursor: not-allowed;
				}
			`;case`outlined`:return d`
				border: 1px solid ${_.buttonShadow};
				box-shadow: none;
				color: ${_.windowText};
				${P(t)}

				&:focus {
					border-color: ${_.windowFrame};
				}
			`;case`terminal`:return d`
				${T}
				background: ${M(`#90ee90`)} right 6px center no-repeat #1a1a1a;
				color: #90ee90;
				font-family: ${m};
				letter-spacing: 0.02em;

				${v(-3)}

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
				${T}
				color: ${_.windowText};
				${P(t)}
			`}},I=l.div`
	position: relative;
	display: inline-block;
	width: 100%;
	font-family: ${h};
`,L=l.select`
	${E}
	width: auto;
	min-width: ${e=>e.$size===`small`?`150px`:`200px`};
	height: ${e=>A[e.$size].height}px;
	font-size: ${e=>A[e.$size].fontSize};
	padding: 0 20px 0 4px;
	outline: none;
	cursor: default;

	option {
		font-family: ${h};
		background: ${_.window};
		color: ${_.windowText};
		padding: 2px 6px;
	}

	${e=>F(e.$variant,e.$size)}
`,R=l.button`
	position: absolute;
	box-sizing: border-box;
	right: 18px;
	top: 2px;
	bottom: 2px;
	width: 16px;
	margin: 0;
	padding: 0;
	background: ${N} center no-repeat ${_.buttonFace};
	${x}
	${v(-3)}
	color: ${_.buttonText};
	cursor: pointer;

	&:active:not(:disabled) {
		${w}
		background-position: calc(50% + 1px) calc(50% + 1px);
	}

	&:disabled {
		cursor: not-allowed;
	}
`,z=l.div`
	display: inline-flex;
	flex-direction: column;
	position: relative;
	font-family: ${h};
`,B=l.label`
	${D}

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
`,V=l.span`
	${j}
`})))()}var U,W;function G(){return(G=e((()=>{U=t(),a(),n(),H(),c(),W=(0,U.forwardRef)(({id:e,className:t,variant:n=`classic`,size:a=`medium`,sx:c,label:l,children:u,disabled:d=!1,errorMessage:f,required:p=!1,clearable:m=!0,onChange:h,value:g,defaultValue:_,"aria-describedby":v,...y},b)=>{let x=g!==void 0,S=(0,U.useRef)(null),[C,w]=(0,U.useState)(_===void 0?``:String(_)),T=x?g:C,E=(0,U.useId)(),D=e??E,O=`${D}-error`,k=e=>{x||w(e.target.value),h&&h(e)},A=()=>{let e=S.current;e&&(e.value=``,e.dispatchEvent(new Event(`change`,{bubbles:!0})))},j={"aria-label":l?void 0:`Select an option`,"aria-disabled":d||void 0,"aria-invalid":f?!0:void 0,"aria-required":p||void 0,"aria-describedby":r(v,f?O:void 0)||void 0};return s(z,{sx:c,className:r(`select-root`,t,i),children:[l&&o(B,{htmlFor:D,$variant:n,className:`select-label`,title:l,children:l}),s(I,{children:[o(L,{id:D,ref:e=>{S.current=e,typeof b==`function`?b(e):b&&(b.current=e)},$variant:n,$size:a,className:`select-input`,disabled:d,required:p,value:T??``,onChange:k,...j,...y,children:u}),m&&T&&!p&&!d&&o(R,{type:`button`,className:`select-clear-button`,onClick:A,"aria-label":`Remove button`})]}),f&&o(V,{id:O,className:`select-error`,children:f})]})}),W.displayName=`Select`})))()}export{G as n,W as t};