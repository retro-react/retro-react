import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{n as d,r as f}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as p}from"./fonts-B09Zz13y.js";import{w as m}from"./colors-DD98Y1UO.js";import{a as h,r as g}from"./system-DvI7BH9r.js";import{a as _,c as v,d as y,f as b,l as x,o as S,s as C,u as w}from"./fieldStyles-DP1-7ibv.js";var T,E,D,O;function k(){return(k=e((()=>{f(),u(),m(),p(),h(),y(),T=l.input`
	${_}
	${e=>w(e.$variant)}

	${e=>b(e.$size)?d`
					${x(e.$size)}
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
`,E=l.div`
	display: flex;
	flex-direction: column;
	width: auto;
	position: relative;

	${e=>e.$variant===`terminal`&&d`
			background: ${g.buttonText};
			padding: 4px;
			border: 4px solid #333;
		`}
`,D=l.label`
	${v}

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
`,O=l.div`
	${e=>e.$error?S:C}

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
`})))()}var A,j;function M(){return(M=e((()=>{A=t(),a(),n(),k(),c(),j=(0,A.forwardRef)(({id:e,className:t,variant:n=`classic`,size:a=`medium`,multiline:c=!1,label:l,helperText:u,error:d=!1,sx:f,"aria-describedby":p,...m},h)=>{let g=c?`textarea`:`input`,_=(0,A.useId)(),v=e??(l===void 0?void 0:_),y=u===void 0?void 0:`${_}-helper`,b=o(T,{as:g,ref:h,id:v,$variant:n,$multiline:c,$size:a,$error:d,"aria-invalid":d||void 0,"aria-describedby":r(p,y)||void 0,className:r(`input-root`,`retro-input-root`,`retro-input--${n}`,t,i),sx:f,...m});return l===void 0&&u===void 0&&!d?b:s(E,{$variant:n,children:[l!==void 0&&o(D,{htmlFor:v,$variant:n,$required:!!m.required,children:l}),b,(u!==void 0||d)&&o(O,{id:y,"aria-hidden":u===void 0||void 0,$variant:n,$error:d,children:u??`\xA0`})]})}),j.displayName=`Input`})))()}export{M as n,j as t};