import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Ch6ambxs.js";import{D as r,E as i,O as a,k as o,n as s,r as c,t as l}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as u,t as d}from"./emotion-styled.browser.esm-CmT20dOv.js";import{n as f,r as p}from"./emotion-react.browser.esm-ButOzGB-.js";import{a as m,t as h}from"./fonts-B09Zz13y.js";import{E as g,g as _,h as v,n as y}from"./colors-TRrPGWVN.js";import{i as b,r as x}from"./states-lnDFILZy.js";import{i as S,n as C,r as w}from"./retroEffects-tGk7rMfW.js";var T,E,D,O,k;function A(){return(A=t((()=>{p(),d(),g(),m(),x(),w(),T={green:y,amber:`#FFB000`,white:`#FFFFFF`,blue:_},E=u.div`
	position: relative;
	background: #1a1a1a;
	border: 20px solid #2a2a2a;
	border-radius: 10px;
	padding: 20px;
	box-shadow:
		inset 0 0 20px rgba(0, 0, 0, 0.8),
		0 0 40px rgba(0, 0, 0, 0.6);

	/* CRT monitor bezel styling */
	&::before {
		content: '';
		position: absolute;
		top: -20px;
		left: -20px;
		right: -20px;
		bottom: -20px;
		background: linear-gradient(135deg, #3a3a3a, #1a1a1a);
		border-radius: 10px;
		z-index: -1;
	}

	${e=>e.$flicker&&f`
			animation: ${C} 0.15s infinite linear;
			${b}
		`}
`,D=u.div`
	position: relative;
	background: ${v};
	min-height: 200px;
	border: 2px solid #333;
	overflow: hidden;

	${e=>e.$curvature&&`
		border-radius: 8px;

		&::before {
			content: '';
			position: absolute;
			top: 0;
			left: 0;
			right: 0;
			bottom: 0;
			background: radial-gradient(
				ellipse at center,
				transparent 60%,
				rgba(0, 0, 0, 0.4) 100%
			);
			pointer-events: none;
			z-index: 10;
		}
	`}
`,O=u.div`
	position: relative;
	padding: 16px;
	font-family: ${h};
	font-size: 14px;
	line-height: 1.2;
	color: ${e=>T[e.$phosphor||`green`]};
	z-index: 5;
	white-space: pre-wrap;

	/* Phosphor glow effect */
	text-shadow: ${e=>{let t=e.$glowIntensity??.5,n=e=>`${Math.max(0,e*t*2)}px`;return`0 0 ${n(3)} currentColor, 0 0 ${n(6)} currentColor,
		0 0 ${n(9)} currentColor, 0 0 ${n(12)} currentColor`}};

	/* Letter spacing for authentic feel */
	letter-spacing: 0.05em;

	/* Ensure proper contrast and readability */
	text-rendering: optimizeLegibility;
`,k=u.div`
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background: repeating-linear-gradient(
		0deg,
		transparent,
		transparent 2px,
		rgba(0, 0, 0, 0.3) 2px,
		rgba(0, 0, 0, 0.3) 4px
	);
	pointer-events: none;
	z-index: 8;

	/* Slow sweep: a fast one strobes. */
	animation: ${S} 8s infinite linear;
	${b}
`})))()}var j,M;function N(){return(N=t((()=>{j=e(n()),o(),r(),A(),l(),M=(0,j.forwardRef)(({children:e,phosphor:t=`green`,scanlines:n=!0,curvature:r=!0,flicker:o=!1,glowIntensity:l=.5,className:u,sx:d,...f},p)=>s(E,{ref:p,$flicker:o,sx:d,className:i(`crt-root`,u,a),...f,children:c(D,{$curvature:r,children:[s(O,{$phosphor:t,$glowIntensity:l,children:e}),n&&s(k,{className:`crt-scanlines`,"aria-hidden":`true`})]})})),M.displayName=`CRT`})))()}export{N as n,M as t};