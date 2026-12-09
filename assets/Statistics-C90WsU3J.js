import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as l,t as u}from"./emotion-styled.browser.esm-CmT20dOv.js";import{n as d,r as f}from"./emotion-react.browser.esm-ButOzGB-.js";import{a as p,n as m,r as h}from"./fonts-B09Zz13y.js";import{n as g,t as _}from"./spacing-hzt4QAYJ.js";import{C as v,E as y,h as b}from"./colors-TRrPGWVN.js";import{n as x,r as S}from"./states-lnDFILZy.js";import{a as C,i as w,n as T,r as E}from"./bevels-D-iL6tW6.js";var D,O,k,A,j,M,N;function P(){return(P=e((()=>{f(),u(),T(),y(),p(),g(),S(),D=l.div`
	font-family: ${h};
	position: relative;
	display: inline-flex;
	flex-direction: ${e=>e.$direction===`vertical`?`row`:`column`};
	align-items: center;
	justify-content: center;
	margin: ${_.XL};
	${w}
	background-color: ${v};
	padding: ${({$size:e})=>e===`small`?_.LG:e===`medium`?_.XL:`24px`};
	min-width: ${({$size:e})=>e===`small`?`120px`:e===`medium`?`160px`:`200px`};
	box-sizing: border-box;

	${({$direction:e,$size:t})=>e===`horizontal`&&`
			gap: ${_.XL};
			padding: ${t===`small`?_.LG:t===`medium`?_.XL:_.XXXL};
			`}

	color: ${b};

	@media (max-width: 768px) {
		margin: ${_.MD};
		min-width: ${({$size:e})=>e===`small`?`100px`:e===`medium`?`140px`:`180px`};
	}

	${({$isClickable:e})=>e&&d`
			${C}
			${x()}

			&:active {
				${E}
			}
		`};
`,O=l.div`
	position: relative;
	display: flex;
	flex-direction: ${e=>e.$direction===`vertical`?`column`:`row`};
	align-items: center;
	justify-content: center;

	${({$direction:e,$size:t})=>e===`horizontal`&&`
		gap: ${t===`small`?_.MD:t===`medium`?_.XL:`24px`};
			`}
`,k=l.div`
	height: ${({$size:e})=>e===`small`?`35px`:e===`medium`?`50px`:`60px`};
	width: ${({$size:e})=>e===`small`?`35px`:e===`medium`?`50px`:`60px`};
	overflow: hidden;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-right: 24px;

	& > svg {
		height: 100%;
		width: 100%;
	}
`,A=l.span`
	font-family: ${h};
	font-size: ${({$size:e})=>e===`small`?`24px`:e===`medium`?`32px`:`40px`};
	font-weight: bold;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
	max-width: 100%;
	display: inline-block;
	vertical-align: middle;
	text-align: center;
	color: ${b};
`,j=l.span`
	font-family: ${h};
	font-size: ${({$size:e})=>e===`small`?`19px`:e===`medium`?`26px`:`32px`};
	margin-left: ${_.XXS};
	font-weight: normal;
	color: ${b};
`,M=l.span`
	font-family: ${h};
	font-size: ${({$size:e})=>e===`small`?`19px`:e===`medium`?`26px`:`32px`};
	margin-right: ${_.XXS};
	font-weight: normal;
	color: ${b};
`,N=l.span`
	font-family: ${h};
	font-size: ${({$size:e})=>e===`small`||e===`medium`?m.NORMAL:m.MEDIUM};
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
	color: ${b};
	font-weight: normal;
	max-width: 100%;
	display: inline-block;
	vertical-align: middle;
	text-align: center;
`})))()}var F,I;function L(){return(L=e((()=>{F=t(),a(),n(),P(),c(),I=(0,F.forwardRef)(({id:e,className:t,number:n=`0`,label:a=``,size:c=`medium`,icon:l,direction:u=`vertical`,prefix:d=``,suffix:f=``,onClick:p,sx:m,...h},g)=>{let _=(0,F.useId)(),v=e||_,y=e=>{h.onKeyDown?.(e),p&&!e.defaultPrevented&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),e.currentTarget.click())};return s(D,{$size:c,$direction:u,title:a,$isClickable:!!p,className:r(`statistics-root`,t,i),ref:g,id:e,sx:m,onClick:p,role:p?`button`:void 0,tabIndex:p?0:void 0,...h,onKeyDown:y,children:[l&&o(k,{$size:c,className:`statistics-icon-container`,children:l}),s(O,{$size:c,$direction:u,children:[s(A,{$size:c,title:[d,n,f].filter(Boolean).join(` `),className:`statistics-number`,id:`${v}-number`,"aria-labelledby":a?`${v}-label`:void 0,"aria-live":`polite`,children:[d&&o(M,{$size:c,className:`statistics-prefix`,children:d}),n,f&&o(j,{$size:c,className:`statistics-suffix`,children:f})]}),o(N,{$size:c,title:a,className:`statistics-label`,id:`${v}-label`,children:a})]})]})}),I.displayName=`Statistics`})))()}export{L as n,I as t};