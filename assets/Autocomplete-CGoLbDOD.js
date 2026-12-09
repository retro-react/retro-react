import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as l,t as u}from"./emotion-styled.browser.esm-CmT20dOv.js";import{n as d,r as f}from"./emotion-react.browser.esm-ButOzGB-.js";import{a as p,r as m}from"./fonts-B09Zz13y.js";import{C as h,E as g,T as _,h as v,v as y}from"./colors-TRrPGWVN.js";import{a as b,n as x,r as S}from"./states-lnDFILZy.js";import{a as C,n as w,r as T}from"./bevels-D-iL6tW6.js";import{n as E,r as D}from"./scrollbars-C9vmfB-j.js";import{n as O,r as k}from"./getColorScheme-BhD-yfZJ.js";import{a as A,d as j,f as M,l as N,t as P,u as F}from"./fieldStyles-Chm2U6Kz.js";var I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{f(),u(),w(),g(),p(),D(),S(),k(),j(),I=l.div`
	position: relative;
	display: inline-flex;
	flex-direction: column;
	width: auto;
	font-family: ${m};
`,L=l.input`
	${A}
	width: auto;
	min-width: ${e=>e.$size===`small`?`150px`:`200px`};
	${e=>N(M(e.$size)?e.$size:`medium`)}

	/* Both variants are white fields: filled is sunken, outlined is flat. */
	${e=>F(e.$variant===`outlined`?`outlined`:`classic`)}

	/* Only a colour the consumer asked for is drawn, as a ring on focus. */
	${e=>{if(!e.$color)return null;let t=e.$color===`greyscale`?_:O(e.$color,e.theme);return d`
			&:focus {
				outline: 1px solid ${t};
				${e.$variant===`outlined`&&`border-color: ${t};`}
			}
		`}}
`,R=l.div`
	position: absolute;
	top: 100%;
	left: 0;
	right: 0;
	z-index: 1000;
	box-sizing: border-box;
	background: ${y};
	border: 1px solid ${v};
	max-height: 200px;
	overflow-y: auto;
	display: block;
	font-family: ${m};
	font-size: 11px;

	${E}
`,z=l.div`
	padding: 1px 4px;
	cursor: default;
	font-family: ${m};
	font-size: 11px;
	line-height: 13px;
	color: ${v};
	background: ${y};
	border: none;

	${e=>e.$highlighted&&b}

	&:hover {
		${b}
	}
`,B=l.div`
	padding: 1px 4px;
	font-size: 11px;
	line-height: 13px;
	color: ${v};
	cursor: default;
`,V=I,H=R,U=z,W=l.button`
	position: absolute;
	box-sizing: border-box;
	right: 2px;
	top: 2px;
	bottom: 2px;
	width: 16px;
	margin: 0;
	padding: 0;
	background: ${P} center no-repeat ${h};
	${C}
	/* The X is drawn as a pixel glyph; the text child stays for readers. */
	font-size: 0;
	color: transparent;
	cursor: pointer;

	&:active:not(:disabled) {
		${T}
		background-position: calc(50% + 1px) calc(50% + 1px);
	}

	${x(-3)}

	&:focus-visible {
		outline-color: ${v};
	}

	&:disabled {
		cursor: not-allowed;
	}
`})))()}var K,q,J;function Y(){return(Y=e((()=>{K=t(),a(),n(),G(),c(),q=[],J=(0,K.forwardRef)(({suggestions:e=q,onSuggestionSelect:t,value:n,defaultValue:a,onChange:c,onBlur:l,onKeyDown:u,variant:d=`filled`,size:f=`medium`,color:p,noResultsMessage:m=`No suggestions`,clearable:h=!0,className:g,sx:_,...v},y)=>{let b=(0,K.useRef)(null),x=`autocomplete-suggestions-${(0,K.useId)()}`,S=n!==void 0,[C,w]=(0,K.useState)(a===void 0?``:String(a)),T=S?n:C,E=e=>{S||w(e),c?.(e)},[D,O]=(0,K.useState)(!1),[k,A]=(0,K.useState)(-1),[j,M]=(0,K.useState)(!1),N=j&&!!T,P=(0,K.useMemo)(()=>{let t=T.toLowerCase();return e.filter(e=>e.toLowerCase().includes(t))},[T,e]);(0,K.useEffect)(()=>{A(-1)},[e]),(0,K.useEffect)(()=>{if(b.current){let e=Array.from(b.current.childNodes)[k];if(e){let t=e.offsetTop,n=t+e.clientHeight,r=b.current.scrollTop;n>r+b.current.clientHeight?b.current.scrollTop=n-b.current.clientHeight:t<r&&(b.current.scrollTop=t)}}},[k]);let F=()=>{M(!1),A(-1)},I=e=>{E(e),F(),t?.(e)},R=e=>{E(e.target.value),M(!0),A(-1)},z=e=>{if(u?.(e),e.defaultPrevented)return;let t=P.length;if((e.key===`ArrowDown`||e.key===`ArrowUp`)&&!j&&T)e.preventDefault(),M(!0);else if(e.key===`ArrowDown`)e.preventDefault(),N&&t>0&&A((k+1)%t);else if(e.key===`ArrowUp`)e.preventDefault(),N&&t>0&&A(k>0?k-1:t-1);else if(e.key===`Enter`){let t=N?P[k]:void 0;t!==void 0&&(e.preventDefault(),I(t))}else e.key===`Escape`&&F()},G=e=>{l?.(e),e.defaultPrevented||D||F()},J=()=>{O(!0)},Y=()=>{O(!1)},X=e=>`${x}-option-${e}`,Z=N&&k>=0&&P[k]?X(k):void 0;return s(V,{className:r(`autocomplete-root`,g,i),sx:_,children:[o(L,{$variant:d,$size:f,$color:p,ref:y,className:`autocomplete-input`,...v,value:T,onBlur:G,onChange:R,onKeyDown:z,role:`combobox`,"aria-expanded":N,"aria-controls":N?x:void 0,"aria-autocomplete":`list`,"aria-activedescendant":Z}),N&&o(H,{ref:b,id:x,role:`listbox`,onMouseDown:J,onMouseUp:Y,className:`autocomplete-suggestions`,children:P.length>0?P.map((e,t)=>o(U,{id:X(t),role:`option`,"aria-selected":t===k,$highlighted:t===k,onClick:()=>I(e),onMouseEnter:()=>A(t),className:t===k?`active-suggestion`:void 0,children:e},e)):o(B,{role:`status`,"aria-live":`polite`,children:m})}),h&&T&&!v.disabled&&o(W,{type:`button`,className:`autocomplete-clear-button`,onClick:()=>E(``),"aria-label":`Clear input`,children:`×`})]})}),J.displayName=`Autocomplete`})))()}export{Y as n,J as t};