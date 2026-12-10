import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as r}from"./iframe-Dh0sGHMO.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{n as a,t as o}from"./Text-CrqeenS6.js";import{a as s,n as c,r as l,u}from"./icons-BCK1bkHo.js";import{n as d,t as f}from"./Tree-DP8P0Aqr.js";var p=n({ControlledExpansion:()=>S,Default:()=>v,Variants:()=>y,WithContent:()=>b,WithIdsAndIcons:()=>D,WithSelection:()=>x,__namedExportsOrder:()=>O,default:()=>g}),m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=t((()=>{m=e(r()),a(),u(),d(),h=i(),g={title:`App chrome/Tree`,id:`components-tree`,component:f,parameters:{docs:{description:{component:`Hierarchical tree view styled after the Windows 95 Explorer. Supports expand/collapse, selection and arbitrary node content.`}}},argTypes:{variant:{control:`inline-radio`,options:[`default`,`file-manager`,`explorer`],description:`Visual treatment of the tree container and nodes.`},defaultCollapsed:{control:`boolean`,description:`When true, all nodes start collapsed.`},data:{control:!1}}},_=[{label:`C:\\`,children:[{label:`Windows`,children:[{label:`System`},{label:`System32`},{label:`Temp`}]},{label:`Program Files`,children:[{label:`Microsoft Office`,children:[{label:`WINWORD.EXE`},{label:`EXCEL.EXE`}]},{label:`Adobe`}]},{label:`Documents`,children:[{label:`README.TXT`},{label:`AUTOEXEC.BAT`},{label:`CONFIG.SYS`}]}]}],v={args:{variant:`default`,defaultCollapsed:!1,data:_}},y={render:()=>(0,h.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(3, 1fr)`,gap:16},children:[(0,h.jsxs)(`div`,{children:[(0,h.jsx)(o,{variant:`h6`,children:`Default`}),(0,h.jsx)(f,{variant:`default`,data:_})]}),(0,h.jsxs)(`div`,{children:[(0,h.jsx)(o,{variant:`h6`,children:`File Manager`}),(0,h.jsx)(f,{variant:`file-manager`,data:_})]}),(0,h.jsxs)(`div`,{children:[(0,h.jsx)(o,{variant:`h6`,children:`Explorer`}),(0,h.jsx)(f,{variant:`explorer`,data:_})]})]})},b={args:{variant:`default`,data:[{label:`Documents`,content:(0,h.jsx)(o,{variant:`body2`,children:`Important files and documents.`}),children:[{label:`README.TXT`,content:(0,h.jsx)(o,{variant:`body2`,children:`Project documentation and setup instructions.`})},{label:`Reports`,children:[{label:`Monthly Report.doc`,content:(0,h.jsx)(o,{variant:`body2`,children:`Financial summary for the month.`})}]}]}]}},x={render:()=>{let[e,t]=m.useState(`README.TXT`);return(0,h.jsxs)(`div`,{children:[(0,h.jsxs)(o,{variant:`body2`,children:[`Selected: `,e||`None`]}),(0,h.jsx)(f,{variant:`default`,selectedNode:e,onNodeSelect:t,data:_})]})}},S={render:()=>{let[e,t]=m.useState([]);return(0,h.jsxs)(`div`,{children:[(0,h.jsxs)(o,{variant:`body2`,children:[`Expanded: `,e.join(`, `)||`None`]}),(0,h.jsx)(f,{data:_,expandedNodes:e,onNodeToggle:(e,n)=>t(t=>n?[...t,e]:t.filter(t=>t!==e))})]})}},C=()=>(0,h.jsxs)(`svg`,{width:16,height:16,viewBox:`0 0 16 16`,shapeRendering:`crispEdges`,"aria-hidden":`true`,children:[(0,h.jsx)(`path`,{fill:`#000`,d:`M1 2h6v2H1zM1 3h12v3H1zM1 6h14v8H1z`}),(0,h.jsx)(`path`,{fill:`#ffe680`,d:`M2 3h4v1H2zM2 4h10v2H2z`}),(0,h.jsx)(`path`,{fill:`#e8b800`,d:`M3 7h11v6H3z`}),(0,h.jsx)(`path`,{fill:`#a07800`,d:`M3 12h11v1H3z`})]}),w=(e,t,n)=>({id:e,label:t,icon:(0,h.jsx)(s,{size:16}),expandedIcon:(0,h.jsx)(C,{}),children:n}),T=(e,t)=>({id:e,label:t,icon:(0,h.jsx)(l,{size:16})}),E=[{id:`pc`,label:`My Computer`,icon:(0,h.jsx)(c,{size:16}),children:[w(`work`,`Work`,[w(`work-notes`,`Notes`,[T(`work-plan`,`plan.txt`)])]),w(`home`,`Home`,[w(`home-notes`,`Notes`,[T(`home-list`,`list.txt`)])])]}],D={render:()=>{let[e,t]=m.useState(`home-notes`);return(0,h.jsxs)(`div`,{children:[(0,h.jsxs)(o,{variant:`body2`,children:[`Selected id: `,e]}),(0,h.jsx)(f,{"aria-label":`Folders`,variant:`file-manager`,data:E,selectedNode:e,onNodeSelect:t})]})}},O=[`Default`,`Variants`,`WithContent`,`WithSelection`,`ControlledExpansion`,`WithIdsAndIcons`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'default',
		defaultCollapsed: false,
		data: fileSystemData,
	},
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div
			style={{
				display: 'grid',
				gridTemplateColumns: 'repeat(3, 1fr)',
				gap: 16,
			}}
		>
			<div>
				<Text variant="h6">Default</Text>
				<Tree variant="default" data={fileSystemData} />
			</div>
			<div>
				<Text variant="h6">File Manager</Text>
				<Tree variant="file-manager" data={fileSystemData} />
			</div>
			<div>
				<Text variant="h6">Explorer</Text>
				<Tree variant="explorer" data={fileSystemData} />
			</div>
		</div>
	),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'default',
		data: [
			{
				label: 'Documents',
				content: <Text variant="body2">Important files and documents.</Text>,
				children: [
					{
						label: 'README.TXT',
						content: (
							<Text variant="body2">
								Project documentation and setup instructions.
							</Text>
						),
					},
					{
						label: 'Reports',
						children: [
							{
								label: 'Monthly Report.doc',
								content: (
									<Text variant="body2">Financial summary for the month.</Text>
								),
							},
						],
					},
				],
			},
		],
	},
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [selectedNode, setSelectedNode] =
			React.useState<string>('README.TXT');
		return (
			<div>
				<Text variant="body2">Selected: {selectedNode || 'None'}</Text>
				<Tree
					variant="default"
					selectedNode={selectedNode}
					onNodeSelect={setSelectedNode}
					data={fileSystemData}
				/>
			</div>
		);
	},
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [expanded, setExpanded] = React.useState<string[]>([]);
		return (
			<div>
				<Text variant="body2">Expanded: {expanded.join(', ') || 'None'}</Text>
				<Tree
					data={fileSystemData}
					expandedNodes={expanded}
					onNodeToggle={(label, isExpanded) =>
						setExpanded((current) =>
							isExpanded
								? [...current, label]
								: current.filter((other) => other !== label),
						)
					}
				/>
			</div>
		);
	},
}`,...S.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [selectedNode, setSelectedNode] = React.useState('home-notes');
		return (
			<div>
				<Text variant="body2">Selected id: {selectedNode}</Text>
				<Tree
					aria-label="Folders"
					variant="file-manager"
					data={projectData}
					selectedNode={selectedNode}
					onNodeSelect={setSelectedNode}
				/>
			</div>
		);
	},
}`,...D.parameters?.docs?.source},description:{story:"Nodes with an `id` are selected, expanded and reported by that id, so the\ntwo folders called Notes stay apart. `icon` and `expandedIcon` replace the\nbuilt-in folder and document pictures.",...D.parameters?.docs?.description}}}})))()}export{k as n,p as t};