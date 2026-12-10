import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,t as s}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as c,t as l}from"./emotion-styled.browser.esm-Clpgacgy.js";import{n as u,r as d}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as f,n as p,r as m}from"./fonts-B09Zz13y.js";import{n as h,r as g}from"./states-CK0wJDVQ.js";import{n as _,r as v,t as y}from"./systemColors-B-6HQEgX.js";import{a as b,n as x,o as S,r as C}from"./bevels-DJGcmqhU.js";var w;function T(){return(T=e((()=>{d(),l(),x(),f(),g(),y(),w=c.div`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	box-sizing: border-box;
	position: relative;
	min-height: 18px;
	padding: 1px 6px;
	font-size: ${p.NORMAL};
	font-family: ${m};
	font-weight: normal;
	line-height: 14px;
	background: ${({$color:e,theme:t})=>_(e,t)};
	color: ${({$color:e,theme:t})=>v(e,t)};
	cursor: default;
	user-select: none;

	/* A label is drawn like a status bar field, a clickable one like a button */
	${S}

	${({$clickable:e})=>e&&u`
			${b}

			&:active {
				${C}
				padding: 2px 5px 0 7px;
			}

			${h(-3)}
		`}
`})))()}var E,D;function O(){return(O=e((()=>{E=t(),a(),n(),T(),s(),D=(0,E.forwardRef)(({id:e,className:t,color:n=`greyscale`,children:a,sx:s,...c},l)=>{let u=!!c.onClick||!!c.onKeyDown,d=e=>{c.onKeyDown?.(e),c.onClick&&!e.defaultPrevented&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),e.currentTarget.click())};return o(w,{id:e,sx:s,ref:l,$color:n,$clickable:u,className:r(`chip-root`,t,i),...c,...u&&{role:`button`,tabIndex:0,onKeyDown:d},children:a})}),D.displayName=`Chip`})))()}export{O as n,D as t};