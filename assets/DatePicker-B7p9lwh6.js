import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{a as d,n as f,r as p}from"./fonts-B09Zz13y.js";import{a as m,r as h}from"./system-DvI7BH9r.js";import{a as g,n as _,r as v}from"./states-CK0wJDVQ.js";import{n as y,s as b}from"./bevels-DJGcmqhU.js";import{n as x,t as ee}from"./Select-Dloysper.js";import{n as S,t as te}from"./NumberInput-_TuuAnbV.js";var C,w,T,E,D,O,k;function A(){return(A=e((()=>{u(),y(),d(),v(),m(),C=l.div`
	display: inline-block;
	padding: 8px;
	background: ${h.buttonFace};
	color: ${h.buttonText};
	font-family: ${p};
	font-size: ${f.SMALL};
`,w=l.div`
	display: flex;
	align-items: flex-start;
	gap: 6px;
	margin-bottom: 6px;

	.select-root {
		flex: 1;
		min-width: 0;
	}

	.select-input {
		box-sizing: border-box;
		width: 100%;
		min-width: 0;
	}

	.numberinput-root {
		flex: none;
		width: 64px;
	}
`,T=l.div`
	${b}
	padding: 1px;
	background: ${h.window};
`,E=l.table`
	border-collapse: collapse;
	border-spacing: 0;
	width: 100%;
	font: inherit;
`,D=l.td`
	height: 20px;
	padding: 0;
`,O=l.th`
	height: 18px;
	padding: 0;
	text-align: center;
	background: ${h.buttonFace};
	color: ${h.buttonText};
	font-weight: normal;
`,k=l.button`
	display: block;
	width: 100%;
	min-width: 26px;
	height: 20px;
	margin: 0;
	padding: 0;
	border: 0;
	border-radius: 0;
	background: transparent;
	color: ${h.windowText};
	font: inherit;
	cursor: default;

	${_(-1)}

	&:disabled {
		color: ${h.grayText};
	}

	${e=>e.$selected&&g}
`})))()}var j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{j=t(),a(),n(),S(),x(),A(),c(),M=(e,t,n)=>{let r=new Date(0);return r.setFullYear(e,t,n),r.setHours(0,0,0,0),r},N=e=>M(e.getFullYear(),e.getMonth(),e.getDate()),P=(e,t)=>M(e.getFullYear(),e.getMonth(),e.getDate()+t),F=(e,t)=>M(e,t+1,0).getDate(),I=(e,t,n)=>{let r=M(t,n,1),i=F(r.getFullYear(),r.getMonth());return M(r.getFullYear(),r.getMonth(),Math.min(e.getDate(),i))},L=Array.from({length:12},(e,t)=>t),R=Array.from({length:7},(e,t)=>t),z=Array.from({length:6},(e,t)=>t),B=(0,j.forwardRef)(({value:e,defaultValue:t=null,onChange:n,min:a,max:c,weekStartsOn:l=0,locale:u=`en-US`,disabled:d=!1,monthLabel:f=`Month`,yearLabel:p=`Year`,nextYearLabel:m=`Next year`,previousYearLabel:h=`Previous year`,today:g,className:_,sx:v,onKeyDown:y,...b},x)=>{let S=a?N(a).getTime():-1/0,A=c?N(c).getTime():1/0,B=e=>e.getTime()<S?new Date(S):e.getTime()>A?new Date(A):e,V=e!==void 0,[ne,re]=(0,j.useState)(t),H=V?e:ne,U=H?N(H).getTime():null,[ie]=(0,j.useState)(()=>N(new Date)),W=g?N(g):ie,[ae,G]=(0,j.useState)(()=>U===null?W:new Date(U)),K=B(ae),[oe,se]=(0,j.useState)(U);U!==oe&&(se(U),U!==null&&G(new Date(U)));let q=K.getFullYear(),J=K.getMonth(),Y=(0,j.useMemo)(()=>{let e=new Intl.DateTimeFormat(u,{month:`long`}),t=new Intl.DateTimeFormat(u,{weekday:`narrow`}),n=new Intl.DateTimeFormat(u,{weekday:`long`}),r=e=>M(2021,0,3+e);return{months:L.map(t=>e.format(M(2021,t,1))),weekdays:R.map(e=>({narrow:t.format(r(e)),long:n.format(r(e))})),day:new Intl.DateTimeFormat(u,{dateStyle:`full`}),title:new Intl.DateTimeFormat(u,{month:`long`,year:`numeric`})}},[u]),X=(0,j.useRef)(null),Z=(0,j.useRef)(!1);(0,j.useEffect)(()=>{Z.current&&(Z.current=!1,X.current?.querySelector(`button[tabindex="0"]`)?.focus())},[K]);let ce=e=>{G(e),e.getTime()!==U&&(V||re(e),n?.(new Date(e)))},le=e=>{let t=B(e);t.getTime()!==K.getTime()&&(Z.current=!0,G(t))},ue=e=>{if(y?.(e),e.defaultPrevented||!X.current?.contains(e.target))return;let t=(K.getDay()-l+7)%7,n=e.shiftKey?12:1,r={ArrowLeft:()=>P(K,-1),ArrowRight:()=>P(K,1),ArrowUp:()=>P(K,-7),ArrowDown:()=>P(K,7),Home:()=>P(K,-t),End:()=>P(K,6-t),PageUp:()=>I(K,q,J-n),PageDown:()=>I(K,q,J+n)};e.key in r&&(e.preventDefault(),le(r[e.key]()))},Q=a?a.getFullYear():1,$=c?c.getFullYear():9999,de=e=>M(q,e+1,0).getTime()>=S&&M(q,e,1).getTime()<=A,fe=(M(q,J,1).getDay()-l+7)%7,pe=F(q,J);return s(C,{ref:x,role:`group`,sx:v,className:r(`datepicker-root`,_,i),...b,onKeyDown:ue,children:[s(w,{className:`datepicker-header`,children:[o(ee,{variant:`classic`,size:`small`,"aria-label":f,clearable:!1,disabled:d,value:String(J),onChange:e=>G(B(I(K,q,Number(e.target.value)))),children:Y.months.map((e,t)=>o(`option`,{value:t,disabled:!de(t),children:e},t))}),o(te,{size:`small`,"aria-label":p,incrementLabel:m,decrementLabel:h,disabled:d,min:Q,max:$,value:q,onChange:e=>{e!==null&&Number.isInteger(e)&&(e<Q||e>$||G(B(I(K,e,J))))}})]}),o(T,{className:`datepicker-calendar`,children:s(E,{ref:X,role:`grid`,"aria-label":Y.title.format(K),"aria-disabled":d||void 0,children:[o(`thead`,{children:o(`tr`,{children:R.map(e=>{let t=Y.weekdays[(e+l)%7];return o(O,{scope:`col`,"aria-label":t.long,children:t.narrow},e)})})}),o(`tbody`,{children:z.map(e=>o(`tr`,{children:R.map(t=>{let n=e*7+t-fe+1;if(n<1||n>pe)return o(D,{},t);let r=M(q,J,n),i=r.getTime(),a=i===U;return o(D,{role:`gridcell`,"aria-selected":a,children:o(k,{type:`button`,$selected:a,tabIndex:i===K.getTime()?0:-1,"aria-label":Y.day.format(r),"aria-current":i===W.getTime()?`date`:void 0,disabled:d||i<S||i>A,onClick:()=>ce(r),children:n})},t)})},e))})]})})]})}),B.displayName=`DatePicker`})))()}export{V as n,B as t};