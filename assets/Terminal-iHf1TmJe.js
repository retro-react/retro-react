import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{a as d,t as f}from"./fonts-B09Zz13y.js";import{h as p,n as m,p as h,w as g}from"./colors-DD98Y1UO.js";import{i as _,r as v}from"./states-CK0wJDVQ.js";import{o as y,r as b,t as x}from"./retroEffects-U_FeLLey.js";var S,C;function w(){return(w=e((()=>{u(),g(),d(),v(),b(),S=l.div`
	font-family: ${f};
	box-sizing: border-box;
	background-color: ${p};
	position: relative;
	padding: 16px;
	border-radius: 0;
	color: ${m};
	font-size: 12px;
	line-height: 1.2;
	white-space: pre-wrap;
	max-width: 100%;
	overflow-x: auto;
	overflow-y: auto;
	cursor: text;
	max-height: 300px;

	/* Apply authentic CRT effects */
	${x}
	${y}
	${_}
	
	/* Authentic CRT border */
	border: 4px solid ${h};
	box-shadow:
		inset 0 0 10px rgba(0, 255, 65, 0.3),
		0 0 20px rgba(0, 0, 0, 0.8);

	/* Authentic character spacing */
	letter-spacing: 0.05em;

	/* Ensure text appears above CRT effects */
	& > * {
		position: relative;
		z-index: 3;
	}
`,C=l.input`
	font-family: ${f};
	background-color: transparent;
	border: none;
	color: ${m};
	font-size: 12px;
	outline: none;
	width: 80%;
	letter-spacing: 0.05em;
`})))()}var T,E;function D(){return(D=e((()=>{T=t(),a(),n(),w(),c(),E=(0,T.forwardRef)(({id:e,className:t,prompt:n=`C:\\>`,onCommandSubmit:a,sx:c,getCurrentText:l,autoFocus:u=!0,inputLabel:d=`Terminal input`,onClick:f,...p},m)=>{let[h,g]=(0,T.useState)(``),[_,v]=(0,T.useState)([]),y=(0,T.useRef)(null),b=(0,T.useRef)(null),x=e=>{y.current=e,typeof m==`function`?m(e):m&&(m.current=e)},w=e=>{g(e.target.value),l&&l(e.target.value)},E=e=>{if(e.key===`Enter`&&!e.nativeEvent.isComposing){if(v(e=>[...e,{type:`input`,value:h}]),a){let e=a(h);if(e!==void 0){let t=Array.isArray(e)?e:[e];v(e=>[...e,...t.map(e=>({type:`output`,value:e}))])}}else v(e=>[...e,{type:`output`,value:h}]);g(``)}};return(0,T.useEffect)(()=>{let e=y.current;e&&_.length>0&&(e.scrollTop=e.scrollHeight)},[_]),(0,T.useEffect)(()=>{u&&b.current?.focus({preventScroll:!0})},[]),s(S,{ref:x,id:e,sx:c,className:r(`terminal-root`,t,i),...p,onClick:e=>{f?.(e),e.defaultPrevented||b.current?.focus()},children:[o(`div`,{className:`terminal-history`,role:`log`,children:_.map((e,t)=>s(`div`,{children:[e.type===`input`?s(`span`,{children:[n,` `]}):null,e.value]},t))}),s(`span`,{children:[n,` `]}),o(C,{value:h,onChange:w,onKeyDown:E,ref:b,"aria-label":d})]})}),E.displayName=`Terminal`})))()}export{D as n,E as t};