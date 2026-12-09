import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as l,t as u}from"./emotion-styled.browser.esm-CmT20dOv.js";import{a as d,r as f}from"./fonts-B09Zz13y.js";import{C as p,E as m,T as h,h as g,v as _}from"./colors-TRrPGWVN.js";import{r as v,t as y}from"./states-lnDFILZy.js";import{a as b,n as x,r as ee,s as te}from"./bevels-D-iL6tW6.js";import{c as S,d as C,n as w,o as T,s as E}from"./fieldStyles-Chm2U6Kz.js";var D,O,k,A,j,M,N;function P(){return(P=e((()=>{u(),x(),m(),d(),v(),C(),D=l.div`
	display: inline-flex;
	flex-direction: column;
	width: 120px;
	font-family: ${f};
`,O=l.label`
	${S}

	${e=>e.$disabled&&y}
`,k=l.div`
	${te}
	display: flex;
	align-items: stretch;
	box-sizing: border-box;
	width: 100%;
	height: ${e=>w[e.$size].height}px;
	padding: 1px;
	background: ${e=>e.$disabled||e.$readOnly?p:_};
	font-size: ${e=>w[e.$size].fontSize};
`,A=l.input`
	flex: 1;
	min-width: 0;
	margin: 0;
	/* 3px here plus the 1px inside the edge matches the 4px of other fields. */
	padding: 0 3px;
	border: 0;
	border-radius: 0;
	background: transparent;
	color: ${g};
	font-family: ${f};
	font-size: inherit;
	/* A Windows text field shows focus with its caret alone. */
	outline: none;

	&:disabled {
		${y}
		cursor: not-allowed;
	}
`,j=l.div`
	display: flex;
	flex-direction: column;
	flex: none;
	width: 16px;

	& > :first-of-type {
		flex: none;
		height: ${e=>Math.ceil((w[e.$size].height-4)/2)}px;
	}
`,M=l.button`
	${b}
	box-sizing: border-box;
	flex: 1;
	min-height: 0;
	margin: 0;
	padding: 0;
	display: flex;
	align-items: center;
	justify-content: center;
	background: ${p};
	color: ${g};
	cursor: pointer;
	touch-action: none;

	svg {
		display: block;
		fill: currentColor;
	}

	&:active:not(:disabled) {
		${ee}

		svg {
			transform: translate(1px, 1px);
		}
	}

	&:disabled {
		color: ${h};
		cursor: not-allowed;

		svg {
			filter: drop-shadow(1px 1px 0 ${_});
		}
	}
`,N=l.div`
	${e=>e.$error?T:E}
`})))()}var F,ne,re,I,L,R,z;function B(){return(B=e((()=>{F=t(),a(),n(),P(),c(),ne=400,re=60,I=/^-?\d*\.?\d*$/,L=e=>{let[t,n]=e.toExponential().split(`e`),r=t.indexOf(`.`),i=r<0?0:t.length-r-1;return Math.min(100,Math.max(0,i-Number(n)))},R=({down:e,small:t})=>{let n=t?5:7,r=t?3:4;return o(`svg`,{width:n,height:r,viewBox:`0 0 ${n} ${r}`,shapeRendering:`crispEdges`,"aria-hidden":`true`,focusable:`false`,children:o(`path`,{d:t?`M2 0h1v1h1v1h1v1H0V2h1V1h1z`:`M3 0h1v1h1v1h1v1h1v1H0V3h1V2h1V1h1z`,transform:e?`rotate(180 ${n/2} ${r/2})`:void 0})})},z=(0,F.forwardRef)(({id:e,className:t,sx:n,value:a,defaultValue:c=null,onChange:l,min:u,max:d,step:f=1,label:p,size:m=`medium`,disabled:h=!1,readOnly:g=!1,helperText:_,error:v=!1,"aria-describedby":y,incrementLabel:b=`Increase`,decrementLabel:x=`Decrease`,onKeyDown:ee,onBlur:te,...S},C)=>{let w=(0,F.useId)(),T=e??w,E=_===void 0?void 0:`${T}-helper`,P=(0,F.useRef)(null),z=a!==void 0,[B,ie]=(0,F.useState)(c),V=z?a:B,[H,U]=(0,F.useState)(null),W=H&&(H.value===V||H.before===V)?H.text:null,G=()=>U(null),ae=W!==null&&W.trim()!==``&&!(I.test(W.trim())&&Number.isFinite(Number(W.trim()))),K=(0,F.useRef)(V);K.current=V;let q=(0,F.useRef)(void 0),J=()=>clearTimeout(q.current);(0,F.useEffect)(()=>J,[]);let Y=e=>Math.min(d??1/0,Math.max(u??-1/0,e)),X=e=>{e!==K.current&&(z||(ie(e),K.current=e),l?.(e))},Z=!h&&!g,oe=(0,F.useRef)(Z);oe.current=Z,(0,F.useEffect)(()=>{Z||J()},[Z]);let Q=e=>{let t=K.current??0,n=Math.max(L(f),L(t));G(),X(Y(Number((t+e).toFixed(n))))},$=(0,F.useRef)(Q);$.current=Q;let se=e=>{J(),Q(e);let t=()=>{oe.current&&($.current(e),q.current=setTimeout(t,re))};q.current=setTimeout(t,ne)},ce=e=>{let t=e.target.value,n=t.trim(),r=K.current;n===``?r=null:I.test(n)&&Number.isFinite(Number(n))&&(r=Number(n)),U({text:t,before:K.current,value:r}),X(r)},le=e=>{if(ee?.(e),e.defaultPrevented||!Z)return;let t={ArrowUp:f,ArrowDown:-f,PageUp:f*10,PageDown:-f*10};e.key in t?(e.preventDefault(),Q(t[e.key])):e.key===`Enter`?(K.current!==null&&X(Y(K.current)),G()):e.key===`Home`&&u!==void 0?(e.preventDefault(),G(),X(u)):e.key===`End`&&d!==void 0&&(e.preventDefault(),G(),X(d))},ue=e=>{te?.(e),e.defaultPrevented||(K.current!==null&&X(Y(K.current)),G())},de=(e,t)=>o(M,{type:`button`,tabIndex:-1,"aria-label":t,disabled:h,className:`numberinput-spin-button`,onMouseDown:e=>e.preventDefault(),onPointerDown:t=>{t.button===0&&Z&&(P.current?.focus(),se(e))},onPointerUp:J,onPointerLeave:J,onPointerCancel:J,onClick:t=>{t.detail===0&&Z&&Q(e)},children:o(R,{down:e<0,small:m!==`large`})});return s(D,{sx:n,className:r(`numberinput-root`,t,i),children:[p!==void 0&&o(O,{htmlFor:T,$disabled:h,className:`numberinput-label`,children:p}),s(k,{$size:m,$disabled:h,$readOnly:g,children:[o(A,{ref:e=>{P.current=e,typeof C==`function`?C(e):C&&(C.current=e)},id:T,type:`text`,inputMode:`decimal`,autoComplete:`off`,role:`spinbutton`,"aria-valuenow":V??void 0,"aria-invalid":v||ae||void 0,"aria-describedby":r(y,E)||void 0,"aria-valuemin":u,"aria-valuemax":d,disabled:h,readOnly:g,className:`numberinput-input`,...S,value:W??(V===null?``:String(V)),onChange:ce,onKeyDown:le,onBlur:ue}),s(j,{$size:m,children:[de(f,b),de(-f,x)]})]}),(_!==void 0||v)&&o(N,{id:E,"aria-hidden":_===void 0||void 0,$error:v,className:`numberinput-helper`,children:_??`\xA0`})]})}),z.displayName=`NumberInput`})))()}export{B as n,z as t};