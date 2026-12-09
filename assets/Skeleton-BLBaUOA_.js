import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{D as n,E as r,O as i,k as a,n as o,t as s}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as c,t as l}from"./emotion-styled.browser.esm-CmT20dOv.js";import{i as u,n as d,r as f}from"./emotion-react.browser.esm-ButOzGB-.js";import{C as p,E as m,x as h}from"./colors-TRrPGWVN.js";import{i as g,r as _}from"./states-lnDFILZy.js";import{n as v,o as y}from"./bevels-D-iL6tW6.js";var b,x,S,C,w;function T(){return(T=e((()=>{f(),l(),v(),m(),_(),b=u`
  0% {
    background-position: 0 0;
  }
  100% {
    background-position: 0 4px;
  }
`,x=u`
  0% {
    background-position: 0 0;
  }
  100% {
    background-position: 12px 0;
  }
`,S=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='2' height='2' shape-rendering='crispEdges'><rect width='2' height='2' fill='${p}'/><rect width='1' height='1' fill='${h}'/><rect x='1' y='1' width='1' height='1' fill='${h}'/></svg>`)}")`,C=e=>typeof e==`number`?`${e}px`:e,w=c.div`
	height: ${e=>C(e.$height)};
	width: 100%;
	max-width: 100%;
	box-sizing: border-box;

	background-color: ${p};
	${y}

	margin-bottom: 8px;
	position: relative;
	overflow: hidden;

	${e=>e.$shape===`circle`&&d`
			width: ${C(e.$height)};
			border-radius: 50%;
			flex-shrink: 0;
		`};

	/* Still white and grey dither */
	${e=>e.$effect===`dither`&&d`
			background-image: ${S};
		`};

	/* White and grey lines that scroll down */
	${e=>e.$effect===`scanlines`&&d`
			background-image: repeating-linear-gradient(
				to bottom,
				${`#ffffff`} 0 2px,
				${`#C0C0C0`} 2px 4px
			);
			animation: ${b} 1s infinite steps(4);
			${g}
		`};

	/* Navy blocks like a progress bar, moving to the right */
	${e=>e.$effect===`processing`&&d`
			&::after {
				content: '';
				position: absolute;
				inset: 1px;
				background: linear-gradient(90deg, ${`#000080`} 0 10px, transparent 0)
					0 0 / 12px 100%;
				animation: ${x} 0.6s infinite steps(6);
				${g}
			}
		`};
`})))()}var E,D;function O(){return(O=e((()=>{E=t(),a(),n(),T(),s(),D=(0,E.forwardRef)(({height:e=`20px`,shape:t=`rectangle`,effect:n=`dither`,sx:a,className:s,...c},l)=>o(w,{ref:l,className:r(`skeleton-root`,s,i),$shape:t,$height:e,$effect:n,sx:a,...c})),D.displayName=`Skeleton`})))()}export{O as n,D as t};