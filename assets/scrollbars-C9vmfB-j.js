import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,r as n}from"./emotion-react.browser.esm-ButOzGB-.js";import{C as r,E as i,T as a,h as o,v as s}from"./colors-TRrPGWVN.js";import{i as c,n as l,r as u}from"./bevels-D-iL6tW6.js";var d,f,p,m,h,g;function _(){return(_=e((()=>{n(),l(),i(),d=e=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' shape-rendering='crispEdges' ${e}</svg>`)}")`,f=d(`width='2' height='2'><rect width='2' height='2' fill='${r}'/><rect width='1' height='1' fill='${s}'/><rect x='1' y='1' width='1' height='1' fill='${s}'/>`),p=e=>d(`width='16' height='16'><path transform='rotate(${e} 8 8)' d='M7 6h1v1h1v1h1v1h1v1H4V9h1V8h1V7h1z' fill='${o}'/>`),m=d(`width='16' height='16'>${[3,7,11].map(e=>`<path d='M16 ${e}L${e} 16' stroke='${s}'/><path d='M16 ${e+1}L${e+1} 16M16 ${e+2}L${e+2} 16' stroke='${a}'/>`).join(``)}`),h=(e,n=r)=>t`
	${e(`::-webkit-scrollbar`)} {
		width: 16px;
		height: 16px;
	}

	${e(`::-webkit-scrollbar-track`)} {
		background-color: ${r};
		background-image: ${f};
	}

	${e(`::-webkit-scrollbar-thumb`)} {
		${c}
		background-color: ${n};
	}

	${e(`::-webkit-scrollbar-button`)} {
		${c}
		display: none;
		width: 16px;
		height: 16px;
		background-color: ${r};
		background-repeat: no-repeat;
		background-position: center;
	}

	${e(`::-webkit-scrollbar-button:start:decrement`)},
	${e(`::-webkit-scrollbar-button:end:increment`)} {
		display: block;
	}

	${e(`::-webkit-scrollbar-button:active`)} {
		${u}
		background-position: calc(50% + 1px) calc(50% + 1px);
	}

	${e(`::-webkit-scrollbar-button:vertical:decrement`)} {
		background-image: ${p(0)};
	}

	${e(`::-webkit-scrollbar-button:vertical:increment`)} {
		background-image: ${p(180)};
	}

	${e(`::-webkit-scrollbar-button:horizontal:decrement`)} {
		background-image: ${p(270)};
	}

	${e(`::-webkit-scrollbar-button:horizontal:increment`)} {
		background-image: ${p(90)};
	}

	${e(`::-webkit-scrollbar-corner`)},
	${e(`::-webkit-resizer`)} {
		background-color: ${r};
	}

	${e(`::-webkit-resizer`)} {
		background-image: ${m};
	}
`,g=h(e=>`&${e}`)})))()}export{g as n,_ as r,h as t};