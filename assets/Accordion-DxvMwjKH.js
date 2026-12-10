import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Dh0sGHMO.js";import{D as r,E as i,O as a,k as o,n as s,r as c,t as l}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as u,t as d}from"./emotion-styled.browser.esm-Clpgacgy.js";import{i as f,n as p,r as m}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as h,n as g,r as _}from"./fonts-B09Zz13y.js";import{a as v,r as y}from"./system-DvI7BH9r.js";import{i as b,n as x,r as S,t as C}from"./states-CK0wJDVQ.js";import{a as w,n as T,r as E,s as D}from"./bevels-DJGcmqhU.js";var O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=t((()=>{m(),d(),T(),h(),S(),v(),O=f`
	from {
		transform: rotate(0deg);
	}
	to {
		transform: rotate(360deg);
	}
`,k=u.div`
	font-family: ${_};
	margin-bottom: 2px;
	background-color: ${y.buttonFace};
`,A=u.button`
	display: flex;
	justify-content: space-between;
	align-items: center;
	box-sizing: border-box;
	min-height: 23px;
	margin: 0;
	background-color: ${y.buttonFace};
	${w};
	padding: 3px 6px;
	font-size: ${g.NORMAL};
	font-weight: normal;
	font-family: ${_};
	line-height: 13px;
	color: ${y.buttonText};
	width: 100%;
	cursor: ${e=>e.$disabled?`not-allowed`:`pointer`};
	text-align: left;

	&:active:not(:disabled) {
		${E};
		padding: 4px 5px 2px 7px;
	}

	${x(-4)}

	&:disabled {
		cursor: not-allowed;
		${C}
	}
`,j=u.div`
	display: flex;
	align-items: center;
	gap: 6px;
	flex: 1;
	min-width: 0;
`,M=u.span`
	display: inline-flex;
	align-items: center;
	font-size: 11px;
	line-height: 1;
	flex-shrink: 0;
`,N=u.span`
	font-size: inherit;
	font-weight: inherit;
	color: inherit;
	flex: 1;
	min-width: 0;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
`,P=u.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	font-size: 8px;
	line-height: 1;
	color: ${y.buttonText};
	margin-left: 8px;
	min-width: 12px;
	height: 12px;
	flex-shrink: 0;

	${e=>e.$loading&&p`
			animation: ${O} 1s linear infinite;
			${b}
		`}
`,F=u.div`
	overflow: hidden;
	max-height: ${e=>e.$isOpen?e.$maxHeight:`0`};
	/* Hidden when closed so its content leaves the tab order. */
	visibility: ${e=>e.$isOpen?`visible`:`hidden`};

	${e=>e.$animated&&p`
			transition:
				max-height 0.15s ease-out,
				visibility 0s linear ${e.$isOpen?`0s`:`0.15s`};
			${b}
		`}
`,I=u.div`
	box-sizing: border-box;
	margin-top: 2px;
	padding: 6px 8px;
	background-color: ${y.window};
	${D}
	font-size: ${g.NORMAL};
	line-height: 1.4;
	color: ${y.windowText};
`,L=u.div`
	display: flex;
	align-items: center;
	gap: 8px;
	/* Status text, not a disabled control: grey on white is too faint. */
	color: ${y.windowText};
	font-style: italic;
	padding: 8px 0;
`,R=u.span`
	display: inline-block;
	animation: ${O} 1s linear infinite;
	${b}
`})))()}var B,V;function H(){return(H=t((()=>{B=e(n()),o(),r(),z(),l(),V=(0,B.forwardRef)(({id:e,className:t,title:n=``,icon:r,children:o=void 0,defaultOpen:l=!1,open:u,disabled:d=!1,loading:f=!1,onToggle:p,onOpenChange:m,animated:h=!0,expandIcon:g,collapseIcon:_,sxHeader:v,sx:y,...b},x)=>{let[S,C]=(0,B.useState)(l),w=u!==void 0,T=u??S,[E,D]=(0,B.useState)(`0px`),O=(0,B.useRef)(null),z=(0,B.useId)(),V=e??z,H=`${V}-header`,U=`${V}-content`,W=(0,B.useCallback)(()=>{O.current&&D(`${O.current.scrollHeight}px`)},[]);(0,B.useEffect)(()=>(W(),window.addEventListener(`resize`,W),()=>{window.removeEventListener(`resize`,W)}),[W,o,f]);let G=()=>{if(d||f)return;let e=!T;w||C(e),p?.(e),m?.(e)},K=e=>{d||f||(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),G())},q=()=>f?`⧗`:T?_??`▼`:g??`▶`;return c(k,{ref:x,id:e,sx:y,"data-state":T?`open`:`closed`,"data-disabled":d?``:void 0,className:i(`accordion-root`,t,a),...b,children:[c(A,{type:`button`,id:H,onClick:G,onKeyDown:K,$disabled:d,$loading:f,sx:v,"aria-expanded":T,"aria-controls":U,"aria-disabled":d,disabled:d,className:`accordion-header`,tabIndex:d?-1:0,children:[c(j,{children:[r&&s(M,{children:r}),s(N,{children:n})]}),s(P,{$isOpen:T,$loading:f,children:q()})]}),s(F,{ref:O,$isOpen:T,$maxHeight:E,$animated:h,role:`region`,"aria-labelledby":H,"aria-hidden":!T,id:U,className:`accordion-content`,children:s(I,{children:f?c(L,{children:[s(R,{children:`⧗`}),s(`span`,{children:`Loading...`})]}):o})})]})}),V.displayName=`Accordion`})))()}export{H as n,V as t};