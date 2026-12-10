import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{a as d,r as f}from"./fonts-B09Zz13y.js";import{a as p,n as m,r as h}from"./system-DvI7BH9r.js";import{r as g,t as _}from"./states-CK0wJDVQ.js";import{a as v,n as ee,r as te,s as y}from"./bevels-DJGcmqhU.js";import{c as b,d as x,n as S,o as C,s as w}from"./fieldStyles-DP1-7ibv.js";var T,E,D,O,k,A,j;function M(){return(M=e((()=>{u(),ee(),d(),g(),p(),x(),T=l.div`
	display: inline-flex;
	flex-direction: column;
	width: 120px;
	font-family: ${f};
`,E=l.label`
	${b}

	${e=>e.$disabled&&_}
`,D=l.div`
	${y}
	display: flex;
	align-items: stretch;
	box-sizing: border-box;
	width: 100%;
	height: ${e=>S[e.$size].height}px;
	padding: 1px;
	background: ${e=>e.$disabled||e.$readOnly?h.buttonFace:h.window};
	font-size: ${e=>S[e.$size].fontSize};
`,O=l.input`
	flex: 1;
	min-width: 0;
	margin: 0;
	/* 3px here plus the 1px inside the edge matches the 4px of other fields. */
	padding: 0 3px;
	border: 0;
	border-radius: 0;
	background: transparent;
	color: ${h.windowText};
	font-family: ${f};
	font-size: inherit;
	/* A Windows text field shows focus with its caret alone. */
	outline: none;

	&:disabled {
		${_}
		cursor: not-allowed;
	}
`,k=l.div`
	display: flex;
	flex-direction: column;
	flex: none;
	width: 16px;

	& > :first-of-type {
		flex: none;
		height: ${e=>Math.ceil((S[e.$size].height-4)/2)}px;
	}
`,A=l.button`
	${v}
	box-sizing: border-box;
	flex: 1;
	min-height: 0;
	margin: 0;
	padding: 0;
	display: flex;
	align-items: center;
	justify-content: center;
	background: ${h.buttonFace};
	color: ${h.buttonText};
	cursor: pointer;
	touch-action: none;

	svg {
		display: block;
		fill: currentColor;
	}

	&:active:not(:disabled) {
		${te}

		svg {
			transform: translate(1px, 1px);
		}
	}

	&:disabled {
		color: ${h.grayText};
		cursor: not-allowed;

		svg {
			filter: drop-shadow(1px 1px 0 ${m});
		}
	}
`,j=l.div`
	${e=>e.$error?C:w}
`})))()}var N,ne,P,F,I,L,R;function z(){return(z=e((()=>{N=t(),a(),n(),M(),c(),ne=400,P=60,F=/^-?\d*\.?\d*$/,I=e=>{let[t,n]=e.toExponential().split(`e`),r=t.indexOf(`.`),i=r<0?0:t.length-r-1;return Math.min(100,Math.max(0,i-Number(n)))},L=({down:e,small:t})=>{let n=t?5:7,r=t?3:4;return o(`svg`,{width:n,height:r,viewBox:`0 0 ${n} ${r}`,shapeRendering:`crispEdges`,"aria-hidden":`true`,focusable:`false`,children:o(`path`,{d:t?`M2 0h1v1h1v1h1v1H0V2h1V1h1z`:`M3 0h1v1h1v1h1v1h1v1H0V3h1V2h1V1h1z`,transform:e?`rotate(180 ${n/2} ${r/2})`:void 0})})},R=(0,N.forwardRef)(({id:e,className:t,sx:n,value:a,defaultValue:c=null,onChange:l,min:u,max:d,step:f=1,label:p,size:m=`medium`,disabled:h=!1,readOnly:g=!1,helperText:_,error:v=!1,"aria-describedby":ee,incrementLabel:te=`Increase`,decrementLabel:y=`Decrease`,onKeyDown:b,onBlur:x,...S},C)=>{let w=(0,N.useId)(),M=e??w,R=_===void 0?void 0:`${M}-helper`,z=(0,N.useRef)(null),B=a!==void 0,[re,ie]=(0,N.useState)(c),V=B?a:re,[H,U]=(0,N.useState)(null),W=H&&(H.value===V||H.before===V)?H.text:null,G=()=>U(null),ae=W!==null&&W.trim()!==``&&!(F.test(W.trim())&&Number.isFinite(Number(W.trim()))),K=(0,N.useRef)(V);K.current=V;let q=(0,N.useRef)(void 0),J=()=>clearTimeout(q.current);(0,N.useEffect)(()=>J,[]);let Y=e=>Math.min(d??1/0,Math.max(u??-1/0,e)),X=e=>{e!==K.current&&(B||(ie(e),K.current=e),l?.(e))},Z=!h&&!g,oe=(0,N.useRef)(Z);oe.current=Z,(0,N.useEffect)(()=>{Z||J()},[Z]);let Q=e=>{let t=K.current??0,n=Math.max(I(f),I(t));G(),X(Y(Number((t+e).toFixed(n))))},$=(0,N.useRef)(Q);$.current=Q;let se=e=>{J(),Q(e);let t=()=>{oe.current&&($.current(e),q.current=setTimeout(t,P))};q.current=setTimeout(t,ne)},ce=e=>{let t=e.target.value,n=t.trim(),r=K.current;n===``?r=null:F.test(n)&&Number.isFinite(Number(n))&&(r=Number(n)),U({text:t,before:K.current,value:r}),X(r)},le=e=>{if(b?.(e),e.defaultPrevented||!Z)return;let t={ArrowUp:f,ArrowDown:-f,PageUp:f*10,PageDown:-f*10};e.key in t?(e.preventDefault(),Q(t[e.key])):e.key===`Enter`?(K.current!==null&&X(Y(K.current)),G()):e.key===`Home`&&u!==void 0?(e.preventDefault(),G(),X(u)):e.key===`End`&&d!==void 0&&(e.preventDefault(),G(),X(d))},ue=e=>{x?.(e),e.defaultPrevented||(K.current!==null&&X(Y(K.current)),G())},de=(e,t)=>o(A,{type:`button`,tabIndex:-1,"aria-label":t,disabled:h,className:`numberinput-spin-button`,onMouseDown:e=>e.preventDefault(),onPointerDown:t=>{t.button===0&&Z&&(z.current?.focus(),se(e))},onPointerUp:J,onPointerLeave:J,onPointerCancel:J,onClick:t=>{t.detail===0&&Z&&Q(e)},children:o(L,{down:e<0,small:m!==`large`})});return s(T,{sx:n,className:r(`numberinput-root`,t,i),children:[p!==void 0&&o(E,{htmlFor:M,$disabled:h,className:`numberinput-label`,children:p}),s(D,{$size:m,$disabled:h,$readOnly:g,children:[o(O,{ref:e=>{z.current=e,typeof C==`function`?C(e):C&&(C.current=e)},id:M,type:`text`,inputMode:`decimal`,autoComplete:`off`,role:`spinbutton`,"aria-valuenow":V??void 0,"aria-invalid":v||ae||void 0,"aria-describedby":r(ee,R)||void 0,"aria-valuemin":u,"aria-valuemax":d,disabled:h,readOnly:g,className:`numberinput-input`,...S,value:W??(V===null?``:String(V)),onChange:ce,onKeyDown:le,onBlur:ue}),s(k,{$size:m,children:[de(f,te),de(-f,y)]})]}),(_!==void 0||v)&&o(j,{id:R,"aria-hidden":_===void 0||void 0,$error:v,className:`numberinput-helper`,children:_??`\xA0`})]})}),R.displayName=`NumberInput`})))()}export{z as n,R as t};