import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as l,t as u}from"./emotion-styled.browser.esm-CmT20dOv.js";import{n as d,r as f}from"./emotion-react.browser.esm-ButOzGB-.js";import{a as p,r as m}from"./fonts-B09Zz13y.js";import{C as h,E as g,h as _}from"./colors-TRrPGWVN.js";import{n as v,r as y,t as b}from"./states-lnDFILZy.js";import{a as x,n as S,r as C}from"./bevels-D-iL6tW6.js";import{a as w,d as T,f as E,l as D,u as O}from"./fieldStyles-Chm2U6Kz.js";var k,A,j;function M(){return(M=e((()=>{f(),u(),S(),g(),p(),y(),T(),k=l.div`
	position: relative;
	display: inline-flex;
	align-items: center;
	font-family: ${m};
`,A=l.input`
	${w}
	flex: 1 1 auto;
	${e=>O(e.$variant)}

	${e=>E(e.$size)?d`
					${D(e.$size)}
					min-width: ${e.$size===`small`?`150px`:`200px`};
				`:d`
					font-size: ${e.$size};
					padding: 3px 4px;
					min-width: 200px;
				`}

	/* Room for the 16px toggle button inside the edge. */
	${e=>e.$hasToggle!==!1&&`padding-right: 20px;`}
`,j=l.button`
	position: absolute;
	box-sizing: border-box;
	right: 2px;
	top: 2px;
	bottom: 2px;
	width: 16px;
	margin: 0;
	padding: 0;
	${x}
	background: ${h};
	font-family: ${m};
	font-size: 9px;
	line-height: 1;
	color: ${_};
	cursor: pointer;
	display: flex;
	align-items: center;
	justify-content: center;
	${v(-3)}

	${e=>e.$variant===`terminal`&&d`
			background: #333;
			color: #90ee90;
		`}

	&:active:not(:disabled),
	&[aria-pressed='true'] {
		${C}
		padding: 1px 0 0 1px;
	}

	&:disabled {
		${b}
		cursor: not-allowed;
	}
`})))()}var N,P,F;function I(){return(I=e((()=>{N=t(),a(),n(),M(),c(),P=()=>o(`svg`,{width:`9`,height:`5`,viewBox:`0 0 9 5`,shapeRendering:`crispEdges`,fill:`currentColor`,"aria-hidden":`true`,focusable:`false`,children:o(`path`,{d:`M2 0h5v1H2zM1 1h1v1H1zM7 1h1v1H7zM0 2h1v1H0zM8 2h1v1H8zM1 3h1v1H1zM7 3h1v1H7zM2 4h5v1H2zM3 1h3v3H3z`})}),F=(0,N.forwardRef)(({id:e,className:t,variant:n=`classic`,size:a=`medium`,showToggle:c=!0,sx:l,onPasswordChange:u,onChange:d,...f},p)=>{let[m,h]=(0,N.useState)(!1),g=e=>{u?.(e.target.value),d?.(e)},_=()=>{h(e=>!e)};return s(k,{className:r(`password-input-root`,t,i),sx:l,children:[o(A,{...f,ref:p,id:e,type:m?`text`:`password`,$variant:n,$size:a,$hasToggle:c,onChange:g,className:`password-input-field`}),c&&o(j,{type:`button`,$variant:n,onClick:_,disabled:f.disabled,className:`password-toggle-button`,"aria-label":m?`Hide password`:`Show password`,"aria-pressed":m,children:o(P,{})})]})}),F.displayName=`PasswordInput`})))()}export{I as n,F as t};