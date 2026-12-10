import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{n as d,r as f}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as p,n as m,r as h}from"./fonts-B09Zz13y.js";import{n as g,r as _,t as v}from"./systemColors-B-6HQEgX.js";import{n as y,s as b}from"./bevels-DJGcmqhU.js";var x,S,C;function w(){return(w=e((()=>{f(),u(),y(),p(),v(),x={small:`32px`,medium:`48px`,large:`64px`},S={small:m.SMALL,medium:m.MEDIUM,large:m.LARGE},C=l.div`
	font-family: ${h};
	font-weight: normal;
	box-sizing: border-box;
	font-size: ${e=>S[e.$size]};
	color: ${e=>_(e.$color,e.theme)};
	text-align: center;
	line-height: 1;
	background: ${e=>e.$src?`url(${JSON.stringify(e.$src)}) center/cover`:g(e.$color,e.theme)};
	width: ${e=>x[e.$size]};
	height: ${e=>x[e.$size]};
	${b}
	overflow: hidden;
	position: relative;
	border-radius: 0;

	${e=>e.$variant===`circle`&&d`
			border-radius: 50%;
		`}

	${e=>e.$variant===`square`&&e.$rounded&&d`
			border-radius: 4px;
		`}

	${e=>!e.$src&&d`
			display: flex;
			align-items: center;
			justify-content: center;
			background: ${g(e.$color,e.theme)};
		`}
`})))()}var T,E;function D(){return(D=e((()=>{T=t(),a(),n(),w(),c(),E=(0,T.forwardRef)(({id:e,className:t,src:n,color:a=`primary`,size:c=`medium`,variant:l=`square`,rounded:u=!1,children:d,sx:f,...p},m)=>{let[h,g]=(0,T.useState)(!1);return(0,T.useEffect)(()=>{g(!1)},[n]),s(C,{id:e,sx:f,ref:m,$src:n&&!h?n:void 0,$color:a,$size:c,$rounded:u,$variant:l,className:r(`avatar-root`,t,i),role:d||p[`aria-label`]?`img`:void 0,"aria-label":d,...p,children:[n&&!h&&o(`img`,{src:n,alt:``,onError:()=>g(!0),style:{display:`none`},"aria-hidden":`true`}),o(`span`,{children:d})]})}),E.displayName=`Avatar`})))()}export{D as n,E as t};