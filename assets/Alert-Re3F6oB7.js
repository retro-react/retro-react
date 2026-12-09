import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as l,t as u}from"./emotion-styled.browser.esm-CmT20dOv.js";import{i as d,n as f,r as p}from"./emotion-react.browser.esm-ButOzGB-.js";import{a as m,n as h,r as g}from"./fonts-B09Zz13y.js";import{C as _,E as v,h as y}from"./colors-TRrPGWVN.js";import{i as b,n as x,r as S}from"./states-lnDFILZy.js";import{n as C,t as w}from"./systemColors-Bo32DXhH.js";import{a as T,i as E,n as D,r as O}from"./bevels-D-iL6tW6.js";import{n as k,t as A}from"./Portal-CCtzWvl3.js";var j,M,N,P,F,I;function L(){return(L=e((()=>{p(),u(),D(),v(),m(),S(),w(),j=d`
	from {
		opacity: 0;
		transform: translateX(-100%);
	}
	to {
		opacity: 1;
		transform: translateX(0);
	}
`,M=d`
	from {
		opacity: 0;
		transform: translateX(100%);
	}
	to {
		opacity: 1;
		transform: translateX(0);
	}
`,N=l.div`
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
	${E};
	background: ${_};
	color: ${y};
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
		background: ${({$color:e,theme:t})=>C(e,t)};
	}

	${({$isOpenProp:e,$position:t})=>e&&f`
			animation: ${t===`top-right`||t===`bottom-right`?M:j}
				0.2s ease-out;
			${b}
		`}
`,P=l.div`
	font-weight: bold;
	margin-bottom: 4px;
	color: ${y};
	font-family: ${g};
`,F=`url("data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'8'%20height%3D'7'%20shape-rendering%3D'crispEdges'%3E%3Cpath%20d%3D'M0%200h2v1h1v1h2V1h1V0h2v1H7v1H6v1H5v1h1v1h1v1h1v1H6V6H5V5H3v1H2v1H0V6h1V5h1V4h1V3H2V2H1V1H0z'%2F%3E%3C%2Fsvg%3E")`,I=l.button`
	position: absolute;
	top: 5px;
	right: 5px;
	box-sizing: border-box;
	width: 16px;
	height: 14px;
	margin: 0;
	padding: 0;
	${T};
	background: ${_} ${F} no-repeat 3px 2px;
	color: ${y};

	&:active {
		${O};
		background-position: 4px 3px;
	}

	${x(-3)}
`})))()}var R,z,B;function V(){return(V=e((()=>{R=t(),a(),n(),k(),L(),c(),z={"bottom-left":{bottom:10,left:10},"bottom-right":{bottom:10,right:10},"top-left":{top:10,left:10},"top-right":{top:10,right:10}},B=(0,R.forwardRef)(({id:e,className:t,open:n,color:a=`primary`,position:c=`bottom-left`,title:l=``,showCloseButton:u=!1,onClose:d,children:f,sx:p,...m},h)=>{let g=s(N,{id:e,$color:a,$isOpenProp:n!==void 0,$position:c,$hasCloseButton:u,sx:p,ref:h,role:`alert`,className:r(`alert-root`,t,i),...m,children:[u&&o(I,{type:`button`,className:`alert-close-button`,onClick:d,"aria-label":`Close alert`,$color:a}),l&&o(P,{className:`alert-title`,children:l}),f]});return n===void 0?g:n?o(A,{position:z[c]?z[c]:z[`bottom-left`],children:g}):null}),B.displayName=`Alert`})))()}export{V as n,B as t};