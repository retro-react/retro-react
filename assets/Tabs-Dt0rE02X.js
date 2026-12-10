import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{n as d,r as f}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as p,n as m,r as h}from"./fonts-B09Zz13y.js";import{a as g,r as _}from"./system-DvI7BH9r.js";import{n as v,r as y,t as b}from"./states-CK0wJDVQ.js";import{i as x,n as S}from"./bevels-DJGcmqhU.js";var C,w,T,E;function D(){return(D=e((()=>{f(),u(),S(),p(),y(),g(),C=l.div`
	display: flex;
	flex-direction: column;
	font-family: ${h};
	color: ${_.buttonText};
`,w=l.div`
	display: flex;
	align-items: flex-end;
	/* Room for the selected tab, which is 2px taller and wider. */
	padding: 2px 2px 0;
	position: relative;
	z-index: 1;
`,T=l.button`
	position: relative;
	box-sizing: border-box;
	height: 20px;
	margin: 0;
	padding: 3px 6px;

	/* Raised on the top, left and right. The panel below closes the tab. */
	border: 1px solid;
	border-color: ${_.buttonLight} ${_.buttonDkShadow} transparent
		${_.buttonLight};
	border-bottom: 0;
	border-radius: 0;
	box-shadow:
		inset -1px 0 0 ${_.buttonShadow},
		inset 1px 1px 0 ${_.buttonHighlight};
	/* Cuts one pixel off each top corner. */
	clip-path: polygon(
		1px 0,
		calc(100% - 1px) 0,
		calc(100% - 1px) 1px,
		100% 1px,
		100% calc(100% + 2px),
		0 calc(100% + 2px),
		0 1px,
		1px 1px
	);

	background: ${_.buttonFace};
	color: ${_.buttonText};

	font-family: ${h};
	font-size: ${m.NORMAL};
	font-weight: normal;
	line-height: 13px;
	white-space: nowrap;
	cursor: pointer;
	transition: none;

	${e=>e.$isActive&&d`
			z-index: 1;
			height: 22px;
			margin: -2px -2px 0;
			padding: 3px 8px 5px;

			/* Covers the top edge of the panel under the selected tab. */
			&::after {
				content: '';
				position: absolute;
				left: 1px;
				right: 1px;
				bottom: -2px;
				height: 2px;
				background: ${_.buttonFace};
			}
		`}

	${v(-3)}

	&:disabled {
		${b}
		cursor: not-allowed;
	}
`,E=l.div`
	box-sizing: border-box;
	padding: 12px;
	${x}
	background: ${_.buttonFace};
	color: ${_.buttonText};
	font-family: ${h};
	font-size: ${m.NORMAL};
	line-height: 1.4;
	min-height: 100px;
`})))()}var O,k,A,j,M,N;function P(){return(P=e((()=>{O=t(),a(),n(),D(),c(),k=e=>parseInt(O.version,10)>=19?e.props.ref:e.ref,A=e=>O.Children.toArray(e).flatMap(e=>(0,O.isValidElement)(e)&&e.type===O.Fragment?A(e.props.children):(0,O.isValidElement)(e)?[e]:[]),j=(0,O.forwardRef)(({id:e,className:t,children:n,defaultActiveTabLabel:a,activeTabLabel:c,onTabChange:l,...u},d)=>{let f=A(n),p=f.filter(e=>e&&e.type===M),m=f.filter(e=>e&&e.type===N),h=p[0]?.props.label,g=c!==void 0,[_,v]=(0,O.useState)(a??h),y=g?c:_,b=e=>{g||v(e),l?.(e)},x=p.some(e=>e.props.label===y)?y:h,S=(0,O.useRef)([]),T=(0,O.useId)(),E=e=>{if(u.onKeyDown?.(e),e.defaultPrevented)return;let t=e.target;if(!t?.getAttribute(`data-tab-id`))return;let n=S.current.indexOf(t);if(!(n<0)){if(e.key===`Home`||e.key===`End`){let t=S.current[e.key===`Home`?0:S.current.length-1];t&&(e.preventDefault(),b(t.getAttribute(`data-tab-id`)||``),t.focus())}else if(e.key===`ArrowRight`){let t=(n+1)%S.current.length,r=S.current[t];r&&(e.preventDefault(),b(r.getAttribute(`data-tab-id`)||``),r.focus())}else if(e.key===`ArrowLeft`){let t=(n-1+S.current.length)%S.current.length,r=S.current[t];r&&(e.preventDefault(),b(r.getAttribute(`data-tab-id`)||``),r.focus())}}},D=e=>`${T}-tab-${encodeURIComponent(e)}`,j=e=>`${T}-panel-${encodeURIComponent(e)}`;S.current.length=p.length;let P=p.map((e,t)=>{let n=k(e);return(0,O.cloneElement)(e,{ref:e=>{S.current[t]=e,typeof n==`function`?n(e):n&&(n.current=e)},key:`${T}-tab-${t}`,id:D(e.props.label),$isActive:e.props.label===y,setActiveTabLabel:b,tabIndex:e.props.label===x?0:-1,"data-tab-id":e.props.label,"aria-controls":j(e.props.label),"aria-selected":e.props.label===y})}),F=m.find(e=>e.props.label===y);return s(C,{ref:d,id:e,className:r(`tabs-root`,t,i),...u,onKeyDown:E,children:[o(w,{className:`tabs-header`,role:`tablist`,"aria-orientation":`horizontal`,children:P}),F&&y&&(0,O.cloneElement)(F,{id:j(y),"aria-labelledby":D(y)})]})}),M=(0,O.forwardRef)(({sx:e,className:t,label:n,children:i,$isActive:a=!1,onClick:s,setActiveTabLabel:c,...l},u)=>o(T,{ref:u,sx:e,$isActive:a,"data-tab-id":n,"aria-label":typeof i==`string`?void 0:n,onClick:e=>{s?.(e),e.defaultPrevented||c?.(n)},className:r(`tab-root`,a?`tab-active`:``,t),role:`tab`,type:`button`,...l,children:i})),N=({label:e,children:t,sx:n,className:i,...a})=>o(E,{sx:n,...a,className:r(`tab-content`,i),role:`tabpanel`,children:t}),j.displayName=`Tabs`,M.displayName=`Tab`,N.displayName=`TabContent`})))()}export{P as i,N as n,j as r,M as t};