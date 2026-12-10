import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,t as s}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as c,t as l}from"./emotion-styled.browser.esm-Clpgacgy.js";import{i as u,n as d,r as f}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as p,r as m}from"./fonts-B09Zz13y.js";import{b as h,i as g,m as _,t as v,w as y,x as b}from"./colors-DD98Y1UO.js";import{a as x,r as S}from"./system-DvI7BH9r.js";import{i as C,n as w,r as T,t as E}from"./states-CK0wJDVQ.js";import{a as D,n as O,r as k}from"./bevels-DJGcmqhU.js";var A,j,M,N,P,F,I;function L(){return(L=e((()=>{f(),l(),O(),y(),p(),T(),x(),A=u`
	0%,
	33% {
		opacity: 0;
	}
	34%,
	66% {
		opacity: 0.5;
	}
	67%,
	100% {
		opacity: 1;
	}
`,j={small:{height:21,minWidth:60,padY:2,padX:8,font:11},medium:{height:23,minWidth:75,padY:3,padX:12,font:11},large:{height:28,minWidth:100,padY:5,padX:16,font:12}},M=e=>{let{padY:t,padX:n}=j[e];return`${t+1}px ${n-1}px ${t-1}px ${n+1}px`},N=(e,t)=>d`
	&:active:not(:disabled) {
		${t&&k}
		padding: ${M(e)};
	}
`,P=(e,t)=>d`
	background: ${e};
	color: ${t};
	${D}
`,F=e=>{switch(e){case`primary`:return P(S.highlight,S.highlightText);case`secondary`:return P(S.buttonFace,S.buttonText);case`success`:return P(_,b);case`warning`:return P(h,v);case`error`:return P(g,b);case`outline`:return d`
				background: ${S.buttonFace};
				color: ${S.buttonText};
				border: 1px solid ${S.windowFrame};
			`;default:return d`
				background: transparent;
				color: ${S.buttonText};
				border: 1px solid transparent;

				/* Like a toolbar button, the edge shows under the pointer. */
				&:hover:not(:disabled),
				&:focus-visible:not(:disabled) {
					${D}
				}
			`}},I=c.button`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	position: relative;
	box-sizing: border-box;
	margin: 0;

	min-width: ${e=>j[e.$size].minWidth}px;
	height: ${e=>j[e.$size].height}px;
	padding: ${e=>`${j[e.$size].padY}px ${j[e.$size].padX}px`};

	font-family: ${m};
	font-size: ${e=>j[e.$size].font}px;
	font-weight: normal;
	text-align: center;
	line-height: 1;
	white-space: nowrap;

	border-radius: 0;
	cursor: pointer;

	box-shadow: none;
	transition: none;
	text-decoration: none;
	user-select: none;

	${w(-4)}

	${e=>F(e.variant)}

	${e=>!e.$disableClickEffect&&N(e.$size,e.variant!==`outline`)}

	&:disabled {
		cursor: not-allowed;
		${E}
		${e=>e.variant!==`flat`&&`background: ${S.buttonFace};`}
		filter: none;
		transform: none;
	}

	/* Flat black borders of neighbours in a ButtonGroup share one line. */
	${e=>e.$isButtonGroup&&e.variant===`outline`&&d`
			& + & {
				margin-left: -1px;
			}
		`}

	&[aria-busy='true'] {
		cursor: progress;
		position: relative;

		&::after {
			content: '...';
			position: absolute;
			right: 4px;
			animation: ${A} 1s infinite;
			${C}
		}
	}
`})))()}var R,z;function B(){return(B=e((()=>{R=t(),a(),n(),L(),s(),z=(0,R.forwardRef)(({className:e,variant:t=`secondary`,size:n=`medium`,isButtonGroup:a=!1,disableClickEffect:s=!1,children:c,sx:l,...u},d)=>o(I,{ref:d,variant:t,$size:n,$isButtonGroup:a,$disableClickEffect:s,className:r(`button-root`,e,i),sx:l,...u,children:c})),z.displayName=`Button`})))()}export{B as n,z as t};