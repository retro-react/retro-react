import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Ch6ambxs.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{D as i,E as a,O as o,k as s,n as c,t as l}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as u,t as d}from"./emotion-styled.browser.esm-CmT20dOv.js";import{n as f,r as p}from"./emotion-react.browser.esm-ButOzGB-.js";import{n as m,t as h}from"./breakpoints-VcdYKZts.js";import{a as g,n as _,r as v}from"./fonts-B09Zz13y.js";import{n as y,t as b}from"./spacing-hzt4QAYJ.js";import{C as x,E as S,t as C}from"./colors-TRrPGWVN.js";import{n as w,t as T}from"./Text-JBIhlq62.js";var E,D,O,k,A,j,M;function N(){return(N=t((()=>{p(),d(),m(),S(),g(),y(),E=f`
	background-color: ${x};
	padding: ${b.MD};
`,D=u.div`
	display: grid;
	height: 100%;
	width: 100%;

	grid-template-areas:
		'header'
		'main-content'
		'sidebar-left'
		'sidebar-right'
		'footer';
	grid-template-columns: 1fr;
	grid-template-rows: auto auto 1fr auto auto;
	background-color: ${x};
	color: ${C};
	font-family: ${v};
	font-size: ${_.NORMAL};

	@media only screen and (min-width: ${h}px) {
		grid-template-areas:
			'header header header'
			'sidebar-left main-content sidebar-right'
			'footer footer footer';
		grid-template-columns: auto 1fr auto;
		grid-template-rows: auto 1fr auto;
	}
`,O=u.header`
	grid-area: header;
	${E}
`,k=u.footer`
	grid-area: footer;
	${E}
`,A=u.aside`
	grid-area: sidebar-left;
	${E}
`,j=u.aside`
	grid-area: sidebar-right;
	${E}
`,M=u.main`
	grid-area: main-content;
	${E}
`})))()}var P,F,I,L,R,z,B;function V(){return(V=t((()=>{P=e(n()),s(),i(),N(),l(),F=(0,P.forwardRef)(({children:e,className:t,id:n,...r},i)=>c(D,{ref:i,id:n,className:a(t,`flexible-layout-root`,o),...r,children:e})),I=(0,P.forwardRef)(({children:e,className:t,id:n,...r},i)=>c(O,{ref:i,id:n,className:a(t,`flexible-layout-header`,`flexible-layout-child-cell`,o),...r,children:e})),I.displayName=`LayoutHeader`,L=(0,P.forwardRef)(({children:e,className:t,id:n,...r},i)=>c(k,{ref:i,id:n,className:a(t,`flexible-layout-footer`,`flexible-layout-child-cell`,o),...r,children:e})),L.displayName=`LayoutFooter`,R=(0,P.forwardRef)(({children:e,className:t,id:n,...r},i)=>c(A,{ref:i,id:n,className:a(t,`flexible-layout-sidebar-left`,`flexible-layout-child-cell`,o),...r,children:e})),R.displayName=`LayoutSidebarLeft`,z=(0,P.forwardRef)(({children:e,className:t,id:n,...r},i)=>c(j,{ref:i,id:n,className:a(t,`flexible-layout-sidebar-right`,`flexible-layout-child-cell`,o),...r,children:e})),z.displayName=`LayoutSidebarRight`,B=(0,P.forwardRef)(({children:e,className:t,id:n,...r},i)=>c(M,{ref:i,id:n,className:a(t,`flexible-layout-main-content`,`flexible-layout-child-cell`,o),...r,children:e})),B.displayName=`LayoutMain`,F.displayName=`FlexibleLayout`})))()}var H,U,W,G,K,q;function J(){return(J=t((()=>{w(),V(),H=r(),U={title:`Layout/FlexibleLayout`,component:F,argTypes:{children:{control:!1}}},W={"& .flexible-layout-child-cell":{border:`1px solid #808080`}},G={args:{sx:W},render:e=>(0,H.jsxs)(F,{...e,children:[(0,H.jsx)(I,{children:(0,H.jsx)(T,{variant:`h4`,children:`Dashboard`})}),(0,H.jsx)(R,{children:(0,H.jsxs)(`ul`,{style:{paddingLeft:16},children:[(0,H.jsx)(`li`,{children:`Home`}),(0,H.jsx)(`li`,{children:`Reports`}),(0,H.jsx)(`li`,{children:`Settings`})]})}),(0,H.jsx)(B,{children:(0,H.jsx)(T,{variant:`paragraph`,children:`Main content goes here. The layout uses CSS Grid and reflows on smaller screens, sidebars stack above and below the main area.`})}),(0,H.jsx)(z,{children:(0,H.jsx)(T,{variant:`paragraph`,children:`Activity feed`})}),(0,H.jsx)(L,{children:(0,H.jsx)(T,{variant:`paragraph`,children:`© 2026 Acme Inc.`})})]})},K={args:{sx:W},render:e=>(0,H.jsxs)(F,{...e,children:[(0,H.jsx)(I,{children:(0,H.jsx)(T,{variant:`h4`,children:`Article title`})}),(0,H.jsx)(B,{children:(0,H.jsx)(T,{variant:`paragraph`,children:`Slots are optional, render only the regions you need.`})})]})},q=[`Default`,`HeaderMainOnly`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
	args: { sx: cellStyles },
	render: (args) => (
		<FlexibleLayout {...args}>
			<LayoutHeader>
				<Text variant="h4">Dashboard</Text>
			</LayoutHeader>
			<LayoutSidebarLeft>
				<ul style={{ paddingLeft: 16 }}>
					<li>Home</li>
					<li>Reports</li>
					<li>Settings</li>
				</ul>
			</LayoutSidebarLeft>
			<LayoutMain>
				<Text variant="paragraph">
					Main content goes here. The layout uses CSS Grid and reflows on
					smaller screens, sidebars stack above and below the main area.
				</Text>
			</LayoutMain>
			<LayoutSidebarRight>
				<Text variant="paragraph">Activity feed</Text>
			</LayoutSidebarRight>
			<LayoutFooter>
				<Text variant="paragraph">© 2026 Acme Inc.</Text>
			</LayoutFooter>
		</FlexibleLayout>
	),
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
	args: { sx: cellStyles },
	render: (args) => (
		<FlexibleLayout {...args}>
			<LayoutHeader>
				<Text variant="h4">Article title</Text>
			</LayoutHeader>
			<LayoutMain>
				<Text variant="paragraph">
					Slots are optional, render only the regions you need.
				</Text>
			</LayoutMain>
		</FlexibleLayout>
	),
}`,...K.parameters?.docs?.source}}}})))()}J();export{G as Default,K as HeaderMainOnly,q as __namedExportsOrder,U as default};