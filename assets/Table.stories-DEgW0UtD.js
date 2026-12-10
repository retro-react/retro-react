import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n,t as r}from"./Table-Bdq5uYF_.js";var i=t({ClickableRows:()=>f,Default:()=>c,Pagination:()=>u,Scrollable:()=>d,Striped:()=>l,__namedExportsOrder:()=>p,default:()=>a}),a,o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),a={title:`Data and feedback/Table`,id:`data-display-table`,component:r,argTypes:{color:{control:`select`,options:[`primary`,`secondary`,`success`,`error`,`warn`,`greyscale`]},columnAlign:{control:`select`,options:[`left`,`center`,`right`,`justify`]},striped:{description:`Apply alternating row backgrounds.`},bordered:{description:`Draw borders between cells.`},sortable:{description:`Allow clicking a header to sort by that column.`},pagination:{description:`Render a paginated footer instead of all rows.`},maxHeight:{description:`Constrain the body height and make it scrollable.`}}},o=[`Name`,`Role`,`Location`],s=[[`Ada Lovelace`,`Engineer`,`London`],[`Grace Hopper`,`Admiral`,`New York`],[`Alan Turing`,`Cryptographer`,`Cambridge`],[`Linus Torvalds`,`Maintainer`,`Helsinki`]],c={args:{color:`greyscale`,headers:o,data:s,columnWidths:[`30%`,`30%`,`40%`],striped:!1,bordered:!0,sortable:!0}},l={args:{...c.args,striped:!0}},u={args:{headers:o,data:Array.from({length:23},(e,t)=>[`User ${t+1}`,t%2==0?`Engineer`:`Designer`,[`London`,`Tokyo`,`Berlin`,`Austin`][t%4]]),columnWidths:[`30%`,`30%`,`40%`],bordered:!0,sortable:!0,pagination:!0,paginationOptions:{pageSize:8,initialPage:1}}},d={args:{headers:o,data:Array.from({length:30},(e,t)=>[`Row ${t+1}`,`Operator`,`Remote`]),bordered:!0,maxHeight:`240px`,"aria-label":`Operators`}},f={args:{headers:o,data:s,onRowClick:e=>alert(`Opened ${e[0]}`)},parameters:{docs:{description:{story:"With `onRowClick`, rows are focusable and Enter or Space activates the focused row."}}}},p=[`Default`,`Striped`,`Pagination`,`Scrollable`,`ClickableRows`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
	args: {
		color: 'greyscale',
		headers,
		data,
		columnWidths: ['30%', '30%', '40%'],
		striped: false,
		bordered: true,
		sortable: true,
	},
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
	args: {
		...Default.args,
		striped: true,
	},
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
	args: {
		headers,
		data: Array.from({ length: 23 }, (_, i) => [
			\`User \${i + 1}\`,
			i % 2 === 0 ? 'Engineer' : 'Designer',
			['London', 'Tokyo', 'Berlin', 'Austin'][i % 4],
		]),
		columnWidths: ['30%', '30%', '40%'],
		bordered: true,
		sortable: true,
		pagination: true,
		paginationOptions: { pageSize: 8, initialPage: 1 },
	},
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
	args: {
		headers,
		data: Array.from({ length: 30 }, (_, i) => [
			\`Row \${i + 1}\`,
			'Operator',
			'Remote',
		]),
		bordered: true,
		maxHeight: '240px',
		'aria-label': 'Operators',
	},
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
	args: {
		headers,
		data,
		onRowClick: (row) => alert(\`Opened \${row[0]}\`),
	},
	parameters: {
		docs: {
			description: {
				story:
					'With \`onRowClick\`, rows are focusable and Enter or Space activates the focused row.',
			},
		},
	},
}`,...f.parameters?.docs?.source}}}})))()}export{m as n,i as t};