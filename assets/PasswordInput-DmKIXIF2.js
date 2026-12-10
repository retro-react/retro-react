import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{n as d,r as f}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as p,r as m}from"./fonts-B09Zz13y.js";import{a as h,r as g}from"./system-DvI7BH9r.js";import{n as _,r as v,t as y}from"./states-CK0wJDVQ.js";import{a as b,n as x,r as S}from"./bevels-DJGcmqhU.js";import{a as C,d as w,f as T,l as E,u as D}from"./fieldStyles-DP1-7ibv.js";var O,k,A;function j(){return(j=e((()=>{f(),u(),x(),p(),v(),h(),w(),O=l.div`
	position: relative;
	display: inline-flex;
	align-items: center;
	font-family: ${m};
`,k=l.input`
	${C}
	flex: 1 1 auto;
	${e=>D(e.$variant)}

	${e=>T(e.$size)?d`
					${E(e.$size)}
					min-width: ${e.$size===`small`?`150px`:`200px`};
				`:d`
					font-size: ${e.$size};
					padding: 3px 4px;
					min-width: 200px;
				`}

	/* Room for the 16px toggle button inside the edge. */
	${e=>e.$hasToggle!==!1&&`padding-right: 20px;`}
`,A=l.button`
	position: absolute;
	box-sizing: border-box;
	right: 2px;
	top: 2px;
	bottom: 2px;
	width: 16px;
	margin: 0;
	padding: 0;
	${b}
	background: ${g.buttonFace};
	font-family: ${m};
	font-size: 9px;
	line-height: 1;
	color: ${g.buttonText};
	cursor: pointer;
	display: flex;
	align-items: center;
	justify-content: center;
	${_(-3)}

	${e=>e.$variant===`terminal`&&d`
			background: #333;
			color: #90ee90;
		`}

	&:active:not(:disabled),
	&[aria-pressed='true'] {
		${S}
		padding: 1px 0 0 1px;
	}

	&:disabled {
		${y}
		cursor: not-allowed;
	}
`})))()}var M,N,P;function F(){return(F=e((()=>{M=t(),a(),n(),j(),c(),N=()=>o(`svg`,{width:`9`,height:`5`,viewBox:`0 0 9 5`,shapeRendering:`crispEdges`,fill:`currentColor`,"aria-hidden":`true`,focusable:`false`,children:o(`path`,{d:`M2 0h5v1H2zM1 1h1v1H1zM7 1h1v1H7zM0 2h1v1H0zM8 2h1v1H8zM1 3h1v1H1zM7 3h1v1H7zM2 4h5v1H2zM3 1h3v3H3z`})}),P=(0,M.forwardRef)(({id:e,className:t,variant:n=`classic`,size:a=`medium`,showToggle:c=!0,sx:l,onPasswordChange:u,onChange:d,...f},p)=>{let[m,h]=(0,M.useState)(!1),g=e=>{u?.(e.target.value),d?.(e)},_=()=>{h(e=>!e)};return s(O,{className:r(`password-input-root`,t,i),sx:l,children:[o(k,{...f,ref:p,id:e,type:m?`text`:`password`,$variant:n,$size:a,$hasToggle:c,onChange:g,className:`password-input-field`}),c&&o(A,{type:`button`,$variant:n,onClick:_,disabled:f.disabled,className:`password-toggle-button`,"aria-label":m?`Hide password`:`Show password`,"aria-pressed":m,children:o(N,{})})]})}),P.displayName=`PasswordInput`})))()}export{F as n,P as t};