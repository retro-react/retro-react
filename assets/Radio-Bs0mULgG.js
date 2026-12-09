import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as l,t as u}from"./emotion-styled.browser.esm-CmT20dOv.js";import{a as d,n as f,r as p}from"./fonts-B09Zz13y.js";import{C as m,E as h,T as g,h as _,x as v}from"./colors-TRrPGWVN.js";import{n as y,r as b,t as x}from"./states-lnDFILZy.js";var S,C,w,T,E,D;function O(){return(O=e((()=>{u(),h(),d(),b(),S=l.fieldset`
	border: none;
	padding: 0;
	margin: 0;

	display: flex;
	flex-direction: column;
	gap: 6px;

	font-family: ${p};
`,C=e=>`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12'%3E%3Cpath d='M8 0H4v1H2v1H1v2H0v4h1v2h1V8H1V4h1V2h2V1h4v1h2V1H8V0z' fill='%23808080'/%3E%3Cpath d='M8 1H4v1H2v2H1v4h1v1h1V8H2V4h1V3h1V2h4v1h2V2H8V1z' fill='%23000'/%3E%3Cpath fill-rule='evenodd' d='M9 3h1v1H9V3zm1 5V4h1v4h-1zm-2 2V9h1V8h1v2H8zm-4 0v1h4v-1H4zm0 0V9H2v1h2z' fill='%23dfdfdf'/%3E%3Cpath d='M11 2h-1v2h1v4h-1v2H8v1H4v-1H2v1h2v1h4v-1h2v-1h1V8h1V4h-1V2z' fill='%23fff'/%3E%3Cpath d='M4 2h4v1h1v1h1v4H9v1H8v1H4V9H3V8H2V4h1V3h1V2z' fill='${encodeURIComponent(e)}'/%3E%3C/svg%3E")`,w=e=>`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4'%3E%3Cpath d='M3 0H1v1H0v2h1v1h2V3h1V1H3V0z' fill='${encodeURIComponent(e)}'/%3E%3C/svg%3E")`,T=l.input`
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

	background: ${C(v)} no-repeat;
	transition: none;

	&::after {
		content: '';
		position: absolute;
		top: 4px;
		left: 4px;
		width: 4px;
		height: 4px;
		background: ${w(_)} no-repeat;
		opacity: 0;
	}

	&:checked::after {
		opacity: 1;
	}

	&:active:not([disabled]) {
		background-image: ${C(m)};
	}

	&:disabled {
		cursor: not-allowed;
		background-image: ${C(m)};

		&::after {
			background-image: ${w(g)};
		}
	}

	${y(1)}

	/* With a label, the focus rectangle goes around the text, as in Windows. */
	&:focus-visible:has(+ label) {
		outline: none;
	}
`,E=l.div`
	display: flex;
	align-items: center;
	gap: 6px;

	cursor: pointer;
	line-height: 1;
`,D=l.label`
	font-family: ${p};
	font-size: ${f.NORMAL};
	color: ${_};
	cursor: pointer;
	line-height: 13px;

	input:disabled + & {
		${x}
		cursor: not-allowed;
	}

	input:focus-visible + & {
		outline: 1px dotted currentColor;
		outline-offset: 1px;
	}
`})))()}var k,A,j;function M(){return(M=e((()=>{k=t(),a(),n(),O(),c(),A=(0,k.forwardRef)(({id:e,className:t,children:n,defaultValue:a,value:s,name:c,disabled:l=!1,sx:u,onChange:d,...f},p)=>{let m=s!==void 0,[h,g]=(0,k.useState)(a),_=m?s:h,v=e=>{m||g(e),d&&d(e)},y=k.Children.map(n,e=>{if((0,k.isValidElement)(e)&&e.type===j){let t=e.props,n=t.onChange;return(0,k.cloneElement)(e,{checked:t.value!==void 0&&_!==void 0&&String(t.value)===_,name:t.name??c,onChange:e=>{n?.(e),e.defaultPrevented||v(String(t.value))},disabled:l||t.disabled})}return e});return o(S,{id:e,className:r(`radio-group-root`,t,i),role:`radiogroup`,disabled:l,...f,sx:u,ref:p,children:y})}),A.displayName=`RadioGroup`,j=(0,k.forwardRef)(({label:e=``,checked:t,name:n,id:a,...c},l)=>{let u=(0,k.useId)(),d=a??u;return s(E,{className:r(`radio-root`,i),children:[o(T,{id:d,name:n,type:`radio`,checked:t,ref:l,...c}),e&&o(D,{htmlFor:d,children:e})]})}),j.displayName=`Radio`})))()}export{A as n,M as r,j as t};