import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{i as d,r as f}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as p,r as m}from"./fonts-B09Zz13y.js";import{a as h,r as g}from"./system-DvI7BH9r.js";import{i as _,r as v}from"./states-CK0wJDVQ.js";import{i as y,n as b}from"./bevels-DJGcmqhU.js";var x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{f(),u(),b(),p(),v(),h(),x=d`
	0% {
		transform: rotate(0deg);
	}
	100% {
		transform: rotate(360deg);
	}
`,S=d`
	0%, 80%, 100% {
		transform: scale(1);
		opacity: 0.3;
	}
	40% {
		transform: scale(1.5);
		opacity: 1;
	}
`,C=d`
	0%, 100% {
		height: var(--spinner-bar-min);
	}
	50% {
		height: var(--spinner-bar-max);
	}
`,w=l.div`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	font-family: ${m};
`,T={small:`16px`,medium:`24px`,large:`32px`},E=l.div`
	width: ${({$size:e})=>T[e]};
	height: ${({$size:e})=>T[e]};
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
		font-size: ${({$size:e})=>T[e]};
		color: ${g.buttonText};
		line-height: 1;
		animation: ${x} 1.5s linear infinite;
		${_}
	}
`,D=l.div`
	display: flex;
	align-items: center;
	gap: ${({$size:e})=>e===`small`?`2px`:e===`medium`?`4px`:`6px`};
`,O={small:`3px`,medium:`4px`,large:`6px`},k=l.div`
	width: ${({$size:e})=>O[e]};
	height: ${({$size:e})=>O[e]};
	background: ${g.buttonText};
	border-radius: 0; /* Square dots for authentic feel */
	animation: ${S} 1s ease-in-out infinite;
	${_}

	&:nth-of-type(1) {
		animation-delay: 0s;
	}
	&:nth-of-type(2) {
		animation-delay: 0.15s;
	}
	&:nth-of-type(3) {
		animation-delay: 0.3s;
	}
`,A=l.div`
	display: flex;
	align-items: flex-end;
	gap: 2px;
	height: ${({$size:e})=>e===`small`?`12px`:e===`medium`?`16px`:`20px`};
`,j={small:{width:`2px`,min:`3px`,max:`9px`},medium:{width:`3px`,min:`4px`,max:`12px`},large:{width:`4px`,min:`5px`,max:`16px`}},M=l.div`
	--spinner-bar-min: ${({$size:e})=>j[e].min};
	--spinner-bar-max: ${({$size:e})=>j[e].max};
	width: ${({$size:e})=>j[e].width};
	height: var(--spinner-bar-min);
	background: ${g.buttonText};
	animation: ${C} 1.2s ease-in-out infinite;
	${_}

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
`,N=l.div`
	width: ${({$size:e})=>T[e]};
	height: ${({$size:e})=>T[e]};
	background: ${g.buttonFace};

	/* Authentic WIN31 raised border */
	${y}

	animation: ${x} 1s linear infinite;
	${_}

	/* Add a small dot in center for visual reference */
	&::after {
		content: '';
		position: absolute;
		top: 50%;
		left: 50%;
		width: 2px;
		height: 2px;
		background: ${g.buttonText};
		transform: translate(-50%, -50%);
	}

	position: relative;
`})))()}var F,I;function L(){return(L=e((()=>{F=t(),a(),n(),P(),c(),I=(0,F.forwardRef)(({id:e,className:t,variant:n=`hourglass`,size:a=`medium`,sx:c,...l},u)=>s(w,{ref:u,id:e,className:r(`spinner-root`,t,i),sx:c,role:`status`,"aria-label":`Loading`,...l,children:[n===`hourglass`&&o(E,{$size:a}),n===`dots`&&s(D,{$size:a,children:[o(k,{$size:a}),o(k,{$size:a}),o(k,{$size:a})]}),(n===`bars`||n===`bar`)&&s(A,{$size:a,children:[o(M,{$size:a}),o(M,{$size:a}),o(M,{$size:a}),o(M,{$size:a})]}),n===`rotating`&&o(N,{$size:a})]})),I.displayName=`Spinner`})))()}export{L as n,I as t};