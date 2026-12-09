import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./emotion-styled.browser.esm-CmT20dOv.js";import{n as r,r as i}from"./emotion-react.browser.esm-ButOzGB-.js";import{a,n as o,r as s}from"./fonts-B09Zz13y.js";import{C as c,E as l,T as u,h as d,v as f}from"./colors-TRrPGWVN.js";import{n as p,r as m}from"./states-lnDFILZy.js";import{a as h,i as g,n as _,r as v}from"./bevels-D-iL6tW6.js";import{n as y,r as b}from"./getColorScheme-BhD-yfZJ.js";var x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{i(),n(),_(),l(),a(),m(),b(),x=(e,t,n)=>`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${e}' height='${t}' shape-rendering='crispEdges'%3E${n}%3C/svg%3E")`,S=`M0 0h2v1H0zM6 0h2v1H6zM1 1h2v1H1zM5 1h2v1H5zM2 2h4v1H2zM3 3h2v1H3zM2 4h4v1H2zM1 5h2v1H1zM5 5h2v1H5zM0 6h2v1H0zM6 6h2v1H6z`,C=x(8,7,`%3Cpath d='${S}'/%3E`),w=x(9,8,`%3Cpath transform='translate(1 1)' fill='%23fff' d='${S}'/%3E%3Cpath fill='%23808080' d='${S}'/%3E`),T=x(12,12,`%3Cpath fill='%23fff' d='M11 0h1v1h-1zM10 1h1v1h-1zM9 2h1v1H9zM8 3h1v1H8zM7 4h1v1H7zM11 4h1v1h-1zM6 5h1v1H6zM10 5h1v1h-1zM5 6h1v1H5zM9 6h1v1H9zM4 7h1v1H4zM8 7h1v1H8zM3 8h1v1H3zM7 8h1v1H7zM11 8h1v1h-1zM2 9h1v1H2zM6 9h1v1H6zM10 9h1v1h-1zM1 10h1v1H1zM5 10h1v1H5zM9 10h1v1H9zM0 11h1v1H0zM4 11h1v1H4zM8 11h1v1H8z'/%3E%3Cpath fill='%23808080' d='M11 1h1v1h-1zM10 2h2v1h-2zM9 3h2v1H9zM8 4h2v1H8zM7 5h2v1H7zM11 5h1v1h-1zM6 6h2v1H6zM10 6h2v1h-2zM5 7h2v1H5zM9 7h2v1H9zM4 8h2v1H4zM8 8h2v1H8zM3 9h2v1H3zM7 9h2v1H7zM11 9h1v1h-1zM2 10h2v1H2zM6 10h2v1H6zM10 10h2v1h-2zM1 11h2v1H1zM5 11h2v1H5zM9 11h2v1H9z'/%3E`),E=r`
	display: flex;
	align-items: center;
	gap: 3px;
	box-sizing: border-box;
	height: 18px;
	padding: 0 2px;
	font-family: ${s};
	font-size: ${o.NORMAL};
	font-weight: bold;
	line-height: 18px;
	color: ${f};
	flex-shrink: 0;
`,D=r`
	flex: 1;
	min-width: 0;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
`,O=r`
	flex-shrink: 0;
	box-sizing: border-box;
	width: 16px;
	height: 14px;
	padding: 0;
	margin: 0;
	${h}
	background: ${c} ${C} no-repeat 3px 2px;
	color: ${d};
	/* The glyph is a background image, so any text content is hidden. */
	font-size: 0;
	line-height: 0;
	cursor: pointer;

	&:active:not(:disabled) {
		${v}
		background-position: 4px 3px;
	}

	${p(-3)}

	&:disabled {
		background-image: ${w};
		cursor: not-allowed;
	}
`,k=t.div`
	position: fixed;
	display: flex;
	flex-direction: column;
	box-sizing: border-box;
	font-family: ${s};
	font-size: ${o.NORMAL};
	color: ${d};
	background: ${c};
	${g}
	/* One pixel of face between the edge and the content. */
	padding: 2px;
	user-select: none;
	z-index: ${e=>e.$active?200:100};
	outline: none;
`,A=t.div`
	${E}
	color: ${e=>e.$active?f:c};
	background: ${e=>e.$active?y(e.$color,e.theme):u};
	cursor: ${e=>e.$draggable?`move`:`default`};
`,j=t.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 16px;
	height: 16px;
	flex-shrink: 0;
	overflow: hidden;
	font-size: 14px;
	line-height: 16px;
`,M=t.span`
	${D}
`,N=t.div`
	display: flex;
	gap: 2px;
	flex-shrink: 0;
`,P=t.button`
	${O}
`,F=t.div`
	flex: 1;
	min-height: 0;
	overflow: auto;
	padding: 8px;
	background: ${c};
	color: ${d};
	user-select: text;
`,I=t.div`
	position: absolute;
	right: 2px;
	bottom: 2px;
	width: 12px;
	height: 12px;
	cursor: nwse-resize;
	background: ${T} no-repeat;
`})))()}export{N as a,M as c,L as d,E as f,F as i,A as l,P as n,j as o,D as p,k as r,I as s,T as t,O as u};