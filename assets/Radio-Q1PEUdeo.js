import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{a as d,n as f,r as p}from"./fonts-B09Zz13y.js";import{t as m,w as h,x as g}from"./colors-DD98Y1UO.js";import{a as _,d as v,i as y,r as b,u as x}from"./system-DvI7BH9r.js";import{n as S,r as C,t as w}from"./states-CK0wJDVQ.js";var T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{u(),h(),d(),C(),_(),v(),T=y.buttonFace,E=y.buttonShadow,D=l.fieldset`
	border: none;
	padding: 0;
	margin: 0;

	display: flex;
	flex-direction: column;
	gap: 6px;

	font-family: ${p};
`,O=e=>`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12'%3E%3Cpath d='M8 0H4v1H2v1H1v2H0v4h1v2h1V8H1V4h1V2h2V1h4v1h2V1H8V0z' fill='%23808080'/%3E%3Cpath d='M8 1H4v1H2v2H1v4h1v1h1V8H2V4h1V3h1V2h4v1h2V2H8V1z' fill='%23000'/%3E%3Cpath fill-rule='evenodd' d='M9 3h1v1H9V3zm1 5V4h1v4h-1zm-2 2V9h1V8h1v2H8zm-4 0v1h4v-1H4zm0 0V9H2v1h2z' fill='%23dfdfdf'/%3E%3Cpath d='M11 2h-1v2h1v4h-1v2H8v1H4v-1H2v1h2v1h4v-1h2v-1h1V8h1V4h-1V2z' fill='%23fff'/%3E%3Cpath d='M4 2h4v1h1v1h1v4H9v1H8v1H4V9H3V8H2V4h1V3h1V2z' fill='${encodeURIComponent(e)}'/%3E%3C/svg%3E")`,k=e=>`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4'%3E%3Cpath d='M3 0H1v1H0v2h1v1h2V3h1V1H3V0z' fill='${encodeURIComponent(e)}'/%3E%3C/svg%3E")`,A=l.input`
	-webkit-appearance: none;
	-moz-appearance: none;
	appearance: none;
	border: none;
	border-radius: 0;
	margin: 0;
	padding: 0;

	display: inline-block;
	position: relative;
	flex-shrink: 0;
	height: 12px;
	width: 12px;

	cursor: pointer;

	background: ${x(`radio`,O(g))} no-repeat;
	transition: none;

	&::after {
		content: '';
		position: absolute;
		top: 4px;
		left: 4px;
		width: 4px;
		height: 4px;
		background: ${x(`radio-dot`,k(m))} no-repeat;
		opacity: 0;
	}

	&:checked::after {
		opacity: 1;
	}

	&:active:not([disabled]) {
		background-image: ${x(`radio-face`,O(T))};
	}

	&:disabled {
		cursor: not-allowed;
		background-image: ${x(`radio-face`,O(T))};

		&::after {
			background-image: ${x(`radio-dot-gray`,k(E))};
		}
	}

	${S(1)}

	/* With a label, the focus rectangle goes around the text, as in Windows. */
	&:focus-visible:has(+ label) {
		outline: none;
	}
`,j=l.div`
	display: flex;
	align-items: center;
	gap: 6px;

	cursor: pointer;
	line-height: 1;
`,M=l.label`
	font-family: ${p};
	font-size: ${f.NORMAL};
	color: ${b.buttonText};
	cursor: pointer;
	line-height: 13px;

	input:disabled + & {
		${w}
		cursor: not-allowed;
	}

	input:focus-visible + & {
		outline: 1px dotted currentColor;
		outline-offset: 1px;
	}
`})))()}var P,F,I;function L(){return(L=e((()=>{P=t(),a(),n(),N(),c(),F=(0,P.forwardRef)(({id:e,className:t,children:n,defaultValue:a,value:s,name:c,disabled:l=!1,sx:u,onChange:d,...f},p)=>{let m=s!==void 0,[h,g]=(0,P.useState)(a),_=m?s:h,v=e=>{m||g(e),d&&d(e)},y=P.Children.map(n,e=>{if((0,P.isValidElement)(e)&&e.type===I){let t=e.props,n=t.onChange;return(0,P.cloneElement)(e,{checked:t.value!==void 0&&_!==void 0&&String(t.value)===_,name:t.name??c,onChange:e=>{n?.(e),e.defaultPrevented||v(String(t.value))},disabled:l||t.disabled})}return e});return o(D,{id:e,className:r(`radio-group-root`,t,i),role:`radiogroup`,disabled:l,...f,sx:u,ref:p,children:y})}),F.displayName=`RadioGroup`,I=(0,P.forwardRef)(({label:e=``,checked:t,name:n,id:a,...c},l)=>{let u=(0,P.useId)(),d=a??u;return s(j,{className:r(`radio-root`,i),children:[o(A,{id:d,name:n,type:`radio`,checked:t,ref:l,...c}),e&&o(M,{htmlFor:d,children:e})]})}),I.displayName=`Radio`})))()}export{F as n,L as r,I as t};