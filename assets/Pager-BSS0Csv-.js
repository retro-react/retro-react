import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{i as d,r as f}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as p,i as m,n as h,r as g}from"./fonts-B09Zz13y.js";import{S as _,_ as v,h as y,n as b,w as x}from"./colors-DD98Y1UO.js";import{i as S,n as C,r as w,t as T}from"./states-CK0wJDVQ.js";import{i as E,n as D,r as O,s as k}from"./bevels-DJGcmqhU.js";var A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{f(),u(),D(),x(),p(),w(),A=d`
	0%, 100% { opacity: 1; }
	98% { opacity: 0.97; }
`,j=d`
	0% { background-position: 0 0; }
	100% { background-position: 0 4px; }
`,M=e=>{switch(e){case`terminal`:return{screen:`#001100`,text:b};case`retro`:return{screen:`#000033`,text:`#4488ff`};case`amber`:return{screen:`#221100`,text:`#ffbb33`};default:return{screen:`#002200`,text:v}}},N=l.div`
	display: flex;
	flex-direction: column;
	box-sizing: border-box;
	width: 300px;
	${E}
	background: ${_};
	font-family: ${g};
	padding: 14px;

	background-image: radial-gradient(
		circle at 1px 1px,
		rgba(0, 0, 0, 0.08) 1px,
		transparent 0
	);
	background-size: 3px 3px;
`,P=l.div`
	display: flex;
	align-items: center;
	justify-content: space-between;
	height: 14px;
	margin-bottom: 10px;
`,F=l.div`
	font-family: ${g};
	font-size: ${h.TINY};
	font-weight: bold;
	color: ${y};
	text-transform: uppercase;
	letter-spacing: 1px;
`,I=l.div`
	width: 8px;
	height: 8px;
	border-radius: 50%;
	background: ${e=>M(e.$variant).text};
	box-shadow:
		0 0 5px ${e=>M(e.$variant).text},
		inset 1px 1px 1px rgba(255, 255, 255, 0.4);
	animation: ${A} 2s ease-in-out infinite;
	${S}
`,L=l.div`
	display: flex;
	align-items: center;
	justify-content: center;
	box-sizing: border-box;
	height: 110px;
	padding: 10px 14px;
	background: ${e=>M(e.$variant).screen};
	color: ${e=>M(e.$variant).text};
	${k}
	font-family: ${m};
	overflow: hidden;
	position: relative;

	&::after {
		content: '';
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(
			0deg,
			transparent,
			transparent 2px,
			rgba(0, 0, 0, 0.12) 2px,
			rgba(0, 0, 0, 0.12) 3px
		);
		pointer-events: none;
		animation: ${j} 4s linear infinite;
		${S}
	}
`,R=l.div`
	overflow: hidden;
	height: 100%;
	width: 100%;
	position: relative;
`,z=l.div`
	position: absolute;
	inset: 0;
	display: flex;
	align-items: center;
	justify-content: center;
	font-family: ${m};
	color: ${e=>M(e.$variant).text};
	font-size: 15px;
	font-weight: bold;
	letter-spacing: 1px;
	text-align: center;
	padding: 8px;
	line-height: 1.4;
	z-index: 1;
	text-shadow:
		0 0 4px currentColor,
		0 0 8px currentColor;
	animation: ${A} 4s ease-in-out infinite;
	${S}
	word-wrap: break-word;
	overflow-wrap: break-word;
`,B=l.div`
	font-family: ${g};
	font-size: ${h.TINY};
	font-weight: bold;
	color: ${y};
	text-align: center;
	margin: 8px 0;
`,V=l.div`
	display: flex;
	justify-content: space-between;
	gap: 10px;
`,H=l.button`
	flex: 1;
	height: 30px;
	${E}
	background: ${_};
	color: ${y};
	font-family: ${g};
	font-size: ${h.SMALL};
	font-weight: bold;
	cursor: pointer;

	&:active:not(:disabled) {
		${O}
	}

	${C(-4)}

	&:disabled {
		${T}
		cursor: not-allowed;
	}
`})))()}var W,G;function K(){return(K=e((()=>{W=t(),a(),n(),U(),c(),G=(0,W.forwardRef)(({messages:e,onButtonPress:t,variant:n=`default`,deviceLabel:a=`RETROCOM-90`,prevLabel:c=`◀ PREV`,nextLabel:l=`NEXT ▶`,renderPageIndicator:u=(e,t)=>`${e} / ${t}`,className:d,id:f,sx:p,...m},h)=>{let[g,_]=(0,W.useState)(0),v=e.length===0;g!==0&&g>=e.length&&_(0);let y=g<e.length?g:0,b=()=>{if(v)return;let n=(y+1)%e.length;_(n),t?.(n)},x=()=>{if(v)return;let n=(y-1+e.length)%e.length;_(n),t?.(n)};return s(N,{ref:h,id:f,sx:p,className:r(`pager-root`,d,i),...m,children:[s(P,{children:[o(F,{children:a}),o(I,{$variant:n,"aria-hidden":`true`})]}),o(L,{$variant:n,children:o(R,{"aria-live":`polite`,children:!v&&o(z,{$variant:n,children:e[y]},y)})}),o(B,{children:u(v?0:y+1,e.length)}),s(V,{children:[o(H,{type:`button`,onClick:x,disabled:v,children:c}),o(H,{type:`button`,onClick:b,disabled:v,children:l})]})]})}),G.displayName=`Pager`})))()}export{K as n,G as t};