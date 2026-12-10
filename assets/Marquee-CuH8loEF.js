import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{i as d,r as f}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as p,n as m,r as h}from"./fonts-B09Zz13y.js";import{i as g,r as _}from"./states-CK0wJDVQ.js";var v,y,b,x;function S(){return(S=e((()=>{f(),u(),p(),_(),v=d`
	from {
		transform: translateX(0);
	}
	to {
		transform: translateX(-50%);
	}
`,y=l.div`
	display: flex;
	overflow: hidden;

	/* Without the animation the text would be cut off, so it scrolls by hand
	   and the copy that only exists to close the loop is dropped. */
	@media (prefers-reduced-motion: reduce) {
		overflow-x: auto;

		.marquee-content-clone {
			display: none;
		}
	}
`,b=l.div`
	display: flex;
	flex-shrink: 0;
	width: max-content;
	animation: ${v} ${e=>e.$speed} linear infinite;

	${e=>e.$pauseOnHover&&`
		&:hover,
		&:focus-within {
			animation-play-state: paused;
		}
	`}

	${g}
`,x=l.div`
	flex-shrink: 0;
	white-space: nowrap;
	padding-right: ${e=>e.$gap};
	font-family: ${h};
	font-size: ${e=>e.$size===`small`?m.NORMAL:e.$size===`medium`?m.LARGE:m.XLARGE};
	color: ${e=>e.$color};
	font-weight: 400;
`})))()}var C,w;function T(){return(T=e((()=>{C=t(),a(),n(),S(),c(),w=(0,C.forwardRef)(({id:e,className:t,children:n,size:a=`medium`,color:c=`#000000`,pauseOnHover:l=!1,speed:u=`10s`,gap:d=`1rem`,sx:f,...p},m)=>o(y,{className:r(`marquee-root`,t,i),ref:m,id:e,sx:f,...p,children:s(b,{$speed:u,$pauseOnHover:l,children:[o(x,{$gap:d,$size:a,$color:c,className:`marquee-content`,children:n}),o(x,{$gap:d,$size:a,$color:c,className:`marquee-content marquee-content-clone`,"aria-hidden":`true`,children:n})]})})),w.displayName=`Marquee`})))()}export{T as n,w as t};