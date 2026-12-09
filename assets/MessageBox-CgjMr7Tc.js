import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t,n,t as r}from"./iframe-Ch6ambxs.js";import{D as i,E as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as l,t as u}from"./emotion-styled.browser.esm-CmT20dOv.js";import"./theme-ui-jsx-runtime.browser.esm-BNtpTKc5.js";import{E as d,t as f,x as p}from"./colors-TRrPGWVN.js";import{n as m,t as h}from"./Button-bwgY7iBi.js";import{n as g,t as _}from"./Modal-DeiOa7vl.js";var v,y,b,x;function S(){return(S=e((()=>{u(),v=l.div`
	display: flex;
	align-items: flex-start;
	gap: 12px;
	max-width: 420px;
`,y=l.div`
	flex: none;
	width: 32px;
	height: 32px;

	svg {
		display: block;
	}
`,b=l.div`
	flex: 1;
	min-width: 0;
	min-height: 32px;
	display: flex;
	align-items: center;
	overflow-wrap: anywhere;
`,x=l.div`
	display: flex;
	justify-content: center;
	gap: 6px;
	margin-top: 14px;
`})))()}var C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{C=t(),d(),i(),m(),g(),S(),n(),c(),w={borderColor:f,boxShadow:`inset 1px 1px 0 #ffffff, inset -1px -1px 0 #000000, inset 2px 2px 0 #dfdfdf, inset -2px -2px 0 #808080`},T={ok:[`ok`],okCancel:[`ok`,`cancel`],yesNo:[`yes`,`no`],yesNoCancel:[`yes`,`no`,`cancel`],retryCancel:[`retry`,`cancel`]},E={ok:`OK`,cancel:`Cancel`,yes:`Yes`,no:`No`,retry:`Retry`},D=`#0000ff`,O=`#ff0000`,k=`#ffff00`,A=(e,t,n)=>e.flatMap((e,r)=>Array.from(e,(e,i)=>e===`#`?`M${t+i*2} ${n+r*2}h2v2h-2z`:``)).join(``),j={info:s(r.Fragment,{children:[o(`circle`,{cx:`16`,cy:`16`,r:`14`,fill:D,stroke:f,strokeWidth:`2`}),o(`path`,{fill:p,d:A([`.##.`,`.##.`,`....`,`###.`,`.##.`,`.##.`,`.##.`,`####`],12,8)})]}),warning:s(r.Fragment,{children:[o(`path`,{d:`M16 3L30 29H2z`,fill:k,stroke:f,strokeWidth:`2`,strokeLinejoin:`miter`}),o(`path`,{fill:f,d:A([`##`,`##`,`##`,`##`,`##`,`..`,`##`],14,11)})]}),error:s(r.Fragment,{children:[o(`circle`,{cx:`16`,cy:`16`,r:`14`,fill:O,stroke:f,strokeWidth:`2`}),o(`path`,{fill:p,d:A([`##....##`,`.##..##.`,`..####..`,`...##...`,`..####..`,`.##..##.`,`##....##`],8,9)})]}),question:s(r.Fragment,{children:[o(`path`,{d:`M9 22L7 31L17 24z`,fill:p,stroke:f,strokeWidth:`2`}),o(`circle`,{cx:`16`,cy:`14`,r:`12`,fill:p,stroke:f,strokeWidth:`2`}),o(`path`,{d:`M10 22L9 28L16 24z`,fill:p}),o(`path`,{fill:D,d:A([`.###.`,`##.##`,`...##`,`..##.`,`.##..`,`.....`,`.##..`],11,7)})]})},M=(0,C.forwardRef)(({className:e,children:t,icon:n,buttons:r=`ok`,onAction:i,onClose:c,defaultButton:l,labels:u,onKeyDown:d,...f},p)=>{let m=(0,C.useId)(),g=T[r],S=l!==void 0&&g.includes(l)?l:g[0],D=g.includes(`cancel`)?`cancel`:void 0,[O,k]=(0,C.useState)(null);(0,C.useEffect)(()=>{O?.focus()},[O]);let A=(e,t)=>{e&&i?.(e),c?.(t)};return s(_,{ref:p,role:`alertdialog`,"aria-describedby":m,className:a(`messagebox-root`,e),onClose:e=>A(D,e),onKeyDown:e=>{d?.(e),e.defaultPrevented||e.key!==`Enter`||e.nativeEvent.isComposing||e.target.closest(`button, a, textarea`)||(e.preventDefault(),A(S,e.nativeEvent))},...f,children:[s(v,{children:[n!=null&&n!==!1&&o(y,{className:`messagebox-icon`,"aria-hidden":`true`,children:typeof n==`string`&&Object.prototype.hasOwnProperty.call(j,n)?o(`svg`,{width:`32`,height:`32`,viewBox:`0 0 32 32`,shapeRendering:`crispEdges`,focusable:`false`,children:j[n]}):n}),o(b,{className:`messagebox-message`,children:o(`div`,{id:m,children:t})})]}),o(x,{className:`messagebox-buttons`,children:g.map(e=>o(h,{ref:e===S?k:void 0,type:`button`,variant:`secondary`,"data-default":e===S||void 0,sx:e===S?w:void 0,onClick:t=>A(e,t),children:u?.[e]??E[e]},e))})]})}),M.displayName=`MessageBox`})))()}export{N as n,M as t};