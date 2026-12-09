import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as l,t as u}from"./emotion-styled.browser.esm-CmT20dOv.js";import{n as d,r as f}from"./emotion-react.browser.esm-ButOzGB-.js";import{a as p}from"./fonts-B09Zz13y.js";import{E as m}from"./colors-TRrPGWVN.js";import{a as h,c as g,d as _,f as v,l as y,o as b,s as x,u as S}from"./fieldStyles-Chm2U6Kz.js";var C,w,T,E;function D(){return(D=e((()=>{f(),u(),m(),p(),_(),C=l.input`
	${h}
	${e=>S(e.$variant)}

	${e=>v(e.$size)?d`
					${y(e.$size)}
					min-width: ${e.$size===`small`?`150px`:`200px`};
				`:d`
					font-size: ${e.$size};
					padding: 3px 4px;
				`}

	${e=>e.$multiline&&d`
			height: auto;
			resize: vertical;
			min-height: 60px;
			line-height: 1.3;
		`}
`,w=l.div`
	display: flex;
	flex-direction: column;
	width: auto;
	position: relative;

	${e=>e.$variant===`terminal`&&d`
			background: ${`#000000`};
			padding: 4px;
			border: 4px solid #333;
		`}
`,T=l.label`
	${g}

	${e=>e.$variant===`terminal`&&d`
			color: ${`#00FF41`};
			font-family: ${`
  'Consolas', 
  'Monaco', 
  'Lucida Console', 
  'Liberation Mono', 
  'DejaVu Sans Mono', 
  'Courier New', 
  monospace
`};
			text-shadow: 0 0 8px ${`#00FF41`};
		`}

	${e=>e.$required&&d`
			&::after {
				content: ' *';
			}
		`}
`,E=l.div`
	${e=>e.$error?b:x}

	${e=>e.$variant===`terminal`&&d`
			color: ${`#00FF41`};
			font-family: ${`
  'Consolas', 
  'Monaco', 
  'Lucida Console', 
  'Liberation Mono', 
  'DejaVu Sans Mono', 
  'Courier New', 
  monospace
`};
			opacity: 0.7;
		`}
`})))()}var O,k;function A(){return(A=e((()=>{O=t(),a(),n(),D(),c(),k=(0,O.forwardRef)(({id:e,className:t,variant:n=`classic`,size:a=`medium`,multiline:c=!1,label:l,helperText:u,error:d=!1,sx:f,"aria-describedby":p,...m},h)=>{let g=c?`textarea`:`input`,_=(0,O.useId)(),v=e??(l===void 0?void 0:_),y=u===void 0?void 0:`${_}-helper`,b=o(C,{as:g,ref:h,id:v,$variant:n,$multiline:c,$size:a,$error:d,"aria-invalid":d||void 0,"aria-describedby":r(p,y)||void 0,className:r(`input-root`,`retro-input-root`,`retro-input--${n}`,t,i),sx:f,...m});return l===void 0&&u===void 0&&!d?b:s(w,{$variant:n,children:[l!==void 0&&o(T,{htmlFor:v,$variant:n,$required:!!m.required,children:l}),b,(u!==void 0||d)&&o(E,{id:y,"aria-hidden":u===void 0||void 0,$variant:n,$error:d,children:u??`\xA0`})]})}),k.displayName=`Input`})))()}export{A as n,k as t};