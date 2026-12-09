import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{D as n,E as r,O as i,k as a,n as o,t as s}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as c,t as l}from"./emotion-styled.browser.esm-CmT20dOv.js";import{i as u,n as d,r as f}from"./emotion-react.browser.esm-ButOzGB-.js";import{a as p,r as m}from"./fonts-B09Zz13y.js";import{C as h,E as g,S as _}from"./colors-TRrPGWVN.js";import{i as v,r as y}from"./states-lnDFILZy.js";import{n as b,o as x}from"./bevels-D-iL6tW6.js";var S,C,w;function T(){return(T=e((()=>{f(),l(),b(),g(),p(),y(),S=u`
	0% {
		background-position: 16px 0;
	}
	100% {
		background-position: 0 0;
	}
`,C=c.div`
	position: relative;
	width: 100%;
	height: 100%;
	box-sizing: border-box;
	font-family: ${m};
`,w=c.div`
	position: relative;
	box-sizing: border-box;
	width: 100%;
	height: 20px;
	background: ${h};
	${x}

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
						background-color: ${_};
						background-image: linear-gradient(
							-45deg,
							${h} 25%,
							transparent 25%,
							transparent 50%,
							${h} 50%,
							${h} 75%,
							transparent 75%,
							transparent
						);
						background-size: 16px 16px;
						animation: ${S} 1s linear infinite;
						${v}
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
								${_} 0 10px,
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
`})))()}var E,D;function O(){return(O=e((()=>{E=t(),a(),n(),T(),s(),D=(0,E.forwardRef)(({id:e,className:t,value:n=0,animated:a=!1,sx:s,"aria-label":c,"aria-labelledby":l,"aria-describedby":u,"aria-valuetext":d,...f},p)=>o(C,{ref:p,className:r(`progress-bar-wrapper`,t),...f,children:o(w,{$value:n,$animated:a,id:e,sx:s,className:r(`progress-bar-root`,i),role:`progressbar`,"aria-valuenow":Math.min(Math.max(n,0),100),"aria-valuemin":0,"aria-valuemax":100,"aria-label":c,"aria-labelledby":l,"aria-describedby":u,"aria-valuetext":d})})),D.displayName=`ProgressBar`})))()}export{O as n,D as t};