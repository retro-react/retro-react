import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{D as n,E as r,O as i,k as a,n as o,t as s}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as c,t as l}from"./emotion-styled.browser.esm-CmT20dOv.js";import{n as u,r as d}from"./emotion-react.browser.esm-ButOzGB-.js";import{a as f,r as p}from"./fonts-B09Zz13y.js";import{E as m,u as h}from"./colors-TRrPGWVN.js";import{i as g,r as _}from"./states-lnDFILZy.js";import{n as v,t as y}from"./systemColors-Bo32DXhH.js";import{a as b,r as x}from"./retroEffects-tGk7rMfW.js";var S,C;function w(){return(w=e((()=>{S={h1:`24px`,h2:`20px`,h3:`16px`,h4:`14px`,h5:`12px`,h6:`11px`,body1:`12px`,body2:`11px`,paragraph:`11px`,small:`10px`},C=e=>S[e]||`11px`})))()}var T,E;function D(){return(D=e((()=>{d(),l(),m(),f(),_(),y(),x(),w(),T={warn:`#808000`,greyscale:`#808080`},E=c.div`
	font-family: ${p};

	text-align: ${e=>e.$align};
	margin: 0;
	padding: 0;

	${e=>e.$blink?u`
					animation: ${b} 1s linear infinite;
					${g}
				`:``}

	${e=>e.$bevel?`
				text-shadow:
					1px 1px 0 #ffffff,
					2px 2px 0 #808080;
				font-weight: bold;
			`:``}

	${e=>u`
			font-size: ${C(e.$variant)};
			font-weight: ${e.$variant.startsWith(`h`)?`700`:`400`};
		`}
	
	color: ${e=>e.theme?.colors?.[e.$color]??T[e.$color]??v(e.$color,e.theme)};
	${e=>e.$color===`rainbow`?u`
					background: linear-gradient(to right, ${h.join(`,`)});
					-webkit-background-clip: text;
					-webkit-text-fill-color: transparent;
				`:``}
`})))()}var O,k,A;function j(){return(j=e((()=>{O=t(),a(),n(),D(),s(),k={h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,h5:`h5`,h6:`h6`,body1:`p`,body2:`p`,paragraph:`p`,small:`p`},A=(0,O.forwardRef)(({id:e,className:t,children:n,color:a=`#000000`,variant:s=`paragraph`,align:c=`left`,bevel:l=!1,blink:u=!1,sx:d,...f},p)=>{let m=k[s];return o(E,{as:m,$align:c,$bevel:l,$blink:u,$color:a,$variant:s,ref:p,id:e,sx:d,className:r(`text-root`,t,i),...f,children:n})}),A.displayName=`Text`})))()}export{j as n,A as t};