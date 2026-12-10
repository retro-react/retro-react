import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t,n,t as r}from"./iframe-Dh0sGHMO.js";import{D as i,E as a,O as o,k as s,n as c,r as l,t as u}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as d,t as f}from"./emotion-styled.browser.esm-Clpgacgy.js";import{i as p,n as m,r as h}from"./emotion-react.browser.esm-Cg--bROe.js";import"./theme-ui-jsx-runtime.browser.esm-D4qjGOaI.js";import{i as g,r as _}from"./states-CK0wJDVQ.js";var v,y,b,x,S,C,w;function T(){return(T=e((()=>{h(),f(),_(),v=p`
	0%,
	100% {
		background-position: 0% 50%;
	}
	50% {
		background-position: 100% 50%;
	}
`,y=p`
	0%,
	100% {
		transform: skewX(0deg) scaleY(1);
	}
	25% {
		transform: skewX(-5deg) scaleY(1.1);
	}
	75% {
		transform: skewX(5deg) scaleY(0.9);
	}
`,b=p`
	0%,
	100% {
		transform: scale(1);
		text-shadow: 0 0 10px rgba(255, 255, 255, 0.8),
			0 0 20px rgba(255, 255, 255, 0.6), 0 0 30px rgba(255, 255, 255, 0.4);
	}
	50% {
		transform: scale(1.05);
		text-shadow: 0 0 15px rgba(255, 255, 255, 1),
			0 0 25px rgba(255, 255, 255, 0.8), 0 0 35px rgba(255, 255, 255, 0.6);
	}
`,x=e=>{switch(e){case`primary`:return`#0066cc`;case`secondary`:return`#808080`;case`success`:return`#00aa00`;case`warning`:return`#ffaa00`;case`retro`:return`linear-gradient(45deg, #ff0000, #ff9900, #ffff00, #00ff00, #00ffff, #0000ff, #9900ff)`;case`terminal`:return`#00ff00`;default:return`#0066cc`}},S=e=>{switch(e){case`small`:return`1.5rem`;case`medium`:return`2.5rem`;case`large`:return`4rem`;case`xlarge`:return`6rem`;default:return`2.5rem`}},C=(e,t)=>{let n=x(t),r=`linear-gradient(45deg, #ff0000, #ff9900, #ffff00, #00ff00, #00ffff, #0000ff, #9900ff)`,i=n.startsWith(`linear-gradient`),a=e=>i?`
				background: ${n};
				-webkit-background-clip: text;
				background-clip: text;
				-webkit-text-fill-color: transparent;
			`:`
				color: ${n};
				text-shadow: ${e};
			`,o=i?`#ff0000`:n;switch(e){case`classic`:return a(`1px 1px 0px rgba(0,0,0,0.5)`);case`beveled`:return a(`
					1px 1px 0px #ffffff,
					2px 2px 0px #c0c0c0,
					3px 3px 0px #808080,
					4px 4px 2px rgba(0,0,0,0.6)`);case`shadowed`:return a(`
					3px 3px 0px rgba(0,0,0,0.7),
					6px 6px 4px rgba(0,0,0,0.3)`);case`outlined`:return`
				color: transparent;
				-webkit-text-stroke: 2px ${o};
				text-stroke: 2px ${o};
				text-shadow: 2px 2px 0px rgba(0,0,0,0.5);
			`;case`retro3d`:return`
				background: ${n};
				-webkit-background-clip: text;
				-webkit-text-fill-color: transparent;
				background-clip: text;
				text-shadow: 
					1px 1px 0px #ffffff,
					2px 2px 0px #e0e0e0,
					3px 3px 0px #c0c0c0,
					4px 4px 0px #a0a0a0,
					5px 5px 2px rgba(0,0,0,0.6);
			`;case`pixelated`:return`
				${a(`1px 1px 0px rgba(0,0,0,0.8)`)}
				image-rendering: pixelated;
				image-rendering: -moz-crisp-edges;
				image-rendering: crisp-edges;
				font-family: 'Courier New', monospace;
			`;case`rainbow`:return m`
				background: ${r};
				background-size: 400% 400%;
				-webkit-background-clip: text;
				-webkit-text-fill-color: transparent;
				background-clip: text;
				animation: ${v} 3s ease-in-out infinite;
				text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
				${g}
			`;case`wavy`:return m`
				background: ${r};
				-webkit-background-clip: text;
				-webkit-text-fill-color: transparent;
				background-clip: text;
				transform-origin: center;
				animation: ${y} 2s ease-in-out infinite;
				${g}
			`;case`curved`:return`
				color: #ff3333;
				font-family: 'Arial Black', Arial, sans-serif;
				font-weight: 900;
				transform: 
					perspective(400px) 
					rotateY(25deg) 
					skewX(-8deg) 
					scaleY(1.2);
				transform-style: preserve-3d;
				text-shadow: 
					2px 0px 0px #0066ff,
					4px 0px 0px #0055dd,
					6px 0px 0px #0044bb,
					8px 0px 0px #003399,
					10px 0px 4px rgba(0,0,0,0.4);
				filter: drop-shadow(3px 3px 6px rgba(0,0,0,0.3));
			`;case`arch`:return`
				color: #ff3333;
				font-family: 'Arial Black', Arial, sans-serif;
				font-weight: 900;
				text-shadow: 
					2px 2px 0px #0066ff,
					4px 4px 0px #0044bb,
					6px 6px 4px rgba(0,0,0,0.4);
				
				/* Individual letter transforms for true arch effect */
				span:nth-child(1) { transform: rotate(-30deg) translateY(25px); }
				span:nth-child(2) { transform: rotate(-25deg) translateY(20px); }
				span:nth-child(3) { transform: rotate(-20deg) translateY(15px); }
				span:nth-child(4) { transform: rotate(-15deg) translateY(10px); }
				span:nth-child(5) { transform: rotate(-10deg) translateY(5px); }
				span:nth-child(6) { transform: rotate(-5deg) translateY(2px); }
				span:nth-child(7) { transform: rotate(0deg) translateY(0px); }
				span:nth-child(8) { transform: rotate(5deg) translateY(2px); }
				span:nth-child(9) { transform: rotate(10deg) translateY(5px); }
				span:nth-child(10) { transform: rotate(15deg) translateY(10px); }
				span:nth-child(11) { transform: rotate(20deg) translateY(15px); }
				span:nth-child(12) { transform: rotate(25deg) translateY(20px); }
				span:nth-child(13) { transform: rotate(30deg) translateY(25px); }
				span:nth-child(14) { transform: rotate(35deg) translateY(30px); }
				span:nth-child(15) { transform: rotate(40deg) translateY(36px); }
				span:nth-child(16) { transform: rotate(45deg) translateY(42px); }
				span:nth-child(17) { transform: rotate(50deg) translateY(48px); }
				span:nth-child(18) { transform: rotate(55deg) translateY(54px); }
				span:nth-child(19) { transform: rotate(60deg) translateY(60px); }
				span:nth-child(20) { transform: rotate(65deg) translateY(66px); }
				
				span {
					display: inline-block;
					transform-origin: center bottom;
				}
			`;case`extruded`:return`
				color: #ff4444;
				font-family: 'Arial Black', Arial, sans-serif;
				font-weight: 900;
				text-shadow: 
					1px 1px 0px #ff2222,
					2px 2px 0px #ff0000,
					3px 3px 0px #ee0000,
					4px 4px 0px #0088ff,
					5px 5px 0px #0077ee,
					6px 6px 0px #0066dd,
					7px 7px 0px #0055cc,
					8px 8px 0px #0044bb,
					9px 9px 0px #0033aa,
					10px 10px 0px #002299,
					11px 11px 0px #001188,
					12px 12px 0px #000077,
					13px 13px 6px rgba(0,0,0,0.5),
					14px 14px 10px rgba(0,0,0,0.3);
				letter-spacing: 0.05em;
			`;case`perspective`:return`
				${a(`
					0 1px 0 #ccc,
					0 2px 0 #c9c9c9,
					0 3px 0 #bbb,
					0 4px 0 #b9b9b9,
					0 5px 0 #aaa,
					0 6px 1px rgba(0,0,0,.1),
					0 0 5px rgba(0,0,0,.1),
					0 1px 3px rgba(0,0,0,.3),
					0 3px 5px rgba(0,0,0,.2),
					0 5px 10px rgba(0,0,0,.25)`)}
				transform-origin: center bottom;
				transform: perspective(300px) rotateX(25deg);
			`;case`inflate`:return m`
				color: ${o};
				text-shadow:
					0 0 10px rgba(255, 255, 255, 0.8),
					0 0 20px rgba(255, 255, 255, 0.6),
					0 0 30px rgba(255, 255, 255, 0.4);
				border: 2px solid rgba(255, 255, 255, 0.3);
				padding: 0.2em 0.4em;
				background: linear-gradient(
					135deg,
					rgba(255, 255, 255, 0.1),
					rgba(0, 0, 0, 0.1)
				);
				animation: ${b} 2s ease-in-out infinite;
				${g}
			`;default:return a(`none`)}},w=d.div`
	/* Base retro font styling */
	font-family: 'Impact', 'Arial Black', sans-serif;
	font-weight: 900;
	text-transform: uppercase;
	letter-spacing: 0.1em;
	display: inline-block;

	/* The standalone rotate property composes with the transforms and
	   transform animations that some art styles set. */
	rotate: ${({$rotation:e})=>`${e}deg`};

	/* Size */
	font-size: ${({$size:e})=>S(e)};

	/* Art style effects */
	${({$artStyle:e,$variant:t})=>C(e,t)}

	/* Prevent text selection for better visual effect */
	user-select: none;

	/* Ensure proper rendering */
	-webkit-font-smoothing: antialiased;
	-moz-osx-font-smoothing: grayscale;
`})))()}var E,D,O;function k(){return(k=e((()=>{E=t(),s(),i(),T(),n(),u(),D={position:`absolute`,width:1,height:1,margin:-1,padding:0,overflow:`hidden`,clip:`rect(0, 0, 0, 0)`,whiteSpace:`nowrap`,border:0},O=(0,E.forwardRef)(({id:e,sx:t,className:n,children:i,variant:s=`primary`,artStyle:u=`classic`,size:d=`medium`,rotation:f=0,...p},m)=>{let h=()=>u===`arch`&&typeof i==`string`?l(r.Fragment,{children:[i.split(``).map((e,t)=>c(`span`,{"aria-hidden":`true`,children:e===` `?`\xA0`:e},t)),c(`span`,{style:D,children:i})]}):i;return c(w,{$variant:s,$size:d,$artStyle:u,$rotation:f,ref:m,id:e,sx:t,className:a(`wordart-root`,n,o),...p,children:h()})}),O.displayName=`WordArt`})))()}export{k as n,O as t};