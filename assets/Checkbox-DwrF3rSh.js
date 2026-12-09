import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as l,t as u}from"./emotion-styled.browser.esm-CmT20dOv.js";import{a as d,r as f}from"./fonts-B09Zz13y.js";import{C as p,E as m,T as h,h as g,x as _}from"./colors-TRrPGWVN.js";import{n as v,r as y,t as b}from"./states-lnDFILZy.js";import{n as x,s as S}from"./bevels-D-iL6tW6.js";import{n as C,t as w}from"./theme-ui-components.esm-CamlqOBZ.js";import{n as T,r as E}from"./getColorScheme-BhD-yfZJ.js";import{n as D,t as O}from"./patterns-qS6WADRK.js";var k,A,j,M;function N(){return(N=e((()=>{u(),C(),x(),m(),d(),D(),y(),E(),k=e=>`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='7' height='7'%3E%3Cpath d='M7 0H6v1H5v1H4v1H3v1H2V3H1V2H0v3h1v1h1v1h1V6h1V5h1V4h1V3h1V0z' fill='${encodeURIComponent(e)}'/%3E%3C/svg%3E")`,A=l.input`
	-webkit-appearance: none;
	-moz-appearance: none;
	appearance: none;
	margin: 0;

	position: relative;
	flex-shrink: 0;
	box-sizing: border-box;
	height: 13px;
	width: 13px;
	cursor: pointer;
	background-color: ${_};
	${S}

	&::before {
		content: '';
		position: absolute;
		top: 2px;
		left: 2px;
		width: 7px;
		height: 7px;
		opacity: 0;
		/* The tick is black unless a colour other than the default is asked for. */
		background-image: ${e=>k(e.$color===`primary`?g:T(e.$color,e.theme))};
	}

	&:checked::before {
		opacity: 1;
	}

	/* Third state: a dithered box with a grey tick. */
	&:indeterminate {
		background-color: ${p};
		background-image: ${O};

		&::before {
			opacity: 1;
			background-image: ${k(h)};
		}
	}

	&:active:not([disabled]) {
		background-color: ${p};
		background-image: none;
	}

	${v(1)}

	&:disabled {
		cursor: not-allowed;
		background-color: ${p};
		background-image: none;

		&::before {
			background-image: ${k(h)};
		}
	}
`,j=l(w)`
	align-items: center;
`,M=l.label`
	display: inline-flex;
	align-items: center;
	cursor: pointer;
	gap: 6px;
	font-family: ${f};
	font-size: 11px;
	line-height: 13px;
	color: ${g};
	${e=>e.$disabled&&b}
	${e=>e.$disabled&&`cursor: not-allowed;`}

	&:active input:not([disabled]) {
		background-color: ${p};
		background-image: none;
	}

	/* With a label, the focus rectangle goes around the text, as in Windows. */
	input:focus-visible {
		outline: none;
	}

	input:focus-visible + span {
		outline: 1px dotted currentColor;
		outline-offset: 1px;
	}
`})))()}var P,F;function I(){return(I=e((()=>{P=t(),a(),n(),N(),c(),F=(0,P.forwardRef)(({id:e,className:t,color:n=`primary`,sx:a,label:c,indeterminate:l,...u},d)=>{let f=(0,P.useId)();e??=f;let p=(0,P.useRef)(null),m=(0,P.useCallback)(e=>{p.current=e,typeof d==`function`?d(e):d&&typeof d==`object`&&(d.current=e)},[d]);(0,P.useEffect)(()=>{p.current&&(p.current.indeterminate=l??!1)},[l]);let h=o(A,{id:e,type:`checkbox`,className:c?void 0:r(`checkbox-root`,t,i),$color:n,sx:a,ref:m,...u});return c?o(j,{className:r(`checkbox-root`,t,i),children:s(M,{htmlFor:e,$disabled:u.disabled,className:i,children:[h,o(`span`,{children:c})]})}):h}),F.displayName=`Checkbox`})))()}export{I as n,F as t};