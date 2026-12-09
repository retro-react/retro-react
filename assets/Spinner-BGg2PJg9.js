import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as l,t as u}from"./emotion-styled.browser.esm-CmT20dOv.js";import{i as d,r as f}from"./emotion-react.browser.esm-ButOzGB-.js";import{a as p,r as m}from"./fonts-B09Zz13y.js";import{C as h,E as g,h as _}from"./colors-TRrPGWVN.js";import{i as v,r as y}from"./states-lnDFILZy.js";import{i as b,n as x}from"./bevels-D-iL6tW6.js";var S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{f(),u(),x(),g(),p(),y(),S=d`
	0% {
		transform: rotate(0deg);
	}
	100% {
		transform: rotate(360deg);
	}
`,C=d`
	0%, 80%, 100% {
		transform: scale(1);
		opacity: 0.3;
	}
	40% {
		transform: scale(1.5);
		opacity: 1;
	}
`,w=d`
	0%, 100% {
		height: var(--spinner-bar-min);
	}
	50% {
		height: var(--spinner-bar-max);
	}
`,T=l.div`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	font-family: ${m};
`,E={small:`16px`,medium:`24px`,large:`32px`},D=l.div`
	width: ${({$size:e})=>E[e]};
	height: ${({$size:e})=>E[e]};
	position: relative;
	display: inline-flex;
	align-items: center;
	justify-content: center;

	&::before {
		content: '⧗';
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		height: 100%;
		font-size: ${({$size:e})=>E[e]};
		color: ${_};
		line-height: 1;
		animation: ${S} 1.5s linear infinite;
		${v}
	}
`,O=l.div`
	display: flex;
	align-items: center;
	gap: ${({$size:e})=>e===`small`?`2px`:e===`medium`?`4px`:`6px`};
`,k={small:`3px`,medium:`4px`,large:`6px`},A=l.div`
	width: ${({$size:e})=>k[e]};
	height: ${({$size:e})=>k[e]};
	background: ${_};
	border-radius: 0; /* Square dots for authentic feel */
	animation: ${C} 1s ease-in-out infinite;
	${v}

	&:nth-of-type(1) {
		animation-delay: 0s;
	}
	&:nth-of-type(2) {
		animation-delay: 0.15s;
	}
	&:nth-of-type(3) {
		animation-delay: 0.3s;
	}
`,j=l.div`
	display: flex;
	align-items: flex-end;
	gap: 2px;
	height: ${({$size:e})=>e===`small`?`12px`:e===`medium`?`16px`:`20px`};
`,M={small:{width:`2px`,min:`3px`,max:`9px`},medium:{width:`3px`,min:`4px`,max:`12px`},large:{width:`4px`,min:`5px`,max:`16px`}},N=l.div`
	--spinner-bar-min: ${({$size:e})=>M[e].min};
	--spinner-bar-max: ${({$size:e})=>M[e].max};
	width: ${({$size:e})=>M[e].width};
	height: var(--spinner-bar-min);
	background: ${_};
	animation: ${w} 1.2s ease-in-out infinite;
	${v}

	&:nth-of-type(1) {
		animation-delay: 0s;
	}
	&:nth-of-type(2) {
		animation-delay: 0.1s;
	}
	&:nth-of-type(3) {
		animation-delay: 0.2s;
	}
	&:nth-of-type(4) {
		animation-delay: 0.3s;
	}
`,P=l.div`
	width: ${({$size:e})=>E[e]};
	height: ${({$size:e})=>E[e]};
	background: ${h};

	/* Authentic WIN31 raised border */
	${b}

	animation: ${S} 1s linear infinite;
	${v}

	/* Add a small dot in center for visual reference */
	&::after {
		content: '';
		position: absolute;
		top: 50%;
		left: 50%;
		width: 2px;
		height: 2px;
		background: ${_};
		transform: translate(-50%, -50%);
	}

	position: relative;
`})))()}var I,L;function R(){return(R=e((()=>{I=t(),a(),n(),F(),c(),L=(0,I.forwardRef)(({id:e,className:t,variant:n=`hourglass`,size:a=`medium`,sx:c,...l},u)=>s(T,{ref:u,id:e,className:r(`spinner-root`,t,i),sx:c,role:`status`,"aria-label":`Loading`,...l,children:[n===`hourglass`&&o(D,{$size:a}),n===`dots`&&s(O,{$size:a,children:[o(A,{$size:a}),o(A,{$size:a}),o(A,{$size:a})]}),(n===`bars`||n===`bar`)&&s(j,{$size:a,children:[o(N,{$size:a}),o(N,{$size:a}),o(N,{$size:a}),o(N,{$size:a})]}),n===`rotating`&&o(P,{$size:a})]})),L.displayName=`Spinner`})))()}export{R as n,L as t};