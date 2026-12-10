import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{a as r,r as i,s as a,u as o}from"./icons-BCK1bkHo.js";import{i as s,n as c,r as l}from"./Menu-D3RJeU1e.js";import{n as u,t as d}from"./ListView-CUAl0Xxe.js";import{n as f,t as p}from"./ContextMenu-DfSe79qU.js";var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{m=t(),f(),s(),o(),u(),h=n(),g={title:`App chrome/ListView`,id:`components-listview`,component:d,argTypes:{view:{control:{type:`select`},options:[`icons`,`list`,`details`]},selectionMode:{control:{type:`select`},options:[`single`,`multiple`]}},decorators:[e=>(0,h.jsx)(`div`,{style:{maxWidth:520,padding:8,background:`#c0c0c0`},children:(0,h.jsx)(e,{})})]},_=[{name:`Games`,type:`File Folder`,kb:0,modified:`25/06/98`},{name:`My Documents`,type:`File Folder`,kb:0,modified:`12/03/98`},{name:`autoexec.bat`,type:`Batch File`,kb:1,modified:`24/08/95`},{name:`config.sys`,type:`System File`,kb:1,modified:`24/08/95`},{name:`letter.doc`,type:`Document`,kb:24,modified:`02/11/97`},{name:`notes.txt`,type:`Text Document`,kb:3,modified:`19/01/98`},{name:`readme.txt`,type:`Text Document`,kb:12,modified:`25/06/98`},{name:`todo.txt`,type:`Text Document`,kb:2,modified:`30/04/98`}],v=(e,t)=>e===`File Folder`?(0,h.jsx)(r,{size:t}):e===`Text Document`?(0,h.jsx)(a,{size:t}):(0,h.jsx)(i,{size:t}),y=(e,t)=>e.map(e=>({id:e.name,label:e.name,icon:v(e.type,t),values:{size:e.kb?`${e.kb} KB`:``,type:e.type,modified:e.modified}})),b=[{key:`name`,label:`Name`,width:`minmax(140px, 2fr)`},{key:`size`,label:`Size`,width:70},{key:`type`,label:`Type`},{key:`modified`,label:`Modified`,width:90}],x={args:{"aria-label":`Files`,items:y(_,32),view:`icons`,defaultSelectedIds:[`Games`],sx:{height:220}}},S={args:{"aria-label":`Files`,items:y(_,16),view:`list`,defaultSelectedIds:[`notes.txt`],sx:{height:110}}},C={args:{"aria-label":`Files`,items:y(_,16),view:`details`,columns:b,defaultSelectedIds:[`letter.doc`],sx:{height:180}}},w={args:{"aria-label":`Files`,items:y(_,16),view:`details`,columns:b,selectionMode:`multiple`,defaultSelectedIds:[`autoexec.bat`,`config.sys`,`notes.txt`],sx:{height:180}}},T={render:()=>{let[e,t]=(0,m.useState)(`name`),[n,r]=(0,m.useState)(`ascending`),i={name:`name`,size:`kb`,type:`type`}[e],a=[..._].sort((e,t)=>{let r=i===`kb`?e.kb-t.kb:e[i].localeCompare(t[i]);return n===`ascending`?r:-r});return(0,h.jsx)(d,{"aria-label":`Files`,view:`details`,items:y(a,16),columns:b.map(e=>({...e,sortable:e.key!==`modified`})),sortKey:e,sortDirection:n,onSort:i=>{r(i===e&&n===`ascending`?`descending`:`ascending`),t(i)},sx:{height:180}})}},E={render:()=>{let[e,t]=(0,m.useState)([]),[n,r]=(0,m.useState)(`nothing yet`);return(0,h.jsxs)(`div`,{style:{font:`11px sans-serif`},children:[(0,h.jsx)(d,{"aria-label":`Files`,items:y(_,32),selectionMode:`multiple`,selectedIds:e,onSelectionChange:t,onOpen:e=>r(e.id),sx:{height:200}}),(0,h.jsxs)(`p`,{children:[`Selected: `,e.join(`, `)||`none`]}),(0,h.jsxs)(`p`,{children:[`Opened: `,n]})]})}},D={render:()=>{let[e,t]=(0,m.useState)([]),[n,r]=(0,m.useState)(`nothing yet`),i=e.length;return(0,h.jsxs)(`div`,{style:{font:`11px sans-serif`},children:[(0,h.jsx)(p,{menuLabel:i?`Selection`:`Folder`,menu:i?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(c,{onClick:()=>r(`Open ${e}`),children:`Open`}),(0,h.jsx)(l,{}),(0,h.jsxs)(c,{onClick:()=>r(`Delete ${e.join(`, `)}`),children:[`Delete `,i>1?`${i} items`:``]}),(0,h.jsx)(c,{disabled:i>1,children:`Rename`})]}):(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(c,{onClick:()=>r(`New Folder`),children:`New Folder`}),(0,h.jsx)(c,{onClick:()=>r(`Refresh`),children:`Refresh`})]}),children:(0,h.jsx)(d,{"aria-label":`Files`,items:y(_,16),view:`details`,columns:b,selectionMode:`multiple`,selectedIds:e,onSelectionChange:t,onItemContextMenu:e=>r(`Menu for ${e.id}`),sx:{height:180}})}),(0,h.jsxs)(`p`,{children:[`Last action: `,n]})]})}},O=[`Default`,`List`,`Details`,`MultipleSelection`,`Sortable`,`OpenAndSelect`,`WithContextMenu`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
	args: {
		'aria-label': 'Files',
		items: toItems(files, 32),
		view: 'icons',
		defaultSelectedIds: ['Games'],
		sx: { height: 220 },
	},
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	args: {
		'aria-label': 'Files',
		items: toItems(files, 16),
		view: 'list',
		defaultSelectedIds: ['notes.txt'],
		sx: { height: 110 },
	},
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	args: {
		'aria-label': 'Files',
		items: toItems(files, 16),
		view: 'details',
		columns,
		defaultSelectedIds: ['letter.doc'],
		sx: { height: 180 },
	},
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	args: {
		'aria-label': 'Files',
		items: toItems(files, 16),
		view: 'details',
		columns,
		selectionMode: 'multiple',
		defaultSelectedIds: ['autoexec.bat', 'config.sys', 'notes.txt'],
		sx: { height: 180 },
	},
}`,...w.parameters?.docs?.source},description:{story:`Ctrl click toggles, Shift click selects a range, Ctrl+A selects all.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source},description:{story:"The list does not sort on its own: `onSort` reports the clicked column and\nthe story sorts the rows.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [selectedIds, setSelectedIds] = useState<string[]>([]);
		const [log, setLog] = useState('nothing yet');
		const count = selectedIds.length;
		return (
			<div style={{ font: '11px sans-serif' }}>
				<ContextMenu
					menuLabel={count ? 'Selection' : 'Folder'}
					menu={
						count ? (
							<>
								<MenuItem onClick={() => setLog(\`Open \${selectedIds}\`)}>
									Open
								</MenuItem>
								<MenuSeparator />
								<MenuItem
									onClick={() => setLog(\`Delete \${selectedIds.join(', ')}\`)}
								>
									Delete {count > 1 ? \`\${count} items\` : ''}
								</MenuItem>
								<MenuItem disabled={count > 1}>Rename</MenuItem>
							</>
						) : (
							<>
								<MenuItem onClick={() => setLog('New Folder')}>
									New Folder
								</MenuItem>
								<MenuItem onClick={() => setLog('Refresh')}>Refresh</MenuItem>
							</>
						)
					}
				>
					<ListView
						aria-label="Files"
						items={toItems(files, 16)}
						view="details"
						columns={columns}
						selectionMode="multiple"
						selectedIds={selectedIds}
						onSelectionChange={setSelectedIds}
						onItemContextMenu={(item) => setLog(\`Menu for \${item.id}\`)}
						sx={{ height: 180 }}
					/>
				</ContextMenu>
				<p>Last action: {log}</p>
			</div>
		);
	},
}`,...D.parameters?.docs?.source},description:{story:"Right click, Shift+F10 or the ContextMenu key selects the item and calls\n`onItemContextMenu`. A right click on an item that is already part of a\nmultiple selection keeps the selection. Wrap the list in a `ContextMenu`\nand choose its items from what is selected.",...D.parameters?.docs?.description}}}})))()}k();export{x as Default,C as Details,S as List,w as MultipleSelection,E as OpenAndSelect,T as Sortable,D as WithContextMenu,O as __namedExportsOrder,g as default};