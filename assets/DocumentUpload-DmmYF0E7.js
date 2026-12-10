import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{n as d,r as f}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as p,r as m}from"./fonts-B09Zz13y.js";import{n as h,t as g}from"./spacing-hzt4QAYJ.js";import{a as _,r as v}from"./system-DvI7BH9r.js";import{n as y,r as b,t as x}from"./states-CK0wJDVQ.js";import{a as S,n as ee}from"./getColorScheme-BUj_cEWT.js";import{a as te,n as C,o as ne,r as re,s as ie}from"./bevels-DJGcmqhU.js";import{n as ae,t as oe}from"./usePrefersReducedMotion-DraDhQLD.js";var w,T,E,D,O,k,A,j,M,N,P,F,I,L,se,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{f(),u(),C(),p(),h(),b(),_(),S(),w=6,T=l.label`
	position: relative;
	display: flex;
	align-items: center;
	justify-content: ${e=>e.$hasFile?`flex-start`:`center`};
	padding: ${18}px;
	width: 100%;
	max-width: 100%;
	min-height: 96px;
	box-sizing: border-box;
	background: ${v.buttonFace};
	color: ${v.buttonText};
	font-family: ${m};
	font-size: 11px;
	font-weight: normal;
	cursor: ${e=>e.$disabled?`not-allowed`:e.$isUploading?`wait`:`default`};
	transition: none;

	& > span:first-of-type {
		background: ${e=>e.$disabled?v.buttonFace:v.window};

		${e=>e.$isDragOver&&d`
				outline: 1px dotted
					${e.$color===`primary`?v.windowText:ee(e.$color,e.theme)};
				outline-offset: -4px;
			`}
	}

	${e=>e.$disabled&&d`
			${x}

			p {
				color: inherit;
			}
		`}
`,E=l.input`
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
		outline: 1px dotted ${v.windowFrame};
		outline-offset: -4px;
	}
`,D=l.span`
	position: absolute;
	box-sizing: border-box;
	inset: ${w}px;
	${ie}
	pointer-events: none;
`,O=d`
	position: relative;
	z-index: 1;
`,k=l.div`
	${O}
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: ${g.XS};
	text-align: center;
`,A=d`
	margin: 0;
	font-family: ${m};
	font-size: 11px;
	font-weight: normal;
	line-height: 13px;
`,j=l.p`
	${A}
	color: ${v.windowText};
`,M=l.p`
	${A}
	color: ${v.windowText};
`,N=l.div`
	${O}
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	gap: ${g.SM};
	font-family: ${m};
	color: ${v.windowText};
`,P=l.div`
	${A}
`,F=l.div`
	display: flex;
	gap: 2px;
	box-sizing: border-box;
	height: 16px;
	padding: 2px;
	background: ${v.buttonFace};
	${ne}
`,I=l.span`
	width: 8px;
	background: ${e=>e.$filled?v.highlight:`transparent`};

	@media (forced-colors: active) {
		forced-color-adjust: none;
		background: ${e=>e.$filled?`Highlight`:`transparent`};
	}
`,L=l.div`
	${O}
	display: flex;
	align-items: flex-start;
	gap: ${g.LG};
	width: 100%;
	max-width: 100%;
	color: ${v.windowText};
	box-sizing: border-box;
	overflow: hidden;

	svg {
		flex-shrink: 0;
	}
`,se=l.div`
	display: flex;
	flex-direction: column;
	gap: ${g.XXS};
	min-width: 0;
	flex-grow: 1;
	flex-shrink: 1;
	overflow: hidden;
`,R=l.div`
	display: flex;
	align-items: center;
	gap: ${g.SM};
`,z=l.span`
	${A}
	color: ${v.windowText};
`,B=l.span`
	${A}
	color: ${v.windowText};
`,V=l.span`
	${A}
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
`,H=l.span`
	${A}
`,U=l.span`
	${A}
`,W=l.button`
	display: flex;
	align-items: center;
	justify-content: center;
	box-sizing: border-box;
	min-width: 75px;
	height: 23px;
	flex-shrink: 0;
	margin: 0 0 0 auto;
	padding: 3px 12px;
	${te};
	background: ${v.buttonFace};
	color: ${v.buttonText};
	font-size: 11px;
	line-height: 1;
	font-family: ${m};
	cursor: pointer;
	transition: none;

	&:active:not(:disabled) {
		${re};
		padding: 4px 11px 2px 13px;
	}

	${y(-4)}

	&:disabled {
		cursor: not-allowed;
		${x}
	}
`,G=l.span``})))()}var q,J,Y,X,ce,Z,le,ue,Q;function $(){return($=e((()=>{q=t(),a(),n(),oe(),K(),c(),J=(...e)=>t=>{e.forEach(e=>{e&&(typeof e==`function`?e(t):e.current=t)})},Y=()=>s(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`32`,height:`32`,viewBox:`0 0 32 32`,"aria-hidden":`true`,children:[o(`path`,{d:`M6 2h14l6 6v22H6z`,fill:`#000`}),o(`path`,{d:`M7 3h12.6L25 8.4V29H7z`,fill:`#fff`}),o(`path`,{d:`M19 3h1v6h6v1h-7z`,fill:`#000`}),o(`path`,{d:`M10 13h12v1H10zM10 16h12v1H10zM10 19h12v1H10zM10 22h8v1h-8z`,fill:`#808080`})]}),X=(e,t=2)=>{if(e===0)return`0 bytes`;let n=1024,r=[`bytes`,`KB`,`MB`,`GB`],i=Math.min(r.length-1,Math.floor(Math.log(e)/Math.log(n)));return`${parseFloat((e/n**i).toFixed(Math.max(0,t)))} ${r[i]}`},ce=e=>e.split(`.`).pop()?.toUpperCase()||`FILE`,Z=20,le=5,ue=()=>{let e=ae(),[t,n]=(0,q.useState)(0);(0,q.useEffect)(()=>{if(e)return;let t=setInterval(()=>n(e=>e+1),200);return()=>clearInterval(t)},[e]);let r=t%16;return s(N,{children:[s(P,{children:[`Uploading`,e?`...`:`.`.repeat(t%4)]}),o(F,{role:`progressbar`,"aria-label":`Uploading`,children:Array.from({length:Z},(t,n)=>o(I,{$filled:e||n>=r&&n<r+le},n))})]})},Q=(0,q.forwardRef)(({sx:e,className:t,color:n=`primary`,onChange:a,isUploading:c=!1,...l},u)=>{let[d,f]=(0,q.useState)(null),[p,m]=(0,q.useState)(!1),[h,g]=(0,q.useState)(!1),_=(0,q.useRef)(null),v=(0,q.useId)(),y=l.id||v,b=!!l.disabled,x=e=>{let t=e.target.files?.[0]||null;f(t),a&&a(t)},S=e=>{e.preventDefault(),e.stopPropagation(),b||m(!0)},ee=e=>{e.preventDefault(),e.stopPropagation(),m(!1)},te=e=>{if(e.preventDefault(),e.stopPropagation(),m(!1),b)return;let t=e.dataTransfer.files[0];if(t&&_.current){let e=new DataTransfer;e.items.add(t),_.current.files=e.files,f(t),a&&a(t)}},C=e=>{e.stopPropagation(),e.preventDefault(),_.current&&(_.current.value=``,_.current.focus()),f(null),a&&a(null)};return s(T,{as:`label`,htmlFor:y,sx:e,$hasFile:!!d,$isDragOver:p,$isPressed:h,$isUploading:c,$disabled:b,$color:n,className:r(`document-upload-root`,t,i),onDragOver:S,onDragLeave:ee,onDrop:te,onMouseDown:()=>g(!b),onMouseUp:()=>g(!1),onMouseLeave:()=>g(!1),children:[o(E,{type:`file`,ref:J(_,u),onChange:x,...l,id:y}),o(D,{"aria-hidden":`true`}),c?o(ue,{}):d?s(L,{children:[o(Y,{}),s(se,{children:[s(R,{children:[s(z,{$color:n,children:[`[`,ce(d.name),`]`]}),o(B,{children:`Ready`})]}),o(V,{title:d.name,children:d.name}),o(H,{children:X(d.size)}),o(U,{children:new Date(d.lastModified).toLocaleDateString(`en-US`,{year:`2-digit`,month:`2-digit`,day:`2-digit`})})]}),o(W,{type:`button`,onClick:C,onMouseDown:e=>e.stopPropagation(),disabled:b,title:`Remove file`,"aria-label":`Remove file`,$color:n,children:o(G,{children:`Remove`})})]}):s(k,{children:[o(j,{children:p?`Drop file here`:`Click to browse`}),o(M,{children:`or drag and drop`})]})]})}),Q.displayName=`DocumentUpload`})))()}export{$ as n,Q as t};