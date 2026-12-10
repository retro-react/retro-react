import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as r}from"./iframe-Dh0sGHMO.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{D as a,E as o,O as s,k as c,n as l,t as u}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as d,t as f}from"./emotion-styled.browser.esm-Clpgacgy.js";import{n as p,r as m}from"./emotion-react.browser.esm-Cg--bROe.js";import{n as h,t as g}from"./breakpoints-VcdYKZts.js";import{a as _,n as v,r as y}from"./fonts-B09Zz13y.js";import{n as b,t as x}from"./spacing-hzt4QAYJ.js";import{a as S,r as C}from"./system-DvI7BH9r.js";import{n as w,t as T}from"./Text-CrqeenS6.js";var E,D,O,k,A,j,M;function N(){return(N=t((()=>{m(),f(),h(),_(),b(),S(),E=p`
	background-color: ${C.buttonFace};
	padding: ${x.MD};
`,D=d.div`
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
	background-color: ${C.buttonFace};
	color: ${C.buttonText};
	font-family: ${y};
	font-size: ${v.NORMAL};

	@media only screen and (min-width: ${g}px) {
		grid-template-areas:
			'header header header'
			'sidebar-left main-content sidebar-right'
			'footer footer footer';
		grid-template-columns: auto 1fr auto;
		grid-template-rows: auto 1fr auto;
	}
`,O=d.header`
	grid-area: header;
	${E}
`,k=d.footer`
	grid-area: footer;
	${E}
`,A=d.aside`
	grid-area: sidebar-left;
	${E}
`,j=d.aside`
	grid-area: sidebar-right;
	${E}
`,M=d.main`
	grid-area: main-content;
	${E}
`})))()}var P,F,I,L,R,z,B;function V(){return(V=t((()=>{P=e(r()),c(),a(),N(),u(),F=(0,P.forwardRef)(({children:e,className:t,id:n,...r},i)=>l(D,{ref:i,id:n,className:o(t,`flexible-layout-root`,s),...r,children:e})),I=(0,P.forwardRef)(({children:e,className:t,id:n,...r},i)=>l(O,{ref:i,id:n,className:o(t,`flexible-layout-header`,`flexible-layout-child-cell`,s),...r,children:e})),I.displayName=`LayoutHeader`,L=(0,P.forwardRef)(({children:e,className:t,id:n,...r},i)=>l(k,{ref:i,id:n,className:o(t,`flexible-layout-footer`,`flexible-layout-child-cell`,s),...r,children:e})),L.displayName=`LayoutFooter`,R=(0,P.forwardRef)(({children:e,className:t,id:n,...r},i)=>l(A,{ref:i,id:n,className:o(t,`flexible-layout-sidebar-left`,`flexible-layout-child-cell`,s),...r,children:e})),R.displayName=`LayoutSidebarLeft`,z=(0,P.forwardRef)(({children:e,className:t,id:n,...r},i)=>l(j,{ref:i,id:n,className:o(t,`flexible-layout-sidebar-right`,`flexible-layout-child-cell`,s),...r,children:e})),z.displayName=`LayoutSidebarRight`,B=(0,P.forwardRef)(({children:e,className:t,id:n,...r},i)=>l(M,{ref:i,id:n,className:o(t,`flexible-layout-main-content`,`flexible-layout-child-cell`,s),...r,children:e})),B.displayName=`LayoutMain`,F.displayName=`FlexibleLayout`})))()}var H=n({Default:()=>K,HeaderMainOnly:()=>q,__namedExportsOrder:()=>J,default:()=>W}),U,W,G,K,q,J;function Y(){return(Y=t((()=>{w(),V(),U=i(),W={title:`Layout/FlexibleLayout`,id:`layout-flexiblelayout`,component:F,argTypes:{children:{control:!1}}},G={"& .flexible-layout-child-cell":{border:`1px solid #808080`}},K={args:{sx:G},render:e=>(0,U.jsxs)(F,{...e,children:[(0,U.jsx)(I,{children:(0,U.jsx)(T,{variant:`h4`,children:`Dashboard`})}),(0,U.jsx)(R,{"aria-label":`Sections`,children:(0,U.jsxs)(`ul`,{style:{paddingLeft:16},children:[(0,U.jsx)(`li`,{children:`Home`}),(0,U.jsx)(`li`,{children:`Reports`}),(0,U.jsx)(`li`,{children:`Settings`})]})}),(0,U.jsx)(B,{children:(0,U.jsx)(T,{variant:`paragraph`,children:`Main content goes here. The layout uses CSS Grid and reflows on smaller screens, sidebars stack above and below the main area.`})}),(0,U.jsx)(z,{"aria-label":`Activity`,children:(0,U.jsx)(T,{variant:`paragraph`,children:`Activity feed`})}),(0,U.jsx)(L,{children:(0,U.jsx)(T,{variant:`paragraph`,children:`© 2026 Acme Inc.`})})]})},q={args:{sx:G},render:e=>(0,U.jsxs)(F,{...e,children:[(0,U.jsx)(I,{children:(0,U.jsx)(T,{variant:`h4`,children:`Article title`})}),(0,U.jsx)(B,{children:(0,U.jsx)(T,{variant:`paragraph`,children:`Slots are optional, render only the regions you need.`})})]})},J=[`Default`,`HeaderMainOnly`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
	args: { sx: cellStyles },
	render: (args) => (
		<FlexibleLayout {...args}>
			<LayoutHeader>
				<Text variant="h4">Dashboard</Text>
			</LayoutHeader>
			<LayoutSidebarLeft aria-label="Sections">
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
			<LayoutSidebarRight aria-label="Activity">
				<Text variant="paragraph">Activity feed</Text>
			</LayoutSidebarRight>
			<LayoutFooter>
				<Text variant="paragraph">© 2026 Acme Inc.</Text>
			</LayoutFooter>
		</FlexibleLayout>
	),
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}}})))()}export{Y as n,H as t};