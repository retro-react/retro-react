import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Dh0sGHMO.js";import{D as r,E as i,O as a,k as o,n as s,r as c,t as l}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as u,t as d}from"./emotion-styled.browser.esm-Clpgacgy.js";import{n as f,r as p}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as m,n as h,r as g}from"./fonts-B09Zz13y.js";import{a as _,d as v,r as y,u as b}from"./system-DvI7BH9r.js";import{r as x,t as S}from"./states-CK0wJDVQ.js";import{a as C,n as w,s as T}from"./bevels-DJGcmqhU.js";var E,D,O,k,A,j,M,N;function P(){return(P=t((()=>{p(),d(),w(),m(),x(),_(),v(),E=e=>{switch(e){case`process`:return`#008080`;case`warning`:return`#800000`;case`success`:return`#008000`;default:return y.highlight}},D=e=>e===`process`||e===`warning`||e===`success`?`#ffffff`:y.highlightText,O=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='7' height='7' shape-rendering='crispEdges'%3E%3Cpath fill='%23fff' d='M6 0h1v3H6zM5 1h1v3H5zM4 2h1v3H4zM3 3h1v3H3zM2 4h1v3H2zM1 3h1v3H1zM0 2h1v3H0z'/%3E%3C/svg%3E")`,k=u.div`
	display: flex;
	align-items: flex-start;
	justify-content: flex-start;
	gap: 0;
	font-family: ${g};
	padding: 8px;
`,A=u.div`
	box-sizing: border-box;
	width: 22px;
	height: 22px;
	display: flex;
	align-items: center;
	justify-content: center;
	background: ${y.buttonFace};
	color: ${y.buttonText};
	${C}
	font-family: ${g};
	font-size: ${h.NORMAL};
	font-weight: normal;
	line-height: 1;
	position: relative;

	${({$active:e,$variant:t})=>e&&f`
			${T}
			background: ${E(t)};
			color: ${D(t)};
			font-weight: bold;
		`}

	${({$completed:e,$active:t,$variant:n})=>e&&!t&&f`
			background: ${E(n)}
				${D(n)===y.highlightText?b(`step-tick`,O):O}
				no-repeat center;
		`}

	${({$active:e,$completed:t})=>!e&&!t&&S}
`,j=u.div`
	flex: 1;
	box-sizing: border-box;
	height: 2px;
	min-width: 40px;
	margin: 10px 4px 0 4px;
	/* Etched line: grey over white. */
	border-top: 1px solid ${y.buttonShadow};
	border-bottom: 1px solid ${y.buttonHighlight};

	${({$completed:e,$variant:t})=>e&&`
		border-color: ${E(t)};
	`}
`,M=u.p`
	margin: 4px 0 0 0;
	font-size: ${h.NORMAL};
	font-family: ${g};
	text-align: center;
	max-width: 120px;
	line-height: 1.2;
	word-break: break-word;
	color: ${y.buttonText};
	font-weight: ${({$active:e})=>e?`bold`:`normal`};

	${({$active:e,$completed:t})=>!e&&!t&&S}
`,N=u.div`
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: flex-start;
	position: relative;
	min-height: 44px;
`})))()}var F,I;function L(){return(L=t((()=>{F=e(n()),o(),r(),P(),l(),I=(0,F.forwardRef)(({id:e,className:t,activeStep:n,steps:r,variant:o=`default`,showLabels:l=!0,sx:u={},...d},f)=>s(k,{id:e,ref:f,sx:u,className:i(`stepper-root`,t,a),role:`list`,...d,children:r.map((e,t)=>c(F.Fragment,{children:[c(N,{role:`listitem`,"aria-current":t===n?`step`:void 0,"aria-label":l?void 0:e,children:[s(A,{$active:t===n,$completed:t<n,$variant:o,children:t<n?``:t+1}),l&&s(M,{$active:t===n,$completed:t<n,$variant:o,title:e,children:e})]}),t<r.length-1&&s(j,{role:`presentation`,$variant:o,$completed:t<n})]},t))})),I.displayName=`Stepper`})))()}export{L as n,I as t};