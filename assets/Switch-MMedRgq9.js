import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Ch6ambxs.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-kfLYIpCk.js";import{n as l,t as u}from"./emotion-styled.browser.esm-CmT20dOv.js";import{a as d,r as f}from"./fonts-B09Zz13y.js";import{C as p,E as m,T as h,h as g,x as _}from"./colors-TRrPGWVN.js";import{a as v,n as y,s as b}from"./bevels-D-iL6tW6.js";import{n as x,r as S}from"./getColorScheme-BhD-yfZJ.js";var C,w,T,E;function D(){return(D=e((()=>{u(),y(),m(),d(),S(),C={small:{width:32,height:16},medium:{width:40,height:20},large:{width:48,height:24}},w=l.label`
	position: relative;
	display: inline-block;
	flex-shrink: 0;
	font-family: ${f};
	cursor: ${e=>e.$disabled?`not-allowed`:`pointer`};
	width: ${({$size:e})=>C[e].width}px;
	height: ${({$size:e})=>C[e].height}px;
`,T=l.input`
	opacity: 0;
	width: 0;
	height: 0;
	margin: 0;
	position: absolute;
`,E=l.span`
	position: absolute;
	box-sizing: border-box;
	cursor: ${e=>e.$disabled?`not-allowed`:`pointer`};
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background: ${e=>e.$disabled?p:_};
	${b}
	border-radius: ${({$variant:e})=>e===`rounded`?`20px`:`0`};
	transition: none;

	&:before {
		position: absolute;
		box-sizing: border-box;
		content: '';
		left: 1px;
		top: 1px;
		width: ${({$size:e})=>C[e].height-4}px;
		height: ${({$size:e})=>C[e].height-4}px;
		background: ${p};
		${v}
		border-radius: ${({$variant:e})=>e===`rounded`?`50%`:`0`};
		transition: none;
	}

	input:checked + &:before {
		transform: translateX(
			${({$size:e})=>C[e].width-C[e].height}px
		);
	}

	input:focus-visible + & {
		outline: 1px dotted ${g};
		outline-offset: 1px;
	}

	input:checked + & {
		background: ${e=>e.$disabled||e.$color===`greyscale`?h:x(e.$color,e.theme)};
	}
`})))()}var O,k;function A(){return(A=e((()=>{O=t(),a(),n(),D(),c(),k=(0,O.forwardRef)(({id:e,sx:t,className:n,size:a=`medium`,variant:c=`square`,color:l=`primary`,disabled:u=!1,toggled:d,defaultToggled:f=!1,onChange:p,name:m,value:h,"aria-label":g=`Toggle switch`,..._},v)=>{let y=d!==void 0,[b,x]=(0,O.useState)(f),S=y?d:b,C=e=>{y||x(e.target.checked),p?.(e)};return s(w,{ref:v,id:e,sx:t,"data-state":S?`checked`:`unchecked`,"data-disabled":u?``:void 0,className:r(`switch-root`,n,i),$disabled:u,$size:a,..._,children:[o(T,{type:`checkbox`,checked:S,onChange:C,disabled:u,name:m,value:h,className:`switch-input`,role:`switch`,"aria-checked":S,"aria-label":g}),o(E,{className:`switch-${c}-slider`,$variant:c,$color:l,$size:a,$disabled:u})]})}),k.displayName=`Switch`})))()}export{A as n,k as t};