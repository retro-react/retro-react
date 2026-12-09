import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Ch6ambxs.js";import{D as r,E as i,O as a,k as o,n as s,r as c,t as l}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as u,t as d}from"./emotion-styled.browser.esm-CmT20dOv.js";import{i as f,n as p,r as m}from"./emotion-react.browser.esm-ButOzGB-.js";import{a as h,n as g,r as _}from"./fonts-B09Zz13y.js";import{C as v,E as y,T as b,t as x,x as S}from"./colors-TRrPGWVN.js";import{i as C,n as w,r as T,t as E}from"./states-lnDFILZy.js";import{a as D,n as O,r as k,s as A}from"./bevels-D-iL6tW6.js";var j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=t((()=>{m(),d(),O(),y(),h(),T(),j=f`
	from {
		transform: rotate(0deg);
	}
	to {
		transform: rotate(360deg);
	}
`,M=u.div`
	font-family: ${_};
	margin-bottom: 2px;
	background-color: ${v};
`,N=u.button`
	display: flex;
	justify-content: space-between;
	align-items: center;
	box-sizing: border-box;
	min-height: 23px;
	margin: 0;
	background-color: ${v};
	${D};
	padding: 3px 6px;
	font-size: ${g.NORMAL};
	font-weight: normal;
	font-family: ${_};
	line-height: 13px;
	color: ${x};
	width: 100%;
	cursor: ${e=>e.$disabled?`not-allowed`:`pointer`};
	text-align: left;

	&:active:not(:disabled) {
		${k};
		padding: 4px 5px 2px 7px;
	}

	${w(-4)}

	&:disabled {
		cursor: not-allowed;
		${E}
	}
`,P=u.div`
	display: flex;
	align-items: center;
	gap: 6px;
	flex: 1;
	min-width: 0;
`,F=u.span`
	display: inline-flex;
	align-items: center;
	font-size: 11px;
	line-height: 1;
	flex-shrink: 0;
`,I=u.span`
	font-size: inherit;
	font-weight: inherit;
	color: inherit;
	flex: 1;
	min-width: 0;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
`,L=u.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	font-size: 8px;
	line-height: 1;
	color: ${x};
	margin-left: 8px;
	min-width: 12px;
	height: 12px;
	flex-shrink: 0;

	${e=>e.$loading&&p`
			animation: ${j} 1s linear infinite;
			${C}
		`}
`,R=u.div`
	overflow: hidden;
	max-height: ${e=>e.$isOpen?e.$maxHeight:`0`};
	/* Hidden when closed so its content leaves the tab order. */
	visibility: ${e=>e.$isOpen?`visible`:`hidden`};

	${e=>e.$animated&&p`
			transition:
				max-height 0.15s ease-out,
				visibility 0s linear ${e.$isOpen?`0s`:`0.15s`};
			${C}
		`}
`,z=u.div`
	box-sizing: border-box;
	margin-top: 2px;
	padding: 6px 8px;
	background-color: ${S};
	${A}
	font-size: ${g.NORMAL};
	line-height: 1.4;
	color: ${x};
`,B=u.div`
	display: flex;
	align-items: center;
	gap: 8px;
	color: ${b};
	font-style: italic;
	padding: 8px 0;
`,V=u.span`
	display: inline-block;
	animation: ${j} 1s linear infinite;
	${C}
`})))()}var U,W;function G(){return(G=t((()=>{U=e(n()),o(),r(),H(),l(),W=(0,U.forwardRef)(({id:e,className:t,title:n=``,icon:r,children:o=void 0,defaultOpen:l=!1,open:u,disabled:d=!1,loading:f=!1,onToggle:p,onOpenChange:m,animated:h=!0,expandIcon:g,collapseIcon:_,sxHeader:v,sx:y,...b},x)=>{let[S,C]=(0,U.useState)(l),w=u!==void 0,T=u??S,[E,D]=(0,U.useState)(`0px`),O=(0,U.useRef)(null),k=(0,U.useId)(),A=e??k,j=`${A}-header`,H=`${A}-content`,W=(0,U.useCallback)(()=>{O.current&&D(`${O.current.scrollHeight}px`)},[]);(0,U.useEffect)(()=>(W(),window.addEventListener(`resize`,W),()=>{window.removeEventListener(`resize`,W)}),[W,o,f]);let G=()=>{if(d||f)return;let e=!T;w||C(e),p?.(e),m?.(e)},K=e=>{d||f||(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),G())},q=()=>f?`⧗`:T?_??`▼`:g??`▶`;return c(M,{ref:x,id:e,sx:y,"data-state":T?`open`:`closed`,"data-disabled":d?``:void 0,className:i(`accordion-root`,t,a),...b,children:[c(N,{type:`button`,id:j,onClick:G,onKeyDown:K,$disabled:d,$loading:f,sx:v,"aria-expanded":T,"aria-controls":H,"aria-disabled":d,disabled:d,className:`accordion-header`,tabIndex:d?-1:0,children:[c(P,{children:[r&&s(F,{children:r}),s(I,{children:n})]}),s(L,{$isOpen:T,$loading:f,children:q()})]}),s(R,{ref:O,$isOpen:T,$maxHeight:E,$animated:h,role:`region`,"aria-labelledby":j,"aria-hidden":!T,id:H,className:`accordion-content`,children:s(z,{children:f?c(B,{children:[s(V,{children:`⧗`}),s(`span`,{children:`Loading...`})]}):o})})]})}),W.displayName=`Accordion`})))()}export{G as n,W as t};