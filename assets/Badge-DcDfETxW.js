import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,r as s,t as c}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as l,t as u}from"./emotion-styled.browser.esm-Clpgacgy.js";import{i as d,n as f,r as p}from"./emotion-react.browser.esm-Cg--bROe.js";import{a as m,n as h,r as g}from"./fonts-B09Zz13y.js";import{a as _,r as v}from"./system-DvI7BH9r.js";import{i as y,r as b}from"./states-CK0wJDVQ.js";import{n as x,r as S,t as C}from"./systemColors-B-6HQEgX.js";var w,T;function E(){return(E=e((()=>{p(),u(),m(),b(),_(),C(),w=d`
	0%, 100% {
		transform: scale(1);
	}
	50% {
		transform: scale(1.1);
	}
`,T=l.span`
	position: absolute;
	top: -20%;
	right: -20%;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	font-family: ${g};
	font-weight: normal;
	line-height: 1;
	box-sizing: border-box;
	background: ${({$color:e,theme:t})=>x(e,t)};
	color: ${({$color:e,theme:t})=>S(e,t)};
	border: 1px solid ${v.buttonFace};
	border-radius: 0;
	padding: 0 2px;

	${({$pulsate:e})=>e&&f`
			animation: ${w} 1.5s infinite;
			${y}
		`}

	${({$size:e})=>{switch(e){case`small`:return`
					min-width: 13px;
					min-height: 13px;
					font-size: 9px;
					top: -10%;
					right: -10%;
				`;case`medium`:return`
					min-width: 16px;
					min-height: 16px;
					font-size: ${h.NORMAL};
					top: -15%;
					right: -15%;
				`;case`large`:return`
					min-width: 20px;
					min-height: 20px;
					font-size: ${h.MEDIUM};
					top: -20%;
					right: -20%;
				`}}};
`})))()}var D,O;function k(){return(k=e((()=>{D=t(),a(),n(),E(),c(),O=(0,D.forwardRef)(({id:e,className:t,color:n=`primary`,size:a=`medium`,badgeContent:c,pulse:l=!1,showZero:u=!1,children:d,sx:f,...p},m)=>{let h=typeof c==`number`?u||c>0:!!c;return d&&=D.Children.map(d,e=>(0,D.isValidElement)(e)&&(e.props.sx??{}).margin===void 0?o(`span`,{sx:{display:`inline-flex`,margin:1},children:e}):e),s(`div`,{style:{position:`relative`,display:`inline-flex`},children:[d,h?o(T,{id:e,sx:f,ref:m,$color:n,$pulsate:l,$size:a,className:r(`badge-root`,t,i),"aria-label":c==null?void 0:`${c}`,...p,children:c}):null]})}),O.displayName=`Badge`})))()}export{k as n,O as t};