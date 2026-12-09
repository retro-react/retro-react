import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{a as r,r as i,s as a,u as o}from"./icons-BCK1bkHo.js";import{n as s,t as c}from"./ListView-DdlqFZeI.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{l=t(),o(),s(),u=n(),d={title:`Components/ListView`,component:c,argTypes:{view:{control:{type:`select`},options:[`icons`,`list`,`details`]},selectionMode:{control:{type:`select`},options:[`single`,`multiple`]}},decorators:[e=>(0,u.jsx)(`div`,{style:{maxWidth:520,padding:8,background:`#c0c0c0`},children:(0,u.jsx)(e,{})})]},f=[{name:`Games`,type:`File Folder`,kb:0,modified:`25/06/98`},{name:`My Documents`,type:`File Folder`,kb:0,modified:`12/03/98`},{name:`autoexec.bat`,type:`Batch File`,kb:1,modified:`24/08/95`},{name:`config.sys`,type:`System File`,kb:1,modified:`24/08/95`},{name:`letter.doc`,type:`Document`,kb:24,modified:`02/11/97`},{name:`notes.txt`,type:`Text Document`,kb:3,modified:`19/01/98`},{name:`readme.txt`,type:`Text Document`,kb:12,modified:`25/06/98`},{name:`todo.txt`,type:`Text Document`,kb:2,modified:`30/04/98`}],p=(e,t)=>e===`File Folder`?(0,u.jsx)(r,{size:t}):e===`Text Document`?(0,u.jsx)(a,{size:t}):(0,u.jsx)(i,{size:t}),m=(e,t)=>e.map(e=>({id:e.name,label:e.name,icon:p(e.type,t),values:{size:e.kb?`${e.kb} KB`:``,type:e.type,modified:e.modified}})),h=[{key:`name`,label:`Name`,width:`minmax(140px, 2fr)`},{key:`size`,label:`Size`,width:70},{key:`type`,label:`Type`},{key:`modified`,label:`Modified`,width:90}],g={args:{"aria-label":`Files`,items:m(f,32),view:`icons`,defaultSelectedIds:[`Games`],sx:{height:220}}},_={args:{"aria-label":`Files`,items:m(f,16),view:`list`,defaultSelectedIds:[`notes.txt`],sx:{height:110}}},v={args:{"aria-label":`Files`,items:m(f,16),view:`details`,columns:h,defaultSelectedIds:[`letter.doc`],sx:{height:180}}},y={args:{"aria-label":`Files`,items:m(f,16),view:`details`,columns:h,selectionMode:`multiple`,defaultSelectedIds:[`autoexec.bat`,`config.sys`,`notes.txt`],sx:{height:180}}},b={render:()=>{let[e,t]=(0,l.useState)(`name`),[n,r]=(0,l.useState)(`ascending`),i={name:`name`,size:`kb`,type:`type`}[e],a=[...f].sort((e,t)=>{let r=i===`kb`?e.kb-t.kb:e[i].localeCompare(t[i]);return n===`ascending`?r:-r});return(0,u.jsx)(c,{"aria-label":`Files`,view:`details`,items:m(a,16),columns:h.map(e=>({...e,sortable:e.key!==`modified`})),sortKey:e,sortDirection:n,onSort:i=>{r(i===e&&n===`ascending`?`descending`:`ascending`),t(i)},sx:{height:180}})}},x={render:()=>{let[e,t]=(0,l.useState)([]),[n,r]=(0,l.useState)(`nothing yet`);return(0,u.jsxs)(`div`,{style:{font:`11px sans-serif`},children:[(0,u.jsx)(c,{"aria-label":`Files`,items:m(f,32),selectionMode:`multiple`,selectedIds:e,onSelectionChange:t,onOpen:e=>r(e.id),sx:{height:200}}),(0,u.jsxs)(`p`,{children:[`Selected: `,e.join(`, `)||`none`]}),(0,u.jsxs)(`p`,{children:[`Opened: `,n]})]})}},S=[`Default`,`List`,`Details`,`MultipleSelection`,`Sortable`,`OpenAndSelect`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
	args: {
		'aria-label': 'Files',
		items: toItems(files, 32),
		view: 'icons',
		defaultSelectedIds: ['Games'],
		sx: { height: 220 },
	},
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
	args: {
		'aria-label': 'Files',
		items: toItems(files, 16),
		view: 'list',
		defaultSelectedIds: ['notes.txt'],
		sx: { height: 110 },
	},
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	args: {
		'aria-label': 'Files',
		items: toItems(files, 16),
		view: 'details',
		columns,
		defaultSelectedIds: ['letter.doc'],
		sx: { height: 180 },
	},
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	args: {
		'aria-label': 'Files',
		items: toItems(files, 16),
		view: 'details',
		columns,
		selectionMode: 'multiple',
		defaultSelectedIds: ['autoexec.bat', 'config.sys', 'notes.txt'],
		sx: { height: 180 },
	},
}`,...y.parameters?.docs?.source},description:{story:`Ctrl click toggles, Shift click selects a range, Ctrl+A selects all.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [sortKey, setSortKey] = useState('name');
		const [direction, setDirection] =
			useState<ListViewSortDirection>('ascending');

		const field = { name: 'name', size: 'kb', type: 'type' }[sortKey] as
			'name' | 'kb' | 'type';
		const sorted = [...files].sort((a, b) => {
			const order =
				field === 'kb' ? a.kb - b.kb : a[field].localeCompare(b[field]);
			return direction === 'ascending' ? order : -order;
		});

		return (
			<ListView
				aria-label="Files"
				view="details"
				items={toItems(sorted, 16)}
				columns={columns.map((column) => ({
					...column,
					sortable: column.key !== 'modified',
				}))}
				sortKey={sortKey}
				sortDirection={direction}
				onSort={(key) => {
					setDirection(
						key === sortKey && direction === 'ascending'
							? 'descending'
							: 'ascending',
					);
					setSortKey(key);
				}}
				sx={{ height: 180 }}
			/>
		);
	},
}`,...b.parameters?.docs?.source},description:{story:"The list does not sort on its own: `onSort` reports the clicked column and\nthe story sorts the rows.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [selectedIds, setSelectedIds] = useState<string[]>([]);
		const [opened, setOpened] = useState('nothing yet');
		return (
			<div style={{ font: '11px sans-serif' }}>
				<ListView
					aria-label="Files"
					items={toItems(files, 32)}
					selectionMode="multiple"
					selectedIds={selectedIds}
					onSelectionChange={setSelectedIds}
					onOpen={(item) => setOpened(item.id)}
					sx={{ height: 200 }}
				/>
				<p>Selected: {selectedIds.join(', ') || 'none'}</p>
				<p>Opened: {opened}</p>
			</div>
		);
	},
}`,...x.parameters?.docs?.source}}}})))()}C();export{g as Default,v as Details,_ as List,y as MultipleSelection,x as OpenAndSelect,b as Sortable,S as __namedExportsOrder,d as default};