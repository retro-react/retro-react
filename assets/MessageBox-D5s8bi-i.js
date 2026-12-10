import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t,n,t as r}from"./iframe-Dh0sGHMO.js";import{D as i,E as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import"./theme-ui-jsx-runtime.browser.esm-D4qjGOaI.js";import{t as d,w as f,x as p}from"./colors-DD98Y1UO.js";import{a as m,r as h}from"./system-DvI7BH9r.js";import{n as g,t as _}from"./Button-Cr4Cl1H7.js";import{n as v,t as y}from"./Modal-JGHdNKlm.js";var b,x,S,C;function w(){return(w=e((()=>{u(),b=l.div`
	display: flex;
	align-items: flex-start;
	gap: 12px;
	max-width: 420px;
`,x=l.div`
	flex: none;
	width: 32px;
	height: 32px;

	svg {
		display: block;
	}
`,S=l.div`
	flex: 1;
	min-width: 0;
	min-height: 32px;
	display: flex;
	align-items: center;
	overflow-wrap: anywhere;
`,C=l.div`
	display: flex;
	justify-content: center;
	gap: 6px;
	margin-top: 14px;
`})))()}var T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{T=t(),f(),m(),i(),g(),v(),w(),n(),c(),E={borderColor:h.windowFrame,boxShadow:`inset 1px 1px 0 ${h.buttonHighlight}, inset -1px -1px 0 ${h.buttonDkShadow}, inset 2px 2px 0 ${h.buttonLight}, inset -2px -2px 0 ${h.buttonShadow}`},D={ok:[`ok`],okCancel:[`ok`,`cancel`],yesNo:[`yes`,`no`],yesNoCancel:[`yes`,`no`,`cancel`],retryCancel:[`retry`,`cancel`]},O={ok:`OK`,cancel:`Cancel`,yes:`Yes`,no:`No`,retry:`Retry`},k=`#0000ff`,A=`#ff0000`,j=`#ffff00`,M=(e,t,n)=>e.flatMap((e,r)=>Array.from(e,(e,i)=>e===`#`?`M${t+i*2} ${n+r*2}h2v2h-2z`:``)).join(``),N={info:s(r.Fragment,{children:[o(`circle`,{cx:`16`,cy:`16`,r:`14`,fill:k,stroke:d,strokeWidth:`2`}),o(`path`,{fill:p,d:M([`.##.`,`.##.`,`....`,`###.`,`.##.`,`.##.`,`.##.`,`####`],12,8)})]}),warning:s(r.Fragment,{children:[o(`path`,{d:`M16 3L30 29H2z`,fill:j,stroke:d,strokeWidth:`2`,strokeLinejoin:`miter`}),o(`path`,{fill:d,d:M([`##`,`##`,`##`,`##`,`##`,`..`,`##`],14,11)})]}),error:s(r.Fragment,{children:[o(`circle`,{cx:`16`,cy:`16`,r:`14`,fill:A,stroke:d,strokeWidth:`2`}),o(`path`,{fill:p,d:M([`##....##`,`.##..##.`,`..####..`,`...##...`,`..####..`,`.##..##.`,`##....##`],8,9)})]}),question:s(r.Fragment,{children:[o(`path`,{d:`M9 22L7 31L17 24z`,fill:p,stroke:d,strokeWidth:`2`}),o(`circle`,{cx:`16`,cy:`14`,r:`12`,fill:p,stroke:d,strokeWidth:`2`}),o(`path`,{d:`M10 22L9 28L16 24z`,fill:p}),o(`path`,{fill:k,d:M([`.###.`,`##.##`,`...##`,`..##.`,`.##..`,`.....`,`.##..`],11,7)})]})},P=(0,T.forwardRef)(({className:e,children:t,icon:n,buttons:r=`ok`,onAction:i,onClose:c,defaultButton:l,labels:u,onKeyDown:d,...f},p)=>{let m=(0,T.useId)(),h=D[r],g=l!==void 0&&h.includes(l)?l:h[0],v=h.includes(`cancel`)?`cancel`:void 0,[w,k]=(0,T.useState)(null);(0,T.useEffect)(()=>{w?.focus()},[w]);let A=(e,t)=>{e&&i?.(e),c?.(t)};return s(y,{ref:p,role:`alertdialog`,"aria-describedby":m,className:a(`messagebox-root`,e),onClose:e=>A(v,e),onKeyDown:e=>{d?.(e),e.defaultPrevented||e.key!==`Enter`||e.nativeEvent.isComposing||e.target.closest(`button, a, textarea`)||(e.preventDefault(),A(g,e.nativeEvent))},...f,children:[s(b,{children:[n!=null&&n!==!1&&o(x,{className:`messagebox-icon`,"aria-hidden":`true`,children:typeof n==`string`&&Object.prototype.hasOwnProperty.call(N,n)?o(`svg`,{width:`32`,height:`32`,viewBox:`0 0 32 32`,shapeRendering:`crispEdges`,focusable:`false`,children:N[n]}):n}),o(S,{className:`messagebox-message`,children:o(`div`,{id:m,children:t})})]}),o(C,{className:`messagebox-buttons`,children:h.map(e=>o(_,{ref:e===g?k:void 0,type:`button`,variant:`secondary`,"data-default":e===g||void 0,sx:e===g?E:void 0,onClick:t=>A(e,t),children:u?.[e]??O[e]},e))})]})}),P.displayName=`MessageBox`})))()}export{F as n,P as t};