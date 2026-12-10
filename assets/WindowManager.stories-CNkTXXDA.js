import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{D as r,E as i,O as a,k as o,n as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{n as d,t as f}from"./Text-CrqeenS6.js";import{s as p,u as m}from"./icons-BCK1bkHo.js";import{n as h,t as g}from"./Button-Cr4Cl1H7.js";import{n as _,t as ee}from"./Window-D4UEfEED.js";import{a as v,c as y,l as b,n as x,o as S,r as C,s as te}from"./Taskbar-BL1Z8eAR.js";var w,T,E,D,O,k;function A(){return(A=e((()=>{w={windows:[],stack:[],nextId:1},T=(e,{origin:t={x:24,y:24},step:n=24,count:r=8}={})=>{let i=e%Math.max(1,r)*n;return{x:t.x+i,y:t.y+i}},E=e=>{for(let t=e.stack.length-1;t>=0;t--){let n=e.stack[t];if(!e.windows.find(e=>e.id===n)?.minimized)return n}return null},D=(e,t,n)=>({...e,windows:e.windows.map(e=>e.id===t?{...e,...n}:e)}),O=(e,t)=>({...D(e,t,{minimized:!1}),stack:[...e.stack.filter(e=>e!==t),t]}),k=(e,t)=>{if(t.type===`open`){if(t.id!==void 0&&e.stack.includes(t.id))return O(e,t.id);let n=e.nextId;if(t.id===void 0)for(;e.stack.includes(`window-${n}`);)n++;let r=t.id??`window-${n}`,i={id:r,position:t.position??T(e.nextId-1),minimized:!1,maximized:t.maximized??!1};return t.title!==void 0&&(i.title=t.title),t.data!==void 0&&(i.data=t.data),t.size!==void 0&&(i.size=t.size),{windows:[...e.windows,i],stack:[...e.stack,r],nextId:n+1}}if(!e.stack.includes(t.id))return e;switch(t.type){case`close`:return{...e,windows:e.windows.filter(e=>e.id!==t.id),stack:e.stack.filter(e=>e!==t.id)};case`activate`:return O(e,t.id);case`minimize`:return D(e,t.id,{minimized:!0});case`setMaximized`:return D(e,t.id,{maximized:t.maximized});case`move`:return D(e,t.id,{position:t.position});case`resize`:return D(e,t.id,{size:t.size});case`update`:return D(e,t.id,t.patch)}}})))()}var j,M,N,P,F;function I(){return(I=e((()=>{j=t(),A(),M=n(),N=(0,j.createContext)(null),P=({state:e,defaultState:t,onStateChange:n,cascade:r,baseZIndex:i=100,children:a})=>{let o=e!==void 0,[s,c]=(0,j.useState)(t??w),l=o?e:s,u=(0,j.useRef)(l);u.current=l;let d=(0,j.useRef)({onStateChange:n,cascade:r,isControlled:o});d.current={onStateChange:n,cascade:r,isControlled:o};let f=(0,j.useCallback)(e=>{let t=k(u.current,e);t!==u.current&&(u.current=t,d.current.isControlled||c(t),d.current.onStateChange?.(t,e))},[]),p=(0,j.useMemo)(()=>({state:l,activeId:E(l),baseZIndex:i,dispatch:f,open:(e={})=>f({type:`open`,...e,position:e.position??T(u.current.nextId-1,d.current.cascade)}),close:e=>f({type:`close`,id:e}),activate:e=>f({type:`activate`,id:e}),minimize:e=>f({type:`minimize`,id:e}),setMaximized:(e,t)=>f({type:`setMaximized`,id:e,maximized:t}),move:(e,t)=>f({type:`move`,id:e,position:t}),resize:(e,t)=>f({type:`resize`,id:e,size:t}),update:(e,t)=>f({type:`update`,id:e,patch:t})}),[l,i,f]);return(0,M.jsx)(N.Provider,{value:p,children:a})},P.displayName=`WindowManager`,F=()=>{let e=(0,j.useContext)(N);if(!e)throw Error(`[retro-react] useWindowManager must be used inside a WindowManager.`);return e}})))()}var L,R,z;function B(){return(B=e((()=>{L=t(),r(),_(),I(),R=n(),z=(0,L.forwardRef)(({windowId:e,className:t,style:n,title:r,position:a,size:o,resizable:s=!1,minimizable:c=!0,maximizable:l,onClose:u,onActivate:d,onMinimize:f,onMaximizedChange:p,onPositionChange:m,onSizeChange:h,onFocus:g,..._},v)=>{let y=F(),b=y.state.windows.find(t=>t.id===e),x=y.activeId===e,S=(0,L.useRef)(null),C=(0,L.useRef)(null);return(0,L.useEffect)(()=>{let e=S.current;x&&e&&!e.contains(document.activeElement)&&((C.current&&e.contains(C.current)?C.current:null)??e.querySelector(`[data-autofocus]`)??e).focus({preventScroll:!0})},[x]),b?(0,R.jsx)(ee,{ref:e=>{S.current=e,typeof v==`function`?v(e):v&&(v.current=e)},className:i(`managedwindow-root`,t),title:r??b.title,active:x,onActivate:()=>{d?.(),y.activate(e)},position:a??b.position,onPositionChange:t=>{m?.(t),y.move(e,t)},size:o??b.size,onSizeChange:t=>{h?.(t),y.resize(e,t)},resizable:s,minimizable:c,onMinimize:()=>{f?.(),y.minimize(e)},maximizable:l??s,maximized:b.maximized,onMaximizedChange:t=>{p?.(t),y.setMaximized(e,t),y.activate(e)},onClose:u??(()=>y.close(e)),onFocus:t=>{g?.(t),t.target!==t.currentTarget&&(C.current=t.target),!x&&!t.defaultPrevented&&y.activate(e)},"data-window-id":e,..._,style:{zIndex:y.baseZIndex+y.state.stack.indexOf(e),display:b.minimized?`none`:void 0,...n}}):null}),z.displayName=`ManagedWindow`})))()}var V,H,U;function W(){return(W=e((()=>{u(),V=t(),o(),r(),b(),I(),c(),H=l.div`
	display: flex;
	flex: 1;
	align-items: center;
	gap: 3px;
	min-width: 0;
`,U=(0,V.forwardRef)(({className:e,getLabel:t,getIcon:n,sx:r,...o},c)=>{let{state:l,activeId:u,activate:d,minimize:f}=F();return s(H,{ref:c,role:`group`,"aria-label":`Open windows`,sx:r,className:i(`taskbarwindowlist-root`,e,a),...o,children:l.windows.map(e=>{let r=e.id===u;return s(S,{active:r,icon:n?.(e),className:`taskbarwindowlist-button`,"data-window-id":e.id,onClick:()=>r?f(e.id):d(e.id),children:t?t(e):e.title??e.id},e.id)})})}),U.displayName=`TaskbarWindowList`})))()}var G,K,q,J,Y,X,Z,Q,$;function ne(){return(ne=e((()=>{G=t(),h(),b(),m(),d(),A(),B(),W(),I(),K=n(),q={title:`Desktop shell/WindowManager`,id:`components-windowmanager`,component:P,parameters:{layout:`fullscreen`,docs:{story:{inline:!1,height:`480px`}}}},J=()=>[{type:`open`,id:`readme`,title:`Read me`,position:{x:40,y:30},size:{width:320,height:180}},{type:`open`,id:`notes`,title:`Notes`,position:{x:220,y:120},size:{width:340,height:200}}].reduce(k,w),Y=()=>{let{state:e,open:t}=F();return(0,K.jsx)(K.Fragment,{children:e.windows.map(e=>(0,K.jsxs)(z,{windowId:e.id,icon:(0,K.jsx)(p,{size:16}),resizable:!0,bounds:`parent`,children:[(0,K.jsx)(f,{children:`Minimize sends this window to the taskbar. Click its taskbar button to bring it back.`}),(0,K.jsx)(g,{size:`small`,onClick:()=>t({title:`New window`}),children:`Open another window`})]},e.id))})},X=()=>{let{open:e}=F();return(0,K.jsxs)(`div`,{style:{position:`relative`,height:`100vh`,background:`#008080`,overflow:`hidden`},children:[(0,K.jsx)(`div`,{style:{position:`absolute`,inset:`0 0 28px 0`},children:(0,K.jsx)(Y,{})}),(0,K.jsxs)(v,{position:`absolute`,children:[(0,K.jsx)(x,{banner:`retro-react`,children:(0,K.jsx)(C,{icon:(0,K.jsx)(p,{}),onClick:()=>e({title:`New window`}),children:`New window`})}),(0,K.jsx)(U,{getIcon:()=>(0,K.jsx)(p,{size:16})}),(0,K.jsx)(y,{children:(0,K.jsx)(te,{})})]})]})},Z={render:()=>(0,K.jsx)(P,{defaultState:J(),children:(0,K.jsx)(X,{})})},Q={render:()=>{let[e,t]=(0,G.useState)(J);return(0,K.jsxs)(P,{state:e,onStateChange:t,children:[(0,K.jsx)(X,{}),(0,K.jsx)(`pre`,{style:{position:`absolute`,right:8,top:8,margin:0,padding:8,maxHeight:`50vh`,overflow:`auto`,background:`#ffffff`,font:`11px monospace`},children:JSON.stringify({stack:e.stack,windows:e.windows.length},null,1)})]})}},$=[`Default`,`Controlled`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
	render: () => (
		<WindowManager defaultState={firstState()}>
			<Desktop />
		</WindowManager>
	),
}`,...Z.parameters?.docs?.source},description:{story:`A desktop with a taskbar. The active window's taskbar button is pressed
in. Clicking it minimizes the window; clicking another button restores
and activates that window.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [state, setState] = useState(firstState);
		return (
			<WindowManager state={state} onStateChange={setState}>
				<Desktop />
				<pre
					style={{
						position: 'absolute',
						right: 8,
						top: 8,
						margin: 0,
						padding: 8,
						maxHeight: '50vh',
						overflow: 'auto',
						background: '#ffffff',
						font: '11px monospace',
					}}
				>
					{JSON.stringify(
						{ stack: state.stack, windows: state.windows.length },
						null,
						1,
					)}
				</pre>
			</WindowManager>
		);
	},
}`,...Q.parameters?.docs?.source},description:{story:`The state is kept by the story and shown under the desktop as JSON.`,...Q.parameters?.docs?.description}}}})))()}ne();export{Q as Controlled,Z as Default,$ as __namedExportsOrder,q as default};