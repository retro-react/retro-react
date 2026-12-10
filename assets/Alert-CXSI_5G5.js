import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{i as d,n as f,r as p}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as m,n as h,r as g}from"./fonts-B09Zz13y.js";import{a as _,d as v,r as y,u as b}from"./system-DvI7BH9r.js";import{i as x,n as S,r as C}from"./states-CK0wJDVQ.js";import{n as w,t as T}from"./systemColors-B-6HQEgX.js";import{a as E,i as D,n as O,r as k}from"./bevels-DJGcmqhU.js";import{n as A,t as j}from"./Portal-CXSuBMiQ.js";var M,N,P,F,I,L;function R(){return(R=e((()=>{p(),u(),O(),m(),C(),_(),T(),v(),M=d`
	from {
		opacity: 0;
		transform: translateX(-100%);
	}
	to {
		opacity: 1;
		transform: translateX(0);
	}
`,N=d`
	from {
		opacity: 0;
		transform: translateX(100%);
	}
	to {
		opacity: 1;
		transform: translateX(0);
	}
`,P=l.div`
	display: inline-flex;
	flex-direction: column;
	position: relative;
	padding: 8px ${({$hasCloseButton:e})=>e?28:10}px 8px
		14px;
	box-sizing: border-box;
	line-height: 1.3;
	font-size: ${h.NORMAL};
	font-family: ${g};
	font-weight: normal;
	${D};
	background: ${y.buttonFace};
	color: ${y.buttonText};
	width: 100%;
	min-height: 32px;

	border-radius: 0;

	&::before {
		content: '';
		position: absolute;
		top: 2px;
		left: 2px;
		bottom: 2px;
		width: 4px;
		background: ${({$color:e,theme:t})=>w(e,t)};
	}

	${({$isOpenProp:e,$position:t})=>e&&f`
			animation: ${t===`top-right`||t===`bottom-right`?N:M}
				0.2s ease-out;
			${x}
		`}
`,F=l.div`
	font-weight: bold;
	margin-bottom: 4px;
	color: ${y.buttonText};
	font-family: ${g};
`,I=b(`close`,`url("data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'8'%20height%3D'7'%20shape-rendering%3D'crispEdges'%3E%3Cpath%20d%3D'M0%200h2v1h1v1h2V1h1V0h2v1H7v1H6v1H5v1h1v1h1v1h1v1H6V6H5V5H3v1H2v1H0V6h1V5h1V4h1V3H2V2H1V1H0z'%2F%3E%3C%2Fsvg%3E")`),L=l.button`
	position: absolute;
	top: 5px;
	right: 5px;
	box-sizing: border-box;
	width: 16px;
	height: 14px;
	margin: 0;
	padding: 0;
	${E};
	background: ${y.buttonFace} ${I} no-repeat 3px 2px;
	color: ${y.buttonText};

	&:active {
		${k};
		background-position: 4px 3px;
	}

	${S(-3)}
`})))()}var z,B,V;function H(){return(H=e((()=>{z=t(),a(),n(),A(),R(),c(),B={"bottom-left":{bottom:10,left:10},"bottom-right":{bottom:10,right:10},"top-left":{top:10,left:10},"top-right":{top:10,right:10}},V=(0,z.forwardRef)(({id:e,className:t,open:n,color:a=`primary`,position:c=`bottom-left`,title:l=``,showCloseButton:u=!1,onClose:d,children:f,sx:p,...m},h)=>{let g=s(P,{id:e,$color:a,$isOpenProp:n!==void 0,$position:c,$hasCloseButton:u,sx:p,ref:h,role:`alert`,className:r(`alert-root`,t,i),...m,children:[u&&o(L,{type:`button`,className:`alert-close-button`,onClick:d,"aria-label":`Close alert`,$color:a}),l&&o(F,{className:`alert-title`,children:l}),f]});return n===void 0?g:n?o(j,{position:B[c]?B[c]:B[`bottom-left`],children:g}):null}),V.displayName=`Alert`})))()}export{H as n,V as t};