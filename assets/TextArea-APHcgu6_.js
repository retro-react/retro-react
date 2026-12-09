import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as l,t as u}from"./emotion-styled.browser.esm-CmT20dOv.js";import{n as d,r as f}from"./emotion-react.browser.esm-ButOzGB-.js";import{a as p,n as m,r as h}from"./fonts-B09Zz13y.js";import{C as g,E as _,T as v,h as y,v as b}from"./colors-TRrPGWVN.js";import{r as x,t as S}from"./states-lnDFILZy.js";import{n as C,s as w}from"./bevels-D-iL6tW6.js";import{n as T,r as E}from"./scrollbars-C9vmfB-j.js";import{c as D,d as O,o as k,s as A}from"./fieldStyles-Chm2U6Kz.js";var j,M,N,P,F;function I(){return(I=e((()=>{f(),u(),C(),_(),p(),E(),x(),O(),j={small:m.SMALL,medium:m.NORMAL,large:m.MEDIUM},M=l.div`
	display: inline-flex;
	flex-direction: column;
	font-family: ${h};
`,N=l.label`
	${D}

	${e=>e.$disabled&&S}

	${e=>e.$required&&d`
			&::after {
				content: ' *';
			}
		`}
`,P=l.textarea`
	${w}
	box-sizing: border-box;
	min-width: 200px;
	min-height: 40px;
	margin: 0;
	padding: 3px 4px;
	background: ${b};
	color: ${y};
	font-family: ${h};
	font-size: ${e=>j[e.$size]};
	line-height: 1.3;
	resize: ${e=>e.$resize};
	overflow: auto;
	/* A Windows text field shows focus with its caret alone. */
	outline: none;

	${T}

	&::placeholder {
		color: ${v};
		opacity: 1;
	}

	&:read-only {
		background-color: ${g};
	}

	&:disabled {
		background-color: ${g};
		${S}
		cursor: not-allowed;
	}
`,F=l.div`
	${e=>e.$error?k:A}
`})))()}var L,R;function z(){return(z=e((()=>{L=t(),a(),n(),I(),c(),R=(0,L.forwardRef)(({id:e,className:t,label:n,helperText:a,error:c=!1,rows:l=4,resize:u=`vertical`,size:d=`medium`,sx:f,"aria-describedby":p,...m},h)=>{let g=(0,L.useId)(),_=e??g,v=a===void 0?void 0:`${_}-helper`;return s(M,{sx:f,className:r(`textarea-root`,t,i),children:[n!==void 0&&o(N,{htmlFor:_,$required:!!m.required,$disabled:!!m.disabled,className:`textarea-label`,children:n}),o(P,{ref:h,id:_,rows:l,$size:d,$resize:u,$error:c,"aria-invalid":c||void 0,"aria-describedby":r(p,v)||void 0,className:`textarea-input`,...m}),(a!==void 0||c)&&o(F,{id:v,"aria-hidden":a===void 0||void 0,$error:c,className:`textarea-helper`,children:a??`\xA0`})]})}),R.displayName=`TextArea`})))()}export{z as n,R as t};