import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{a as d,r as f}from"./fonts-B09Zz13y.js";import{t as p,w as m}from"./colors-DD98Y1UO.js";import{a as h,d as g,i as _,r as v,u as y}from"./system-DvI7BH9r.js";import{n as b,r as x,t as S}from"./states-CK0wJDVQ.js";import{a as C,n as w}from"./getColorScheme-BUj_cEWT.js";import{n as T,s as E}from"./bevels-DJGcmqhU.js";import{n as D,t as O}from"./theme-ui-components.esm-BGuP0Z8X.js";import{n as k,t as A}from"./patterns-BsFECDg7.js";var j,M,N,P,F,I;function L(){return(L=e((()=>{u(),D(),T(),m(),d(),k(),x(),h(),g(),C(),j=e=>`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='7' height='7'%3E%3Cpath d='M7 0H6v1H5v1H4v1H3v1H2V3H1V2H0v3h1v1h1v1h1V6h1V5h1V4h1V3h1V0z' fill='${encodeURIComponent(e)}'/%3E%3C/svg%3E")`,M=_.buttonShadow,N=e=>/^var\(--[\w-]+, (.+)\)$/.exec(e)?.[1]??e,P=l.input`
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
	background-color: ${v.window};
	${E}

	&::before {
		content: '';
		position: absolute;
		top: 2px;
		left: 2px;
		width: 7px;
		height: 7px;
		opacity: 0;
		/* The tick is black, or the text colour of the colour scheme, unless a
		   colour other than the default is asked for. */
		background-image: ${e=>e.$color===`primary`?y(`tick`,j(p)):j(N(w(e.$color,e.theme)))};
	}

	&:checked::before {
		opacity: 1;
	}

	/* Third state: a dithered box with a grey tick. */
	&:indeterminate {
		background-color: ${v.buttonFace};
		background-image: ${A};

		&::before {
			opacity: 1;
			background-image: ${y(`tick-gray`,j(M))};
		}
	}

	&:active:not([disabled]) {
		background-color: ${v.buttonFace};
		background-image: none;
	}

	${b(1)}

	&:disabled {
		cursor: not-allowed;
		background-color: ${v.buttonFace};
		background-image: none;

		&::before {
			background-image: ${y(`tick-gray`,j(M))};
		}
	}
`,F=l(O)`
	align-items: center;
`,I=l.label`
	display: inline-flex;
	align-items: center;
	cursor: pointer;
	gap: 6px;
	font-family: ${f};
	font-size: 11px;
	line-height: 13px;
	color: ${v.buttonText};
	${e=>e.$disabled&&S}
	${e=>e.$disabled&&`cursor: not-allowed;`}

	&:active input:not([disabled]) {
		background-color: ${v.buttonFace};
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
`})))()}var R,z;function B(){return(B=e((()=>{R=t(),a(),n(),L(),c(),z=(0,R.forwardRef)(({id:e,className:t,color:n=`primary`,sx:a,label:c,indeterminate:l,...u},d)=>{let f=(0,R.useId)();e??=f;let p=(0,R.useRef)(null),m=(0,R.useCallback)(e=>{p.current=e,typeof d==`function`?d(e):d&&typeof d==`object`&&(d.current=e)},[d]);(0,R.useEffect)(()=>{p.current&&(p.current.indeterminate=l??!1)},[l]);let h=o(P,{id:e,type:`checkbox`,className:c?void 0:r(`checkbox-root`,t,i),$color:n,sx:a,ref:m,...u});return c?o(F,{className:r(`checkbox-root`,t,i),children:s(I,{htmlFor:e,$disabled:u.disabled,className:i,children:[h,o(`span`,{children:c})]})}):h}),z.displayName=`Checkbox`})))()}export{B as n,z as t};