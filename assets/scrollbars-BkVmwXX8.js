import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,r as n}from"./emotion-react.browser.esm-Cg--bROe.js";import{C as r,S as i,h as a,v as o,w as s}from"./colors-DD98Y1UO.js";import{a as c,d as l,r as u,u as d}from"./system-DvI7BH9r.js";import{i as f,n as p,r as m}from"./bevels-DJGcmqhU.js";var h,g,_,v,y,b;function x(){return(x=e((()=>{n(),l(),p(),s(),c(),h=e=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' shape-rendering='crispEdges' ${e}</svg>`)}")`,g=h(`width='2' height='2'><rect width='2' height='2' fill='${i}'/><rect width='1' height='1' fill='${o}'/><rect x='1' y='1' width='1' height='1' fill='${o}'/>`),_=(e,t)=>d(e,h(`width='16' height='16'><path transform='rotate(${t} 8 8)' d='M7 6h1v1h1v1h1v1h1v1H4V9h1V8h1V7h1z' fill='${a}'/>`)),v=h(`width='16' height='16'>${[3,7,11].map(e=>`<path d='M16 ${e}L${e} 16' stroke='${o}'/><path d='M16 ${e+1}L${e+1} 16M16 ${e+2}L${e+2} 16' stroke='${r}'/>`).join(``)}`),y=(e,n=u.buttonFace)=>t`
	${e(`::-webkit-scrollbar`)} {
		width: 16px;
		height: 16px;
	}

	${e(`::-webkit-scrollbar-track`)} {
		background-color: ${u.buttonFace};
		background-image: ${d(`scrollbar-track`,g)};
	}

	${e(`::-webkit-scrollbar-thumb`)} {
		${f}
		background-color: ${n};
	}

	${e(`::-webkit-scrollbar-button`)} {
		${f}
		display: none;
		width: 16px;
		height: 16px;
		background-color: ${u.buttonFace};
		background-repeat: no-repeat;
		background-position: center;
	}

	${e(`::-webkit-scrollbar-button:start:decrement`)},
	${e(`::-webkit-scrollbar-button:end:increment`)} {
		display: block;
	}

	${e(`::-webkit-scrollbar-button:active`)} {
		${m}
		background-position: calc(50% + 1px) calc(50% + 1px);
	}

	${e(`::-webkit-scrollbar-button:vertical:decrement`)} {
		background-image: ${_(`scroll-up`,0)};
	}

	${e(`::-webkit-scrollbar-button:vertical:increment`)} {
		background-image: ${_(`scroll-down`,180)};
	}

	${e(`::-webkit-scrollbar-button:horizontal:decrement`)} {
		background-image: ${_(`scroll-left`,270)};
	}

	${e(`::-webkit-scrollbar-button:horizontal:increment`)} {
		background-image: ${_(`scroll-right`,90)};
	}

	${e(`::-webkit-scrollbar-corner`)},
	${e(`::-webkit-resizer`)} {
		background-color: ${u.buttonFace};
	}

	${e(`::-webkit-resizer`)} {
		background-image: ${d(`scroll-grip`,v)};
	}
`,b=y(e=>`&${e}`)})))()}export{b as n,x as r,y as t};