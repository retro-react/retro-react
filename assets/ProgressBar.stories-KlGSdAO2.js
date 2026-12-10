import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./Text-CrqeenS6.js";import{n as a,t as o}from"./Button-Cr4Cl1H7.js";import{n as s,t as c}from"./ProgressBar-CvNZOxfj.js";var l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{l=t(),a(),r(),s(),u=n(),d={title:`Data and feedback/ProgressBar`,id:`components-progressbar`,component:c,parameters:{docs:{description:{component:'Windows 95 style progress bar with an inset border and diagonal stripe fill. Set `animated` for the "barber pole" effect.'}}},argTypes:{value:{control:{type:`range`,min:0,max:100,step:1},description:`Progress value (0-100).`},animated:{control:{type:`boolean`},description:`Enable the barber-pole stripe animation.`}}},f={fontFamily:`MS Sans Serif, sans-serif`,fontSize:`11px`},p={args:{value:65,animated:!1},render:e=>(0,u.jsxs)(`div`,{style:{width:320},children:[(0,u.jsx)(i,{sx:{...f,mb:2,fontWeight:`bold`},children:`File Download Progress`}),(0,u.jsx)(c,{"aria-label":`File download`,...e}),(0,u.jsxs)(i,{sx:{...f,mt:2},children:[e.value,`% complete`]})]})},m={args:{value:45,animated:!0},render:e=>(0,u.jsxs)(`div`,{style:{width:320},children:[(0,u.jsx)(i,{sx:{...f,mb:2,fontWeight:`bold`},children:`Installing Program Manager...`}),(0,u.jsx)(c,{"aria-label":`Installing`,...e})]})},h={render:()=>(0,u.jsx)(`div`,{style:{width:320,display:`flex`,flexDirection:`column`,gap:16},children:[0,25,50,75,100].map(e=>(0,u.jsxs)(`div`,{children:[(0,u.jsxs)(i,{sx:{...f,mb:1},children:[e,`%`]}),(0,u.jsx)(c,{"aria-label":`Example at ${e}%`,value:e})]},e))})},g={render:()=>{let[e,t]=(0,l.useState)(0),[n,r]=(0,l.useState)(!1);return(0,l.useEffect)(()=>{if(!n||e>=100)return;let i=setInterval(()=>{t(e=>e+1>=100?(r(!1),100):e+1)},50);return()=>clearInterval(i)},[n,e]),(0,u.jsxs)(`div`,{style:{width:360},children:[(0,u.jsxs)(i,{sx:{...f,mb:2,fontWeight:`bold`},children:[`Copying files... `,e,`%`]}),(0,u.jsx)(c,{"aria-label":`Copying files`,value:e,animated:n}),(0,u.jsxs)(`div`,{style:{display:`flex`,gap:8,marginTop:12},children:[(0,u.jsx)(o,{onClick:()=>{e>=100&&t(0),r(!0)},disabled:n,children:e>=100?`Restart`:`Start`}),(0,u.jsx)(o,{onClick:()=>r(!1),disabled:!n,children:`Pause`}),(0,u.jsx)(o,{onClick:()=>{t(0),r(!1)},children:`Reset`})]})]})}},_=[`Default`,`Animated`,`Steps`,`Interactive`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
	args: { value: 65, animated: false },
	render: (args) => (
		<div style={{ width: 320 }}>
			<Text sx={{ ...label, mb: 2, fontWeight: 'bold' }}>
				File Download Progress
			</Text>
			<ProgressBar aria-label="File download" {...args} />
			<Text sx={{ ...label, mt: 2 }}>{args.value}% complete</Text>
		</div>
	),
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
	args: { value: 45, animated: true },
	render: (args) => (
		<div style={{ width: 320 }}>
			<Text sx={{ ...label, mb: 2, fontWeight: 'bold' }}>
				Installing Program Manager...
			</Text>
			<ProgressBar aria-label="Installing" {...args} />
		</div>
	),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div
			style={{ width: 320, display: 'flex', flexDirection: 'column', gap: 16 }}
		>
			{[0, 25, 50, 75, 100].map((v) => (
				<div key={v}>
					<Text sx={{ ...label, mb: 1 }}>{v}%</Text>
					<ProgressBar aria-label={\`Example at \${v}%\`} value={v} />
				</div>
			))}
		</div>
	),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [progress, setProgress] = useState(0);
		const [isRunning, setIsRunning] = useState(false);

		useEffect(() => {
			if (!isRunning || progress >= 100) return;
			const interval = setInterval(() => {
				setProgress((p) => {
					if (p + 1 >= 100) {
						setIsRunning(false);
						return 100;
					}
					return p + 1;
				});
			}, 50);
			return () => clearInterval(interval);
		}, [isRunning, progress]);

		return (
			<div style={{ width: 360 }}>
				<Text sx={{ ...label, mb: 2, fontWeight: 'bold' }}>
					Copying files... {progress}%
				</Text>
				<ProgressBar
					aria-label="Copying files"
					value={progress}
					animated={isRunning}
				/>
				<div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
					<Button
						onClick={() => {
							if (progress >= 100) setProgress(0);
							setIsRunning(true);
						}}
						disabled={isRunning}
					>
						{progress >= 100 ? 'Restart' : 'Start'}
					</Button>
					<Button onClick={() => setIsRunning(false)} disabled={!isRunning}>
						Pause
					</Button>
					<Button
						onClick={() => {
							setProgress(0);
							setIsRunning(false);
						}}
					>
						Reset
					</Button>
				</div>
			</div>
		);
	},
}`,...g.parameters?.docs?.source}}}})))()}v();export{m as Animated,p as Default,g as Interactive,h as Steps,_ as __namedExportsOrder,d as default};