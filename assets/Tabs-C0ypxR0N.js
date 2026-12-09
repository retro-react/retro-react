import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as l,t as u}from"./emotion-styled.browser.esm-CmT20dOv.js";import{n as d,r as f}from"./emotion-react.browser.esm-ButOzGB-.js";import{a as p,n as m,r as h}from"./fonts-B09Zz13y.js";import{C as g,E as _,T as v,h as y,w as b}from"./colors-TRrPGWVN.js";import{n as x,r as S,t as C}from"./states-lnDFILZy.js";import{i as w,n as T}from"./bevels-D-iL6tW6.js";var E,D,O,k;function A(){return(A=e((()=>{f(),u(),T(),_(),p(),S(),E=l.div`
	display: flex;
	flex-direction: column;
	font-family: ${h};
	color: ${y};
`,D=l.div`
	display: flex;
	align-items: flex-end;
	/* Room for the selected tab, which is 2px taller and wider. */
	padding: 2px 2px 0;
	position: relative;
	z-index: 1;
`,O=l.button`
	position: relative;
	box-sizing: border-box;
	height: 20px;
	margin: 0;
	padding: 3px 6px;

	/* Raised on the top, left and right. The panel below closes the tab. */
	border: 1px solid;
	border-color: #dfdfdf #000000 transparent #dfdfdf;
	border-bottom: 0;
	border-radius: 0;
	box-shadow:
		inset -1px 0 0 ${v},
		inset 1px 1px 0 ${b};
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

	background: ${g};
	color: ${y};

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
				background: ${`#C0C0C0`};
			}
		`}

	${x(-3)}

	&:disabled {
		${C}
		cursor: not-allowed;
	}
`,k=l.div`
	box-sizing: border-box;
	padding: 12px;
	${w}
	background: ${g};
	color: ${y};
	font-family: ${h};
	font-size: ${m.NORMAL};
	line-height: 1.4;
	min-height: 100px;
`})))()}var j,M,N,P,F;function I(){return(I=e((()=>{j=t(),a(),n(),A(),c(),M=e=>parseInt(j.version,10)>=19?e.props.ref:e.ref,N=(0,j.forwardRef)(({id:e,className:t,children:n,defaultActiveTabLabel:a,activeTabLabel:c,onTabChange:l,...u},d)=>{let f=j.Children.toArray(n),p=f.filter(e=>e&&e.type===P),m=f.filter(e=>e&&e.type===F),h=p[0]?.props.label,g=c!==void 0,[_,v]=(0,j.useState)(a??h),y=g?c:_,b=e=>{g||v(e),l?.(e)},x=p.some(e=>e.props.label===y)?y:h,S=(0,j.useRef)([]),C=(0,j.useId)(),w=e=>{if(u.onKeyDown?.(e),e.defaultPrevented)return;let t=e.target;if(!t?.getAttribute(`data-tab-id`))return;let n=S.current.indexOf(t);if(!(n<0)){if(e.key===`Home`||e.key===`End`){let t=S.current[e.key===`Home`?0:S.current.length-1];t&&(e.preventDefault(),b(t.getAttribute(`data-tab-id`)||``),t.focus())}else if(e.key===`ArrowRight`){let t=(n+1)%S.current.length,r=S.current[t];r&&(e.preventDefault(),b(r.getAttribute(`data-tab-id`)||``),r.focus())}else if(e.key===`ArrowLeft`){let t=(n-1+S.current.length)%S.current.length,r=S.current[t];r&&(e.preventDefault(),b(r.getAttribute(`data-tab-id`)||``),r.focus())}}},T=e=>`${C}-tab-${encodeURIComponent(e)}`,O=e=>`${C}-panel-${encodeURIComponent(e)}`;S.current.length=p.length;let k=p.map((e,t)=>{let n=M(e);return(0,j.cloneElement)(e,{ref:e=>{S.current[t]=e,typeof n==`function`?n(e):n&&(n.current=e)},key:`${C}-tab-${t}`,id:T(e.props.label),$isActive:e.props.label===y,setActiveTabLabel:b,tabIndex:e.props.label===x?0:-1,"data-tab-id":e.props.label,"aria-controls":O(e.props.label),"aria-selected":e.props.label===y})}),A=m.find(e=>e.props.label===y);return s(E,{ref:d,id:e,className:r(`tabs-root`,t,i),...u,onKeyDown:w,children:[o(D,{className:`tabs-header`,role:`tablist`,"aria-orientation":`horizontal`,children:k}),A&&y&&(0,j.cloneElement)(A,{id:O(y),"aria-labelledby":T(y)})]})}),P=(0,j.forwardRef)(({sx:e,className:t,label:n,children:i,$isActive:a=!1,onClick:s,setActiveTabLabel:c,...l},u)=>o(O,{ref:u,sx:e,$isActive:a,"data-tab-id":n,"aria-label":typeof i==`string`?void 0:n,onClick:e=>{s?.(e),e.defaultPrevented||c?.(n)},className:r(`tab-root`,a?`tab-active`:``,t),role:`tab`,type:`button`,...l,children:i})),F=({label:e,children:t,sx:n,className:i,...a})=>o(k,{sx:n,...a,className:r(`tab-content`,i),role:`tabpanel`,children:t}),N.displayName=`Tabs`,P.displayName=`Tab`,F.displayName=`TabContent`})))()}export{I as i,F as n,N as r,P as t};