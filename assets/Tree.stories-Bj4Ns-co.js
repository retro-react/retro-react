import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as n}from"./iframe-Ch6ambxs.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,t as a}from"./Text-JBIhlq62.js";import{n as o,t as s}from"./Tree-Co1IInlK.js";var c,l,u,d,f,p,m,h,g,_;function v(){return(v=t((()=>{c=e(n()),i(),o(),l=r(),u={title:`Components/Tree`,component:s,parameters:{docs:{description:{component:`Hierarchical tree view styled after the Windows 95 Explorer. Supports expand/collapse, selection and arbitrary node content.`}}},argTypes:{variant:{control:`inline-radio`,options:[`default`,`file-manager`,`explorer`],description:`Visual treatment of the tree container and nodes.`},defaultCollapsed:{control:`boolean`,description:`When true, all nodes start collapsed.`},data:{control:!1}}},d=[{label:`C:\\`,children:[{label:`Windows`,children:[{label:`System`},{label:`System32`},{label:`Temp`}]},{label:`Program Files`,children:[{label:`Microsoft Office`,children:[{label:`WINWORD.EXE`},{label:`EXCEL.EXE`}]},{label:`Adobe`}]},{label:`Documents`,children:[{label:`README.TXT`},{label:`AUTOEXEC.BAT`},{label:`CONFIG.SYS`}]}]}],f={args:{variant:`default`,defaultCollapsed:!1,data:d}},p={render:()=>(0,l.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(3, 1fr)`,gap:16},children:[(0,l.jsxs)(`div`,{children:[(0,l.jsx)(a,{variant:`h6`,children:`Default`}),(0,l.jsx)(s,{variant:`default`,data:d})]}),(0,l.jsxs)(`div`,{children:[(0,l.jsx)(a,{variant:`h6`,children:`File Manager`}),(0,l.jsx)(s,{variant:`file-manager`,data:d})]}),(0,l.jsxs)(`div`,{children:[(0,l.jsx)(a,{variant:`h6`,children:`Explorer`}),(0,l.jsx)(s,{variant:`explorer`,data:d})]})]})},m={args:{variant:`default`,data:[{label:`Documents`,content:(0,l.jsx)(a,{variant:`body2`,children:`Important files and documents.`}),children:[{label:`README.TXT`,content:(0,l.jsx)(a,{variant:`body2`,children:`Project documentation and setup instructions.`})},{label:`Reports`,children:[{label:`Monthly Report.doc`,content:(0,l.jsx)(a,{variant:`body2`,children:`Financial summary for the month.`})}]}]}]}},h={render:()=>{let[e,t]=c.useState(`README.TXT`);return(0,l.jsxs)(`div`,{children:[(0,l.jsxs)(a,{variant:`body2`,children:[`Selected: `,e||`None`]}),(0,l.jsx)(s,{variant:`default`,selectedNode:e,onNodeSelect:t,data:d})]})}},g={render:()=>{let[e,t]=c.useState([]);return(0,l.jsxs)(`div`,{children:[(0,l.jsxs)(a,{variant:`body2`,children:[`Expanded: `,e.join(`, `)||`None`]}),(0,l.jsx)(s,{data:d,expandedNodes:e,onNodeToggle:(e,n)=>t(t=>n?[...t,e]:t.filter(t=>t!==e))})]})}},_=[`Default`,`Variants`,`WithContent`,`WithSelection`,`ControlledExpansion`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'default',
		defaultCollapsed: false,
		data: fileSystemData,
	},
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as ControlledExpansion,f as Default,p as Variants,m as WithContent,h as WithSelection,_ as __namedExportsOrder,u as default};