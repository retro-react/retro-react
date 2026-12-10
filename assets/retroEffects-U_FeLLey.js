import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,n,r}from"./emotion-react.browser.esm-Cg--bROe.js";import{h as i,n as a,r as o,w as s}from"./colors-DD98Y1UO.js";import{a as c,r as l}from"./system-DvI7BH9r.js";var u,d,f,p,m,h;function g(){return(g=e((()=>{r(),s(),c(),u=t`
  0% { transform: translateY(-100%); }
  100% { transform: translateY(100vh); }
`,d=t`
  0%, 98% { opacity: 1; }
  99% { opacity: 0.98; filter: brightness(0.95); }
  100% { opacity: 1; filter: brightness(1); }
`,f=t`
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
`,p=t`
  0%, 100% { 
    text-shadow: 
      0 0 5px currentColor,
      0 0 10px currentColor,
      0 0 15px currentColor;
  }
  50% { 
    text-shadow: 
      0 0 2px currentColor,
      0 0 5px currentColor,
      0 0 8px currentColor;
  }
`,t`
  0% { filter: hue-rotate(0deg) saturate(1); }
  20% { filter: hue-rotate(5deg) saturate(1.1); }
  40% { filter: hue-rotate(-2deg) saturate(0.9); }
  60% { filter: hue-rotate(3deg) saturate(1.05); }
  80% { filter: hue-rotate(-1deg) saturate(0.95); }
  100% { filter: hue-rotate(0deg) saturate(1); }
`,m=n`
	position: relative;
	background: ${i};

	&::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: repeating-linear-gradient(
			0deg,
			transparent,
			transparent 2px,
			${o} 2px,
			${o} 4px
		);
		pointer-events: none;
		z-index: 1;
	}

	&::after {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: radial-gradient(
			ellipse at center,
			transparent 60%,
			rgba(0, 0, 0, 0.3) 100%
		);
		pointer-events: none;
		z-index: 2;
	}
`,h=n`
	color: ${a};
	text-shadow:
		0 0 5px ${a},
		0 0 10px ${a},
		0 0 15px ${a};
	animation: ${p} 2s ease-in-out infinite alternate;

	@media (prefers-reduced-motion: reduce) {
		animation: none;
	}
`,n`
		border: 2px solid;
		border-color: ${l.buttonHighlight} ${l.buttonShadow} ${l.buttonShadow}
			${l.buttonHighlight};
		background: ${l.buttonFace};
	`,n`
		border: 2px solid;
		border-color: ${l.buttonShadow} ${l.buttonHighlight}
			${l.buttonHighlight} ${l.buttonShadow};
		background: ${l.buttonFace};
	`,n`
		border: 1px solid ${l.buttonShadow};
		background: ${l.buttonFace};
	`,n`
		border: 3px solid;
		border-color: ${l.buttonHighlight} ${l.buttonDkShadow}
			${l.buttonDkShadow} ${l.buttonHighlight};
		background: ${l.buttonFace};
	`,n`
	image-rendering: -moz-crisp-edges;
	image-rendering: -webkit-crisp-edges;
	image-rendering: pixelated;
	image-rendering: crisp-edges;
`,n`
	filter: contrast(1.2) saturate(1.3) brightness(0.9);
`,n`
	&:active {
		border-color: ${l.buttonShadow} ${l.buttonHighlight}
			${l.buttonHighlight} ${l.buttonShadow};
		transform: translate(1px, 1px);
		box-shadow: none;
	}
`,n`
	animation: ${d} 0.15s infinite linear;

	@media (prefers-reduced-motion: reduce) {
		animation: none;
	}
`,n`
	color: ${a};
	background: ${i};
	text-shadow: 0 0 10px ${a};
	font-family: 'Courier New', monospace;
	letter-spacing: 0.1em;
`})))()}export{f as a,u as i,d as n,h as o,g as r,m as t};