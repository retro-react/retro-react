import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{n as d,r as f}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as p,n as m,r as h}from"./fonts-B09Zz13y.js";import{a as g,r as _}from"./system-DvI7BH9r.js";import{r as v,t as y}from"./states-CK0wJDVQ.js";import{n as b,s as x}from"./bevels-DJGcmqhU.js";import{n as S,r as C}from"./scrollbars-BkVmwXX8.js";import{c as w,d as T,o as E,s as D}from"./fieldStyles-DP1-7ibv.js";var O,k,A,j,M;function N(){return(N=e((()=>{f(),u(),b(),p(),C(),v(),g(),T(),O={small:m.SMALL,medium:m.NORMAL,large:m.MEDIUM},k=l.div`
	display: inline-flex;
	flex-direction: column;
	font-family: ${h};
`,A=l.label`
	${w}

	${e=>e.$disabled&&y}

	${e=>e.$required&&d`
			&::after {
				content: ' *';
			}
		`}
`,j=l.textarea`
	${x}
	box-sizing: border-box;
	min-width: 200px;
	min-height: 40px;
	margin: 0;
	padding: 3px 4px;
	background: ${_.window};
	color: ${_.windowText};
	font-family: ${h};
	font-size: ${e=>O[e.$size]};
	line-height: 1.3;
	resize: ${e=>e.$resize};
	overflow: auto;
	/* A Windows text field shows focus with its caret alone. */
	outline: none;

	${S}

	&::placeholder {
		color: ${_.grayText};
		opacity: 1;
	}

	&:read-only {
		background-color: ${_.buttonFace};
	}

	&:disabled {
		background-color: ${_.buttonFace};
		${y}
		cursor: not-allowed;
	}
`,M=l.div`
	${e=>e.$error?E:D}
`})))()}var P,F;function I(){return(I=e((()=>{P=t(),a(),n(),N(),c(),F=(0,P.forwardRef)(({id:e,className:t,label:n,helperText:a,error:c=!1,rows:l=4,resize:u=`vertical`,size:d=`medium`,sx:f,"aria-describedby":p,...m},h)=>{let g=(0,P.useId)(),_=e??g,v=a===void 0?void 0:`${_}-helper`;return s(k,{sx:f,className:r(`textarea-root`,t,i),children:[n!==void 0&&o(A,{htmlFor:_,$required:!!m.required,$disabled:!!m.disabled,className:`textarea-label`,children:n}),o(j,{ref:h,id:_,rows:l,$size:d,$resize:u,$error:c,"aria-invalid":c||void 0,"aria-describedby":r(p,v)||void 0,className:`textarea-input`,...m}),(a!==void 0||c)&&o(M,{id:v,"aria-hidden":a===void 0||void 0,$error:c,className:`textarea-helper`,children:a??`\xA0`})]})}),F.displayName=`TextArea`})))()}export{I as n,F as t};