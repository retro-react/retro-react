import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,t as s}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as c,t as l}from"./emotion-styled.browser.esm-Clpgacgy.js";import{i as u,n as d,r as f}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as p,r as m}from"./fonts-B09Zz13y.js";import{a as h,r as g}from"./system-DvI7BH9r.js";import{i as _,r as v}from"./states-CK0wJDVQ.js";import{n as y,o as b}from"./bevels-DJGcmqhU.js";var x,S,C;function w(){return(w=e((()=>{f(),l(),y(),p(),v(),h(),x=u`
	0% {
		background-position: 16px 0;
	}
	100% {
		background-position: 0 0;
	}
`,S=c.div`
	position: relative;
	width: 100%;
	height: 100%;
	box-sizing: border-box;
	font-family: ${m};
`,C=c.div`
	position: relative;
	box-sizing: border-box;
	width: 100%;
	height: 20px;
	background: ${g.buttonFace};
	${b}

	&::after {
		content: '';
		position: absolute;
		top: 1px;
		left: 1px;
		bottom: 1px;
		box-sizing: border-box;
		max-width: calc(100% - 2px);
		width: calc(${e=>Math.min(Math.max(e.$value,0),100)}% - 2px);

		${e=>e.$animated?d`
						background-color: ${g.highlight};
						background-image: linear-gradient(
							-45deg,
							${g.buttonFace} 25%,
							transparent 25%,
							transparent 50%,
							${g.buttonFace} 50%,
							${g.buttonFace} 75%,
							transparent 75%,
							transparent
						);
						background-size: 16px 16px;
						animation: ${x} 1s linear infinite;
						${_}
					`:d`
						/* Navy blocks, 10px wide with 2px between them. Where
						   round() is supported the fill stops on a whole block. */
						width: round(
							up,
							calc(${Math.min(Math.max(e.$value,0),100)}% - 2px),
							12px
						);
						background: linear-gradient(
								90deg,
								${g.highlight} 0 10px,
								transparent 0
							)
							0 0 / 12px 100%;
					`}
	}

	${e=>e.$value<=0&&d`
			&::after {
				display: none;
			}
		`}
`})))()}var T,E;function D(){return(D=e((()=>{T=t(),a(),n(),w(),s(),E=(0,T.forwardRef)(({id:e,className:t,value:n=0,animated:a=!1,sx:s,"aria-label":c,"aria-labelledby":l,"aria-describedby":u,"aria-valuetext":d,...f},p)=>o(S,{ref:p,className:r(`progress-bar-wrapper`,t),...f,children:o(C,{$value:n,$animated:a,id:e,sx:s,className:r(`progress-bar-root`,i),role:`progressbar`,"aria-valuenow":Math.min(Math.max(n,0),100),"aria-valuemin":0,"aria-valuemax":100,"aria-label":c,"aria-labelledby":l,"aria-describedby":u,"aria-valuetext":d})})),E.displayName=`ProgressBar`})))()}export{D as n,E as t};