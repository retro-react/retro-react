import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{D as n,E as r,O as i,k as a,n as o,t as s}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as c,t as l}from"./emotion-styled.browser.esm-CmT20dOv.js";import{a as u,n as d,r as f}from"./fonts-B09Zz13y.js";import{n as p,t as m}from"./spacing-hzt4QAYJ.js";import{C as h,E as g,h as _}from"./colors-TRrPGWVN.js";import{c as v,n as y}from"./bevels-D-iL6tW6.js";import{n as b,t as x}from"./Portal-CCtzWvl3.js";import{n as S,t as C}from"./Button-bwgY7iBi.js";var w,T,E;function D(){return(D=e((()=>{l(),y(),g(),u(),p(),w=`200px`,T=1100,E=c.div`
	box-sizing: border-box;
	position: absolute;
	z-index: ${T};
	width: ${w};

	background: ${h};
	${v}

	font-family: ${f};
	font-size: ${d.NORMAL};
	color: ${_};

	transform: translate(-50%, 10px);

	${({$top:e})=>e!==void 0&&`top: ${e}px;`}
	${({$left:e})=>e!==void 0&&`left: ${e}px;`}

	padding: ${m.MD};

	line-height: 1.3;
`})))()}var O,k,A,j,M,N,P;function F(){return(F=e((()=>{O=t(),a(),n(),S(),b(),D(),s(),k=10,A=e=>parseInt(O.version,10)>=19?e.props.ref:e.ref,j=(e,t)=>{typeof e==`function`?e(t):e&&(e.current=t)},M=(0,O.forwardRef)(({sx:e,children:t,className:n,id:i,isOpen:a,...s},c)=>o(C,{ref:c,id:i,sx:e,className:r(`popover-button-root`,a?`retro-active`:``,n),...s,children:t})),M.displayName=`PopoverButton`,N=(0,O.forwardRef)(({id:e,className:t,children:n,position:a,sx:s,...c},l)=>o(E,{ref:l,id:e,sx:s,$top:a?.top,$left:a?.left,className:r(`popover-content-root`,t,i),...c,children:n})),N.displayName=`PopoverContent`,P=(0,O.forwardRef)(({children:e,position:t=`bottom`,closeOnClickOutside:n=!0,isOpen:a,defaultOpen:s=!1,onOpenChange:c,className:l,sx:u,...d},f)=>{let p=a!==void 0,[m,h]=(0,O.useState)(s),g=p?a:m,[_,v]=(0,O.useState)(null),[y,b]=(0,O.useState)(null),S=(0,O.useRef)(null),C=(0,O.useRef)(null),w=(0,O.useRef)(void 0),T=(0,O.useRef)(void 0),E=(0,O.useId)(),D=(0,O.useCallback)(e=>{S.current=e,j(w.current,e)},[]),P=(0,O.useCallback)(e=>{C.current=e,b(e),j(T.current,e)},[]),F=(0,O.useCallback)(e=>{p||h(e),c?.(e)},[p,c]),I=(0,O.useCallback)(()=>{let e=S.current?.getBoundingClientRect(),n=C.current?.getBoundingClientRect();if(!e||!n)return;let r=e.top+e.height/2-n.height/2,i=e.left+e.width/2-n.width/2;switch(t){case`top`:v({top:e.top-n.height-k,left:i});break;case`bottom`:v({top:e.bottom+k,left:i});break;case`right`:v({top:r,left:e.right+k});break;case`left`:v({top:r,left:e.left-n.width-k})}},[t]);(0,O.useEffect)(()=>{if(g&&y)return I(),window.addEventListener(`scroll`,I,!0),window.addEventListener(`resize`,I),()=>{window.removeEventListener(`scroll`,I,!0),window.removeEventListener(`resize`,I),v(null)}},[g,y,I]),(0,O.useEffect)(()=>{if(!g)return;let e=e=>{C.current&&!C.current.contains(e.target)&&S.current&&!S.current.contains(e.target)&&F(!1)},t=e=>{e.key===`Escape`&&(C.current?.contains(e.target)||(e.stopPropagation(),C.current?.contains(document.activeElement)&&S.current?.focus(),F(!1)))};return n&&document.addEventListener(`mousedown`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`mousedown`,e),document.removeEventListener(`keydown`,t,!0)}},[g,n,F]);let L=O.Children.toArray(e).find(e=>(0,O.isValidElement)(e)&&e.type===N)?.props.id??E,R=O.Children.map(e,e=>{if(!e)return null;if(e.type===M){let t=e.props;return w.current=A(e),(0,O.cloneElement)(e,{onClick:e=>{t.onClick?.(e),e.defaultPrevented||F(!g)},ref:D,isOpen:g,"aria-haspopup":!0,"aria-expanded":g,"aria-controls":L,"data-state":g?`open`:`closed`})}if(e.type===N){if(!g)return null;let t=e.props;return T.current=A(e),o(x,{children:(0,O.cloneElement)(e,{ref:P,id:L,position:_??void 0,"data-state":`open`,onKeyDown:e=>{t.onKeyDown?.(e),e.key!==`Escape`||e.defaultPrevented||(e.stopPropagation(),S.current?.focus(),F(!1))},style:{position:`fixed`,transform:`none`,visibility:_?void 0:`hidden`,...t.style}})})}return e});return o(`div`,{...d,ref:f,className:r(`popover-root`,l,i),sx:{position:`relative`,...u},children:R})}),P.displayName=`Popover`})))()}export{F as i,M as n,N as r,P as t};