import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t}from"./iframe-Dh0sGHMO.js";import{D as n,E as r,O as i,k as a,n as o,t as s}from"./theme-ui-core-jsx-runtime.browser.esm-gk0mYZK5.js";import{n as c,t as l}from"./emotion-styled.browser.esm-Clpgacgy.js";import{n as u,t as d}from"./Button-Cr4Cl1H7.js";var f;function p(){return(p=e((()=>{l(),f=c.div`
	display: inline-flex;

	& > * {
		border-radius: 0;
		margin: 0;
	}

	@media (max-width: 480px) {
		flex-direction: column;
	}
`})))()}function m(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e&&typeof e==`object`&&(e.current=t)})}}var h,g,_;function v(){return(v=e((()=>{h=t(),a(),n(),u(),p(),s(),g=e=>parseInt(h.version,10)>=19?e.props.ref:e.ref,_=(0,h.forwardRef)(({id:e,className:t,children:n,size:a=`medium`,onKeyDown:s,sx:c,...l},u)=>{let p=(0,h.useRef)([]);return o(f,{ref:u,id:e,onKeyDown:e=>{if(s?.(e),e.defaultPrevented||e.key!==`ArrowRight`&&e.key!==`ArrowLeft`)return;let t=p.current.filter(t=>!!t&&(!t.disabled||t===e.target)),n=t.findIndex(t=>t===e.target);n!==-1&&t[(n+(e.key===`ArrowRight`?1:-1)+t.length)%t.length].focus()},role:`group`,className:r(`button-group-root`,t,i),sx:c,...l,children:h.Children.map(n,(e,t)=>!(0,h.isValidElement)(e)||e.type!==d?e:(0,h.cloneElement)(e,{isButtonGroup:!0,size:a,ref:m(g(e),e=>{p.current[t]=e})}))})}),_.displayName=`ButtonGroup`})))()}export{v as n,_ as t};