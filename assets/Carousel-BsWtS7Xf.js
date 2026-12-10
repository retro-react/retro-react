import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t,n,t as r}from"./iframe-Dh0sGHMO.js";import{D as i,E as a,O as o,k as s,n as c,r as l,t as u}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as d,t as f}from"./emotion-styled.browser.esm-Clpgacgy.js";import{a as p,r as m}from"./fonts-B09Zz13y.js";import"./theme-ui-jsx-runtime.browser.esm-D4qjGOaI.js";import{a as h,d as g,r as _,u as v}from"./system-DvI7BH9r.js";import{i as y,n as b,r as x}from"./states-CK0wJDVQ.js";import{a as S,i as C,n as w,r as T,s as E}from"./bevels-DJGcmqhU.js";import{n as D,t as O}from"./usePrefersReducedMotion-DraDhQLD.js";var k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{f(),w(),p(),x(),h(),g(),k=d.div`
	position: relative;
	overflow: hidden;

	background: ${_.buttonFace};
	${E};
	/* Keeps the slides off the inner line of the edge */
	box-sizing: border-box;
	padding: 1px;

	width: 100%;
	height: 100%;
	min-height: 200px;
	font-family: ${m};
`,A=d.div`
	position: absolute;
	bottom: 8px;
	left: 50%;
	transform: translateX(-50%);
	display: flex;
	gap: 4px;
	padding: 4px 8px;

	background: ${_.buttonFace};
	${C};
`,j=d.button`
	box-sizing: border-box;
	width: 9px;
	height: 9px;
	margin: 0;
	padding: 0;

	background: ${e=>e.$isActive?_.highlight:_.buttonFace};
	${e=>e.$isActive?T:S};

	${b(1)}
`,M=d.div`
	display: flex;
	width: 100%;
	height: 100%;
	transition: transform 0.3s ease-in-out;
	${y}
`,N=d.div`
	/* Off-screen slides are hidden once the slide transition ends so their
	   content leaves the tab order. */
	visibility: ${e=>e.$active?`visible`:`hidden`};
	transition: visibility 0s linear ${e=>e.$active?`0s`:`0.3s`};
	${y}
	width: 100%;
	height: 100%;
	flex-shrink: 0;
	display: flex;
	align-items: center;
	justify-content: center;

	& > * {
		width: 100%;
		height: 100%;
	}

	& img {
		max-width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}
`,P=e=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='4' height='7' shape-rendering='crispEdges'><path d='${e}'/></svg>`)}")`,F={left:v(`arrow-left`,P(`M3 0h1v7H3zM2 1h1v5H2zM1 2h1v3H1zM0 3h1v1H0z`)),right:v(`arrow-right`,P(`M0 0h1v7H0zM1 1h1v5H1zM2 2h1v3H2zM3 3h1v1H3z`))},I=d.button`
	position: absolute;
	top: 50%;
	${e=>e.$position}: 8px;
	transform: translateY(-50%);

	box-sizing: border-box;
	width: 23px;
	height: 23px;
	margin: 0;
	padding: 0;

	background: ${_.buttonFace} ${e=>F[e.$position]} no-repeat
		center;
	${S};

	color: ${_.buttonText};

	/* Only the arrow moves when the button is held down */
	&:active {
		${T};
		background-position: calc(50% + 1px) calc(50% + 1px);
	}

	${b(-4)}
`})))()}var R,z;function B(){return(B=e((()=>{R=t(),s(),i(),O(),L(),n(),u(),z=(0,R.forwardRef)(({id:e,className:t,children:n,interval:i=3e3,hideArrows:s=!1,activeIndex:u,onChange:d,onMouseEnter:f,onMouseLeave:p,onFocus:m,onBlur:h,sx:g,..._},v)=>{let y=R.Children.toArray(n),b=y.length,x=D(),S=u!==void 0,[C,w]=(0,R.useState)(0),T=Math.max(0,Math.min(u??C,b-1)),[E,O]=(0,R.useState)(!1),[P,F]=(0,R.useState)(!1),L=E||P,z=(0,R.useCallback)(e=>{let t=typeof e==`function`?e(T):e;S||w(t),d&&d(t)},[S,T,d]),B=(0,R.useRef)(z);B.current=z,(0,R.useEffect)(()=>{if(b<=1||L||x)return;let e=setTimeout(()=>{B.current(e=>e>=b-1?0:e+1)},i);return()=>clearTimeout(e)},[T,b,i,L,x]);let V=(0,R.useCallback)(()=>{z(e=>e===0?b-1:e-1)},[z,b]),H=(0,R.useCallback)(()=>{z(e=>e>=b-1?0:e+1)},[z,b]);return b===0?null:l(k,{ref:v,id:e,sx:g,className:a(`carousel-root`,t,o),role:`region`,"aria-roledescription":`carousel`,..._,onMouseEnter:e=>{f?.(e),e.defaultPrevented||O(!0)},onMouseLeave:e=>{p?.(e),e.defaultPrevented||O(!1)},onFocus:e=>{m?.(e),e.defaultPrevented||F(!0)},onBlur:e=>{h?.(e),!e.defaultPrevented&&!e.currentTarget.contains(e.relatedTarget)&&F(!1)},children:[c(M,{style:{transform:`translateX(-${T*100}%)`},children:y.map((e,t)=>c(N,{className:`carousel-item`,role:`group`,"aria-roledescription":`slide`,"aria-label":`${t+1} of ${b}`,"aria-hidden":t!==T,$active:t===T,children:e},t))}),c(A,{children:y.map((e,t)=>c(j,{type:`button`,$isActive:t===T,"aria-current":t===T?`true`:void 0,onClick:()=>z(t),"aria-label":`Go to slide ${t+1}`},t))}),!s&&b>1&&l(r.Fragment,{children:[c(I,{type:`button`,$position:`left`,className:`carousel-button carousel-button-prev`,onClick:V,"aria-label":`Previous slide`}),c(I,{type:`button`,$position:`right`,className:`carousel-button carousel-button-next`,onClick:H,"aria-label":`Next slide`})]})]})}),z.displayName=`Carousel`})))()}export{B as n,z as t};