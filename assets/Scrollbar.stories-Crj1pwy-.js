import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t,n,t as r}from"./iframe-Dh0sGHMO.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{D as a,E as o,O as s,k as c,n as l,r as u,t as d}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as f,r as p,t as m}from"./emotion-react.browser.esm-Cg--bROe.js";import"./theme-ui-jsx-runtime.browser.esm-D4qjGOaI.js";import{_ as h,h as g,w as _,y as v}from"./colors-DD98Y1UO.js";import{a as y,r as b}from"./system-DvI7BH9r.js";import{r as x,t as S}from"./scrollbars-BkVmwXX8.js";var C,w,T,E,D,O;function k(){return(k=e((()=>{p(),_(),x(),y(),C=i(),w=(e,t)=>{let n=`.scrollbar-root.scrollbar--${e}`;return`${n}${t}, ${n} ${t}`},T={terminal:{track:g,thumb:h,thumbActive:`#009900`},amber:{track:`#2b1810`,thumb:v,thumbActive:`#cc9900`}},E=e=>f`
	${w(e,`::-webkit-scrollbar`)} {
		width: 16px;
		height: 16px;
		background-color: ${T[e].track};
		border: 1px solid #333;
	}

	${w(e,`::-webkit-scrollbar-track`)},
	${w(e,`::-webkit-scrollbar-corner`)} {
		background-color: ${T[e].track};
	}

	${w(e,`::-webkit-scrollbar-thumb`)} {
		background-color: ${T[e].thumb};
		border: 1px solid #444;
		min-height: 20px;
	}

	${w(e,`::-webkit-scrollbar-thumb:active`)} {
		background-color: ${T[e].thumbActive};
		border: 1px solid #222;
	}

	${w(e,`::-webkit-scrollbar-button`)} {
		background-color: ${T[e].track};
		border: 1px solid #444;
		height: 16px;
		width: 16px;
	}

	${w(e,`::-webkit-scrollbar-button:active`)} {
		border: 1px solid #222;
	}
`,D=e=>e===`terminal`||e===`amber`?E(e):S(t=>w(e,t),e===`windows`?b.buttonShadow:b.buttonFace),O=({variant:e})=>(0,C.jsx)(m,{styles:D(e)})})))()}var A,j;function M(){return(M=e((()=>{A=t(),c(),a(),k(),n(),d(),j=(0,A.forwardRef)(({id:e,className:t,children:n,variant:i=`default`,sx:a,...c},d)=>u(r.Fragment,{children:[l(O,{variant:i}),l(`div`,{ref:d,id:e,sx:a,className:o(`scrollbar-root`,`scrollbar--${i}`,i,t,s),...c,children:n})]})),j.displayName=`Scrollbar`})))()}var N,P,F,I,L,R,z;function B(){return(B=e((()=>{M(),N=i(),P={title:`App chrome/Scrollbar`,id:`components-scrollbar`,component:j,parameters:{docs:{description:{component:"Applies a retro custom scrollbar style to its content. Works in WebKit-based browsers via `::-webkit-scrollbar`."}}},argTypes:{variant:{control:{type:`select`},options:[`default`,`windows`,`terminal`,`amber`],description:"Scrollbar style: `default` (Win95/98), `windows` (darker thumb), `terminal`, `amber`."}}},F=`It was a time when grunge ruled the airwaves, and everybody was dialing up to the world wide web. Jordan soared on the basketball court, while Ross and Rachel kept us glued to our TV sets.

Life was simpler back then. We rocked out to Nirvana and Pearl Jam on our Walkmans, and we hopped on our skateboards to cruise the streets. Our cell phones were as big as bricks, but we didn't care; we were too busy playing Snake or trading Pokémon cards.

The 90s brought us the Spice Girls and boy bands, and we all wanted to be like our favorite TV characters from Saved by the Bell or Beverly Hills, 90210. We marveled at the special effects in Jurassic Park.

Those were the days of AOL Instant Messenger, of Saturday morning cartoons, and of rollerblading in the park.`,I=({variant:e})=>(0,N.jsx)(j,{variant:e,children:(0,N.jsx)(`div`,{tabIndex:0,role:`region`,"aria-label":`Sample text, ${e} scrollbar`,style:{width:260,height:220,overflowY:`scroll`,background:`white`,padding:4,border:`1px solid`,borderColor:`#808080 #fff #fff #808080`,boxShadow:`inset 1px 1px 0 #000, inset -1px -1px 0 #dfdfdf`,fontFamily:`'MS Sans Serif', Tahoma, sans-serif`,fontSize:11,lineHeight:1.4,whiteSpace:`pre-line`},children:F})}),L={args:{variant:`default`},render:e=>(0,N.jsx)(I,{variant:e.variant??`default`})},R={render:()=>(0,N.jsx)(`div`,{style:{display:`flex`,gap:`1.5rem`,flexWrap:`wrap`},children:[`default`,`windows`,`terminal`,`amber`].map(e=>(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`div`,{style:{fontFamily:`'MS Sans Serif', Tahoma, sans-serif`,fontSize:11,marginBottom:6},children:e}),(0,N.jsx)(I,{variant:e})]},e))})},z=[`Default`,`Variants`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	args: { variant: 'default' },
	render: (args) => <ScrollBox variant={args.variant ?? 'default'} />,
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
			{(['default', 'windows', 'terminal', 'amber'] as const).map((v) => (
				<div key={v}>
					<div
						style={{
							fontFamily: "'MS Sans Serif', Tahoma, sans-serif",
							fontSize: 11,
							marginBottom: 6,
						}}
					>
						{v}
					</div>
					<ScrollBox variant={v} />
				</div>
			))}
		</div>
	),
}`,...R.parameters?.docs?.source}}}})))()}B();export{L as Default,R as Variants,z as __namedExportsOrder,P as default};