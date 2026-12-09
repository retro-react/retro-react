import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Ch6ambxs.js";import{D as r,E as i,O as a,k as o,n as s,r as c,t as l}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as u,t as d}from"./emotion-styled.browser.esm-CmT20dOv.js";import{n as f,r as p}from"./emotion-react.browser.esm-ButOzGB-.js";import{a as m,n as h,r as g}from"./fonts-B09Zz13y.js";import{C as _,E as v,S as y,T as b,h as x,w as S}from"./colors-TRrPGWVN.js";import{r as C,t as w}from"./states-lnDFILZy.js";import{a as T,n as E,s as D}from"./bevels-D-iL6tW6.js";var O,k,A,j,M,N,P;function F(){return(F=t((()=>{p(),d(),E(),v(),m(),C(),O=e=>{switch(e){case`process`:return`#008080`;case`warning`:return`#800000`;case`success`:return`#008000`;default:return y}},k=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='7' height='7' shape-rendering='crispEdges'%3E%3Cpath fill='%23fff' d='M6 0h1v3H6zM5 1h1v3H5zM4 2h1v3H4zM3 3h1v3H3zM2 4h1v3H2zM1 3h1v3H1zM0 2h1v3H0z'/%3E%3C/svg%3E")`,A=u.div`
	display: flex;
	align-items: flex-start;
	justify-content: flex-start;
	gap: 0;
	font-family: ${g};
	padding: 8px;
`,j=u.div`
	box-sizing: border-box;
	width: 22px;
	height: 22px;
	display: flex;
	align-items: center;
	justify-content: center;
	background: ${_};
	color: ${x};
	${T}
	font-family: ${g};
	font-size: ${h.NORMAL};
	font-weight: normal;
	line-height: 1;
	position: relative;

	${({$active:e,$variant:t})=>e&&f`
			${D}
			background: ${O(t)};
			color: ${`#FFFFFF`};
			font-weight: bold;
		`}

	${({$completed:e,$active:t,$variant:n})=>e&&!t&&f`
			background: ${O(n)} ${k} no-repeat center;
		`}

	${({$active:e,$completed:t})=>!e&&!t&&w}
`,M=u.div`
	flex: 1;
	box-sizing: border-box;
	height: 2px;
	min-width: 40px;
	margin: 10px 4px 0 4px;
	/* Etched line: grey over white. */
	border-top: 1px solid ${b};
	border-bottom: 1px solid ${S};

	${({$completed:e,$variant:t})=>e&&`
		border-color: ${O(t)};
	`}
`,N=u.p`
	margin: 4px 0 0 0;
	font-size: ${h.NORMAL};
	font-family: ${g};
	text-align: center;
	max-width: 120px;
	line-height: 1.2;
	word-break: break-word;
	color: ${x};
	font-weight: ${({$active:e})=>e?`bold`:`normal`};

	${({$active:e,$completed:t})=>!e&&!t&&w}
`,P=u.div`
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: flex-start;
	position: relative;
	min-height: 44px;
`})))()}var I,L;function R(){return(R=t((()=>{I=e(n()),o(),r(),F(),l(),L=(0,I.forwardRef)(({id:e,className:t,activeStep:n,steps:r,variant:o=`default`,showLabels:l=!0,sx:u={},...d},f)=>s(A,{id:e,ref:f,sx:u,className:i(`stepper-root`,t,a),role:`list`,...d,children:r.map((e,t)=>c(I.Fragment,{children:[c(P,{role:`listitem`,"aria-current":t===n?`step`:void 0,"aria-label":l?void 0:e,children:[s(j,{$active:t===n,$completed:t<n,$variant:o,children:t<n?``:t+1}),l&&s(N,{$active:t===n,$completed:t<n,$variant:o,title:e,children:e})]}),t<r.length-1&&s(M,{role:`presentation`,$variant:o,$completed:t<n})]},t))})),L.displayName=`Stepper`})))()}export{R as n,L as t};