import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,t as s}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as c,t as l}from"./emotion-styled.browser.esm-Clpgacgy.js";import{a as u,n as d,r as f}from"./fonts-B09Zz13y.js";import{n as p,t as m}from"./spacing-hzt4QAYJ.js";import{a as h,r as g}from"./system-DvI7BH9r.js";import{c as _,n as v}from"./bevels-DJGcmqhU.js";import{n as y,t as b}from"./Portal-CXSuBMiQ.js";import{n as x,t as S}from"./Button-Cr4Cl1H7.js";var C,w,T;function E(){return(E=e((()=>{l(),v(),u(),p(),h(),C=`200px`,w=1100,T=c.div`
	box-sizing: border-box;
	position: absolute;
	z-index: ${w};
	width: ${C};

	background: ${g.buttonFace};
	${_}

	font-family: ${f};
	font-size: ${d.NORMAL};
	color: ${g.buttonText};

	transform: translate(-50%, 10px);

	${({$top:e})=>e!==void 0&&`top: ${e}px;`}
	${({$left:e})=>e!==void 0&&`left: ${e}px;`}

	padding: ${m.MD};

	line-height: 1.3;
`})))()}var D,O,k,A,j,M,N;function P(){return(P=e((()=>{D=t(),a(),n(),x(),y(),E(),s(),O=10,k=e=>parseInt(D.version,10)>=19?e.props.ref:e.ref,A=(e,t)=>{typeof e==`function`?e(t):e&&(e.current=t)},j=(0,D.forwardRef)(({sx:e,children:t,className:n,id:i,isOpen:a,...s},c)=>o(S,{ref:c,id:i,sx:e,className:r(`popover-button-root`,a?`retro-active`:``,n),...s,children:t})),j.displayName=`PopoverButton`,M=(0,D.forwardRef)(({id:e,className:t,children:n,position:a,sx:s,...c},l)=>o(T,{ref:l,id:e,sx:s,$top:a?.top,$left:a?.left,className:r(`popover-content-root`,t,i),...c,children:n})),M.displayName=`PopoverContent`,N=(0,D.forwardRef)(({children:e,position:t=`bottom`,closeOnClickOutside:n=!0,isOpen:a,defaultOpen:s=!1,onOpenChange:c,className:l,sx:u,...d},f)=>{let p=a!==void 0,[m,h]=(0,D.useState)(s),g=p?a:m,[_,v]=(0,D.useState)(null),[y,x]=(0,D.useState)(null),S=(0,D.useRef)(null),C=(0,D.useRef)(null),w=(0,D.useRef)(void 0),T=(0,D.useRef)(void 0),E=(0,D.useId)(),N=(0,D.useCallback)(e=>{S.current=e,A(w.current,e)},[]),P=(0,D.useCallback)(e=>{C.current=e,x(e),A(T.current,e)},[]),F=(0,D.useCallback)(e=>{p||h(e),c?.(e)},[p,c]),I=(0,D.useCallback)(()=>{let e=S.current?.getBoundingClientRect(),n=C.current?.getBoundingClientRect();if(!e||!n)return;let r=e.top+e.height/2-n.height/2,i=e.left+e.width/2-n.width/2;switch(t){case`top`:v({top:e.top-n.height-O,left:i});break;case`bottom`:v({top:e.bottom+O,left:i});break;case`right`:v({top:r,left:e.right+O});break;case`left`:v({top:r,left:e.left-n.width-O})}},[t]);(0,D.useEffect)(()=>{if(g&&y)return I(),window.addEventListener(`scroll`,I,!0),window.addEventListener(`resize`,I),()=>{window.removeEventListener(`scroll`,I,!0),window.removeEventListener(`resize`,I),v(null)}},[g,y,I]),(0,D.useEffect)(()=>{if(!g)return;let e=e=>{C.current&&!C.current.contains(e.target)&&S.current&&!S.current.contains(e.target)&&F(!1)},t=e=>{e.key===`Escape`&&(C.current?.contains(e.target)||(e.stopPropagation(),C.current?.contains(document.activeElement)&&S.current?.focus(),F(!1)))};return n&&document.addEventListener(`mousedown`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`mousedown`,e),document.removeEventListener(`keydown`,t,!0)}},[g,n,F]);let L=D.Children.toArray(e).find(e=>(0,D.isValidElement)(e)&&e.type===M)?.props.id??E,R=D.Children.map(e,e=>{if(!e)return null;if(e.type===j){let t=e.props;return w.current=k(e),(0,D.cloneElement)(e,{onClick:e=>{t.onClick?.(e),e.defaultPrevented||F(!g)},ref:N,isOpen:g,"aria-haspopup":!0,"aria-expanded":g,"aria-controls":L,"data-state":g?`open`:`closed`})}if(e.type===M){if(!g)return null;let t=e.props;return T.current=k(e),o(b,{children:(0,D.cloneElement)(e,{ref:P,id:L,position:_??void 0,"data-state":`open`,onKeyDown:e=>{t.onKeyDown?.(e),e.key!==`Escape`||e.defaultPrevented||(e.stopPropagation(),S.current?.focus(),F(!1))},style:{position:`fixed`,transform:`none`,visibility:_?void 0:`hidden`,...t.style}})})}return e});return o(`div`,{...d,ref:f,className:r(`popover-root`,l,i),sx:{position:`relative`,...u},children:R})}),N.displayName=`Popover`})))()}export{P as i,j as n,M as r,N as t};