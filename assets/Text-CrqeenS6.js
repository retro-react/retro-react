import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,t as s}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as c,t as l}from"./emotion-styled.browser.esm-Clpgacgy.js";import{n as u,r as d}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as f,r as p}from"./fonts-B09Zz13y.js";import{u as m,w as h}from"./colors-DD98Y1UO.js";import{a as g,r as _}from"./system-DvI7BH9r.js";import{i as v,r as y}from"./states-CK0wJDVQ.js";import{n as b,t as x}from"./systemColors-B-6HQEgX.js";import{a as S,r as C}from"./retroEffects-U_FeLLey.js";var w,T;function E(){return(E=e((()=>{w={h1:`24px`,h2:`20px`,h3:`16px`,h4:`14px`,h5:`12px`,h6:`11px`,body1:`12px`,body2:`11px`,paragraph:`11px`,small:`10px`},T=e=>w[e]||`11px`})))()}var D,O;function k(){return(k=e((()=>{d(),l(),h(),f(),y(),g(),x(),C(),E(),D={warn:`#707000`,greyscale:_.grayText},O=c.div`
	font-family: ${p};

	text-align: ${e=>e.$align};
	margin: 0;
	padding: 0;

	${e=>e.$blink?u`
					animation: ${S} 1s linear infinite;
					${v}
				`:``}

	${e=>e.$bevel?`
				text-shadow:
					1px 1px 0 ${_.buttonHighlight},
					2px 2px 0 ${_.buttonShadow};
				font-weight: bold;
			`:``}

	${e=>u`
			font-size: ${T(e.$variant)};
			font-weight: ${e.$variant.startsWith(`h`)?`700`:`400`};
		`}
	
	color: ${e=>e.$color===`#000000`?_.buttonText:e.theme?.colors?.[e.$color]?b(e.$color,e.theme):D[e.$color]??b(e.$color,e.theme)};
	${e=>e.$color===`rainbow`?u`
					background: linear-gradient(to right, ${m.join(`,`)});
					-webkit-background-clip: text;
					-webkit-text-fill-color: transparent;
				`:``}
`})))()}var A,j,M;function N(){return(N=e((()=>{A=t(),a(),n(),k(),s(),j={h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,h5:`h5`,h6:`h6`,body1:`p`,body2:`p`,paragraph:`p`,small:`p`},M=(0,A.forwardRef)(({id:e,className:t,children:n,color:a=`#000000`,variant:s=`paragraph`,align:c=`left`,bevel:l=!1,blink:u=!1,sx:d,...f},p)=>{let m=j[s];return o(O,{as:m,$align:c,$bevel:l,$blink:u,$color:a,$variant:s,ref:p,id:e,sx:d,className:r(`text-root`,t,i),...f,children:n})}),M.displayName=`Text`})))()}export{N as n,M as t};