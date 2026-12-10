import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,t as s}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as c,t as l}from"./emotion-styled.browser.esm-Clpgacgy.js";import{i as u,n as d,r as f}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as p,d as m,i as h,r as g,u as _}from"./system-DvI7BH9r.js";import{i as v,r as y}from"./states-CK0wJDVQ.js";import{n as b,o as x}from"./bevels-DJGcmqhU.js";var S,C,w,T,E;function D(){return(D=e((()=>{f(),l(),b(),y(),p(),m(),S=u`
  0% {
    background-position: 0 0;
  }
  100% {
    background-position: 0 4px;
  }
`,C=u`
  0% {
    background-position: 0 0;
  }
  100% {
    background-position: 12px 0;
  }
`,w=_(`dither`,`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='2' height='2' shape-rendering='crispEdges'><rect width='2' height='2' fill='${h.buttonFace}'/><rect width='1' height='1' fill='${h.buttonHighlight}'/><rect x='1' y='1' width='1' height='1' fill='${h.buttonHighlight}'/></svg>`)}")`),T=e=>typeof e==`number`?`${e}px`:e,E=c.div`
	height: ${e=>T(e.$height)};
	width: 100%;
	max-width: 100%;
	box-sizing: border-box;

	background-color: ${g.buttonFace};
	${x}

	margin-bottom: 8px;
	position: relative;
	overflow: hidden;

	${e=>e.$shape===`circle`&&d`
			width: ${T(e.$height)};
			border-radius: 50%;
			flex-shrink: 0;
		`};

	/* Still white and grey dither */
	${e=>e.$effect===`dither`&&d`
			background-image: ${w};
		`};

	/* White and grey lines that scroll down */
	${e=>e.$effect===`scanlines`&&d`
			background-image: repeating-linear-gradient(
				to bottom,
				${g.buttonHighlight} 0 2px,
				${g.buttonFace} 2px 4px
			);
			animation: ${S} 1s infinite steps(4);
			${v}
		`};

	/* Navy blocks like a progress bar, moving to the right */
	${e=>e.$effect===`processing`&&d`
			&::after {
				content: '';
				position: absolute;
				inset: 1px;
				background: linear-gradient(
						90deg,
						${g.highlight} 0 10px,
						transparent 0
					)
					0 0 / 12px 100%;
				animation: ${C} 0.6s infinite steps(6);
				${v}
			}
		`};
`})))()}var O,k;function A(){return(A=e((()=>{O=t(),a(),n(),D(),s(),k=(0,O.forwardRef)(({height:e=`20px`,shape:t=`rectangle`,effect:n=`dither`,sx:a,className:s,...c},l)=>o(E,{ref:l,className:r(`skeleton-root`,s,i),$shape:t,$height:e,$effect:n,sx:a,...c})),k.displayName=`Skeleton`})))()}export{A as n,k as t};