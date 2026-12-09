import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as l,t as u}from"./emotion-styled.browser.esm-CmT20dOv.js";import{n as d,r as f}from"./emotion-react.browser.esm-ButOzGB-.js";import{a as p,r as m}from"./fonts-B09Zz13y.js";import{n as h,t as g}from"./spacing-hzt4QAYJ.js";import{C as _,E as v,S as y,h as b,v as x}from"./colors-TRrPGWVN.js";import{n as S,r as ee,t as C}from"./states-lnDFILZy.js";import{a as w,n as te,o as ne,r as re,s as ie}from"./bevels-D-iL6tW6.js";import{n as ae,r as oe}from"./getColorScheme-BhD-yfZJ.js";import{n as se,t as ce}from"./usePrefersReducedMotion-DTC2NVCH.js";var T,E,D,O,k,A,j,M,N,P,le,F,I,L,R,z,B,V,H,U,W,G,K;function q(){return(q=e((()=>{f(),u(),te(),v(),p(),h(),ee(),oe(),T=6,E=l.label`
	position: relative;
	display: flex;
	align-items: center;
	justify-content: ${e=>e.$hasFile?`flex-start`:`center`};
	padding: ${18}px;
	width: 100%;
	max-width: 100%;
	min-height: 96px;
	box-sizing: border-box;
	background: ${_};
	color: ${b};
	font-family: ${m};
	font-size: 11px;
	font-weight: normal;
	cursor: ${e=>e.$disabled?`not-allowed`:e.$isUploading?`wait`:`default`};
	transition: none;

	& > span:first-of-type {
		background: ${e=>e.$disabled?_:x};

		${e=>e.$isDragOver&&d`
				outline: 1px dotted
					${e.$color===`primary`?`#000000`:ae(e.$color,e.theme)};
				outline-offset: -4px;
			`}
	}

	${e=>e.$disabled&&d`
			${C}

			p {
				color: inherit;
			}
		`}
`,D=l.input`
	position: absolute;
	width: 1px;
	height: 1px;
	margin: -1px;
	padding: 0;
	border: 0;
	overflow: hidden;
	clip: rect(0 0 0 0);
	white-space: nowrap;

	/* The well shows the focus on the input's behalf. */
	&:focus-visible + span {
		outline: 1px dotted ${b};
		outline-offset: -4px;
	}
`,O=l.span`
	position: absolute;
	box-sizing: border-box;
	inset: ${T}px;
	${ie}
	pointer-events: none;
`,k=d`
	position: relative;
	z-index: 1;
`,A=l.div`
	${k}
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: ${g.XS};
	text-align: center;
`,j=d`
	margin: 0;
	font-family: ${m};
	font-size: 11px;
	font-weight: normal;
	line-height: 13px;
`,M=l.p`
	${j}
	color: ${b};
`,N=l.p`
	${j}
	color: ${b};
`,P=l.div`
	${k}
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	gap: ${g.SM};
	font-family: ${m};
	color: ${b};
`,le=l.div`
	${j}
`,F=l.div`
	display: flex;
	gap: 2px;
	box-sizing: border-box;
	height: 16px;
	padding: 2px;
	background: ${_};
	${ne}
`,I=l.span`
	width: 8px;
	background: ${e=>e.$filled?y:`transparent`};

	@media (forced-colors: active) {
		forced-color-adjust: none;
		background: ${e=>e.$filled?`Highlight`:`transparent`};
	}
`,L=l.div`
	${k}
	display: flex;
	align-items: flex-start;
	gap: ${g.LG};
	width: 100%;
	max-width: 100%;
	color: ${b};
	box-sizing: border-box;
	overflow: hidden;

	svg {
		flex-shrink: 0;
	}
`,R=l.div`
	display: flex;
	flex-direction: column;
	gap: ${g.XXS};
	min-width: 0;
	flex-grow: 1;
	flex-shrink: 1;
	overflow: hidden;
`,z=l.div`
	display: flex;
	align-items: center;
	gap: ${g.SM};
`,B=l.span`
	${j}
	color: ${b};
`,V=l.span`
	${j}
	color: ${b};
`,H=l.span`
	${j}
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
`,U=l.span`
	${j}
`,W=l.span`
	${j}
`,G=l.button`
	display: flex;
	align-items: center;
	justify-content: center;
	box-sizing: border-box;
	min-width: 75px;
	height: 23px;
	flex-shrink: 0;
	margin: 0 0 0 auto;
	padding: 3px 12px;
	${w};
	background: ${_};
	color: ${b};
	font-size: 11px;
	line-height: 1;
	font-family: ${m};
	cursor: pointer;
	transition: none;

	&:active:not(:disabled) {
		${re};
		padding: 4px 11px 2px 13px;
	}

	${S(-4)}

	&:disabled {
		cursor: not-allowed;
		${C}
	}
`,K=l.span``})))()}var J,Y,X,Z,Q,ue,de,fe,$;function pe(){return(pe=e((()=>{J=t(),a(),n(),ce(),q(),c(),Y=(...e)=>t=>{e.forEach(e=>{e&&(typeof e==`function`?e(t):e.current=t)})},X=()=>s(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`32`,height:`32`,viewBox:`0 0 32 32`,"aria-hidden":`true`,children:[o(`path`,{d:`M6 2h14l6 6v22H6z`,fill:`#000`}),o(`path`,{d:`M7 3h12.6L25 8.4V29H7z`,fill:`#fff`}),o(`path`,{d:`M19 3h1v6h6v1h-7z`,fill:`#000`}),o(`path`,{d:`M10 13h12v1H10zM10 16h12v1H10zM10 19h12v1H10zM10 22h8v1h-8z`,fill:`#808080`})]}),Z=(e,t=2)=>{if(e===0)return`0 bytes`;let n=1024,r=[`bytes`,`KB`,`MB`,`GB`],i=Math.min(r.length-1,Math.floor(Math.log(e)/Math.log(n)));return`${parseFloat((e/n**i).toFixed(Math.max(0,t)))} ${r[i]}`},Q=e=>e.split(`.`).pop()?.toUpperCase()||`FILE`,ue=20,de=5,fe=()=>{let e=se(),[t,n]=(0,J.useState)(0);(0,J.useEffect)(()=>{if(e)return;let t=setInterval(()=>n(e=>e+1),200);return()=>clearInterval(t)},[e]);let r=t%16;return s(P,{children:[s(le,{children:[`Uploading`,e?`...`:`.`.repeat(t%4)]}),o(F,{role:`progressbar`,"aria-label":`Uploading`,children:Array.from({length:ue},(t,n)=>o(I,{$filled:e||n>=r&&n<r+de},n))})]})},$=(0,J.forwardRef)(({sx:e,className:t,color:n=`primary`,onChange:a,isUploading:c=!1,...l},u)=>{let[d,f]=(0,J.useState)(null),[p,m]=(0,J.useState)(!1),[h,g]=(0,J.useState)(!1),_=(0,J.useRef)(null),v=(0,J.useId)(),y=l.id||v,b=!!l.disabled,x=e=>{let t=e.target.files?.[0]||null;f(t),a&&a(t)},S=e=>{e.preventDefault(),e.stopPropagation(),b||m(!0)},ee=e=>{e.preventDefault(),e.stopPropagation(),m(!1)},C=e=>{if(e.preventDefault(),e.stopPropagation(),m(!1),b)return;let t=e.dataTransfer.files[0];if(t&&_.current){let e=new DataTransfer;e.items.add(t),_.current.files=e.files,f(t),a&&a(t)}},w=e=>{e.stopPropagation(),e.preventDefault(),_.current&&(_.current.value=``,_.current.focus()),f(null),a&&a(null)};return s(E,{as:`label`,htmlFor:y,sx:e,$hasFile:!!d,$isDragOver:p,$isPressed:h,$isUploading:c,$disabled:b,$color:n,className:r(`document-upload-root`,t,i),onDragOver:S,onDragLeave:ee,onDrop:C,onMouseDown:()=>g(!b),onMouseUp:()=>g(!1),onMouseLeave:()=>g(!1),children:[o(D,{type:`file`,ref:Y(_,u),onChange:x,...l,id:y}),o(O,{"aria-hidden":`true`}),c?o(fe,{}):d?s(L,{children:[o(X,{}),s(R,{children:[s(z,{children:[s(B,{$color:n,children:[`[`,Q(d.name),`]`]}),o(V,{children:`Ready`})]}),o(H,{title:d.name,children:d.name}),o(U,{children:Z(d.size)}),o(W,{children:new Date(d.lastModified).toLocaleDateString(`en-US`,{year:`2-digit`,month:`2-digit`,day:`2-digit`})})]}),o(G,{type:`button`,onClick:w,onMouseDown:e=>e.stopPropagation(),disabled:b,title:`Remove file`,"aria-label":`Remove file`,$color:n,children:o(K,{children:`Remove`})})]}):s(A,{children:[o(M,{children:p?`Drop file here`:`Click to browse`}),o(N,{children:`or drag and drop`})]})]})}),$.displayName=`DocumentUpload`})))()}export{pe as n,$ as t};