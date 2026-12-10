import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{n as d,r as f}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as p,r as m}from"./fonts-B09Zz13y.js";import{a as h,r as g}from"./system-DvI7BH9r.js";import{a as _,n as v,r as y}from"./states-CK0wJDVQ.js";import{a as b,n as x}from"./getColorScheme-BUj_cEWT.js";import{a as S,n as C,r as w}from"./bevels-DJGcmqhU.js";import{n as T,r as E}from"./scrollbars-BkVmwXX8.js";import{a as D,d as O,f as k,l as A,t as j,u as M}from"./fieldStyles-DP1-7ibv.js";var N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{f(),u(),C(),p(),E(),y(),h(),b(),O(),N=l.div`
	position: relative;
	display: inline-flex;
	flex-direction: column;
	width: auto;
	font-family: ${m};
`,P=l.input`
	${D}
	width: auto;
	min-width: ${e=>e.$size===`small`?`150px`:`200px`};
	${e=>A(k(e.$size)?e.$size:`medium`)}

	/* Both variants are white fields: filled is sunken, outlined is flat. */
	${e=>M(e.$variant===`outlined`?`outlined`:`classic`)}

	/* Only a colour the consumer asked for is drawn, as a ring on focus. */
	${e=>{if(!e.$color)return null;let t=e.$color===`greyscale`?g.buttonShadow:x(e.$color,e.theme);return d`
			&:focus {
				outline: 1px solid ${t};
				${e.$variant===`outlined`&&`border-color: ${t};`}
			}
		`}}
`,F=l.div`
	position: absolute;
	top: 100%;
	left: 0;
	right: 0;
	z-index: 1000;
	box-sizing: border-box;
	background: ${g.window};
	border: 1px solid ${g.windowFrame};
	max-height: 200px;
	overflow-y: auto;
	display: block;
	font-family: ${m};
	font-size: 11px;

	${T}
`,I=l.div`
	padding: 1px 4px;
	cursor: default;
	font-family: ${m};
	font-size: 11px;
	line-height: 13px;
	color: ${g.windowText};
	background: ${g.window};
	border: none;

	${e=>e.$highlighted&&_}

	&:hover {
		${_}
	}
`,L=l.div`
	padding: 1px 4px;
	font-size: 11px;
	line-height: 13px;
	color: ${g.windowText};
	cursor: default;
`,R=N,z=F,B=I,V=l.button`
	position: absolute;
	box-sizing: border-box;
	right: 2px;
	top: 2px;
	bottom: 2px;
	width: 16px;
	margin: 0;
	padding: 0;
	background: ${j} center no-repeat ${g.buttonFace};
	${S}
	/* The X is drawn as a pixel glyph; the text child stays for readers. */
	font-size: 0;
	color: transparent;
	cursor: pointer;

	&:active:not(:disabled) {
		${w}
		background-position: calc(50% + 1px) calc(50% + 1px);
	}

	${v(-3)}

	&:focus-visible {
		outline-color: ${g.windowFrame};
	}

	&:disabled {
		cursor: not-allowed;
	}
`})))()}var U,W,G;function K(){return(K=e((()=>{U=t(),a(),n(),H(),c(),W=[],G=(0,U.forwardRef)(({suggestions:e=W,onSuggestionSelect:t,value:n,defaultValue:a,onChange:c,onBlur:l,onKeyDown:u,variant:d=`filled`,size:f=`medium`,color:p,noResultsMessage:m=`No suggestions`,clearable:h=!0,className:g,sx:_,...v},y)=>{let b=(0,U.useRef)(null),x=`autocomplete-suggestions-${(0,U.useId)()}`,S=n!==void 0,[C,w]=(0,U.useState)(a===void 0?``:String(a)),T=S?n:C,E=e=>{S||w(e),c?.(e)},[D,O]=(0,U.useState)(!1),[k,A]=(0,U.useState)(-1),[j,M]=(0,U.useState)(!1),N=j&&!!T,F=(0,U.useMemo)(()=>{let t=T.toLowerCase();return e.filter(e=>e.toLowerCase().includes(t))},[T,e]);(0,U.useEffect)(()=>{A(-1)},[e]),(0,U.useEffect)(()=>{if(b.current){let e=Array.from(b.current.childNodes)[k];if(e){let t=e.offsetTop,n=t+e.clientHeight,r=b.current.scrollTop;n>r+b.current.clientHeight?b.current.scrollTop=n-b.current.clientHeight:t<r&&(b.current.scrollTop=t)}}},[k]);let I=()=>{M(!1),A(-1)},H=e=>{E(e),I(),t?.(e)},G=e=>{E(e.target.value),M(!0),A(-1)},K=e=>{if(u?.(e),e.defaultPrevented)return;let t=F.length;if((e.key===`ArrowDown`||e.key===`ArrowUp`)&&!j&&T)e.preventDefault(),M(!0);else if(e.key===`ArrowDown`)e.preventDefault(),N&&t>0&&A((k+1)%t);else if(e.key===`ArrowUp`)e.preventDefault(),N&&t>0&&A(k>0?k-1:t-1);else if(e.key===`Enter`){let t=N?F[k]:void 0;t!==void 0&&(e.preventDefault(),H(t))}else e.key===`Escape`&&I()},q=e=>{l?.(e),e.defaultPrevented||D||I()},J=()=>{O(!0)},Y=()=>{O(!1)},X=e=>`${x}-option-${e}`,Z=N&&k>=0&&F[k]?X(k):void 0;return s(R,{className:r(`autocomplete-root`,g,i),sx:_,children:[o(P,{$variant:d,$size:f,$color:p,ref:y,className:`autocomplete-input`,...v,value:T,onBlur:q,onChange:G,onKeyDown:K,role:`combobox`,"aria-expanded":N,"aria-controls":N?x:void 0,"aria-autocomplete":`list`,"aria-activedescendant":Z}),N&&o(z,{ref:b,id:x,role:`listbox`,onMouseDown:J,onMouseUp:Y,className:`autocomplete-suggestions`,children:F.length>0?F.map((e,t)=>o(B,{id:X(t),role:`option`,"aria-selected":t===k,$highlighted:t===k,onClick:()=>H(e),onMouseEnter:()=>A(t),className:t===k?`active-suggestion`:void 0,children:e},e)):o(L,{role:`status`,"aria-live":`polite`,children:m})}),h&&T&&!v.disabled&&o(V,{type:`button`,className:`autocomplete-clear-button`,onClick:()=>E(``),"aria-label":`Clear input`,children:`×`})]})}),G.displayName=`Autocomplete`})))()}export{K as n,G as t};