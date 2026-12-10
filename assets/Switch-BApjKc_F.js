import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{a as d,r as f}from"./fonts-B09Zz13y.js";import{a as p,r as m}from"./system-DvI7BH9r.js";import{a as h,n as g}from"./getColorScheme-BUj_cEWT.js";import{a as _,n as v,s as y}from"./bevels-DJGcmqhU.js";var b,x,S,C;function w(){return(w=e((()=>{u(),v(),d(),p(),h(),b={small:{width:32,height:16},medium:{width:40,height:20},large:{width:48,height:24}},x=l.label`
	position: relative;
	display: inline-block;
	flex-shrink: 0;
	font-family: ${f};
	cursor: ${e=>e.$disabled?`not-allowed`:`pointer`};
	width: ${({$size:e})=>b[e].width}px;
	height: ${({$size:e})=>b[e].height}px;
`,S=l.input`
	opacity: 0;
	width: 0;
	height: 0;
	margin: 0;
	position: absolute;
`,C=l.span`
	position: absolute;
	box-sizing: border-box;
	cursor: ${e=>e.$disabled?`not-allowed`:`pointer`};
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background: ${e=>e.$disabled?m.buttonFace:m.window};
	${y}
	border-radius: ${({$variant:e})=>e===`rounded`?`20px`:`0`};
	transition: none;

	&:before {
		position: absolute;
		box-sizing: border-box;
		content: '';
		left: 1px;
		top: 1px;
		width: ${({$size:e})=>b[e].height-4}px;
		height: ${({$size:e})=>b[e].height-4}px;
		background: ${m.buttonFace};
		${_}
		border-radius: ${({$variant:e})=>e===`rounded`?`50%`:`0`};
		transition: none;
	}

	input:checked + &:before {
		transform: translateX(
			${({$size:e})=>b[e].width-b[e].height}px
		);
	}

	input:focus-visible + & {
		outline: 1px dotted ${m.windowFrame};
		outline-offset: 1px;
	}

	input:checked + & {
		background: ${e=>e.$disabled||e.$color===`greyscale`?m.buttonShadow:g(e.$color,e.theme)};
	}
`})))()}var T,E;function D(){return(D=e((()=>{T=t(),a(),n(),w(),c(),E=(0,T.forwardRef)(({id:e,sx:t,className:n,size:a=`medium`,variant:c=`square`,color:l=`primary`,disabled:u=!1,toggled:d,defaultToggled:f=!1,onChange:p,name:m,value:h,"aria-label":g=`Toggle switch`,..._},v)=>{let y=d!==void 0,[b,w]=(0,T.useState)(f),E=y?d:b,D=e=>{y||w(e.target.checked),p?.(e)};return s(x,{ref:v,id:e,sx:t,"data-state":E?`checked`:`unchecked`,"data-disabled":u?``:void 0,className:r(`switch-root`,n,i),$disabled:u,$size:a,..._,children:[o(S,{type:`checkbox`,checked:E,onChange:D,disabled:u,name:m,value:h,className:`switch-input`,role:`switch`,"aria-checked":E,"aria-label":g}),o(C,{className:`switch-${c}-slider`,$variant:c,$color:l,$size:a,$disabled:u})]})}),E.displayName=`Switch`})))()}export{D as n,E as t};