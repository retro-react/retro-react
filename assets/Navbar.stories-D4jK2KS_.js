import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{a as n,r}from"./fonts-B09Zz13y.js";import{n as i,t as a}from"./Container-C-orMIeh.js";import{n as o,t as s}from"./Text-CrqeenS6.js";import{a as c,i as l,n as u,r as d,t as f}from"./Navbar-B2PmqGNi.js";import{i as p,n as m}from"./Menu-D3RJeU1e.js";var h,g,_,v,y,b,x;function S(){return(S=e((()=>{i(),p(),o(),n(),c(),h=t(),g={title:`More components/Navbar`,id:`layout-navbar`,component:l,parameters:{docs:{description:{component:"A Windows 95-styled navigation bar. Use the `default` variant for app headers, `menu-bar` for File/Edit/View dropdowns, and `status-bar` for footer-style indicators."}}},argTypes:{variant:{control:{type:`select`},options:[`default`,`menu-bar`,`status-bar`],description:"Visual variant. `default`: top app bar, `menu-bar`: dropdown menu bar, `status-bar`: bottom status strip."},children:{control:!1}}},_=e=>(0,h.jsx)(a,{fluid:!0,sx:{height:`300px`,fontFamily:r},children:e}),v={args:{variant:`default`},render:e=>_((0,h.jsxs)(l,{...e,children:[(0,h.jsx)(u,{children:(0,h.jsx)(s,{variant:`body2`,sx:{fontWeight:`bold`},children:`RetroApp`})}),(0,h.jsx)(f,{children:(0,h.jsx)(`a`,{href:`#`,onClick:e=>e.preventDefault(),children:`Home`})}),(0,h.jsx)(f,{children:(0,h.jsx)(`a`,{href:`#`,onClick:e=>e.preventDefault(),children:`Products`})}),(0,h.jsx)(f,{children:(0,h.jsx)(`a`,{href:`#`,onClick:e=>e.preventDefault(),children:`About`})}),(0,h.jsx)(f,{children:(0,h.jsx)(`a`,{href:`#`,onClick:e=>e.preventDefault(),children:`Contact`})})]}))},y={args:{variant:`menu-bar`},render:e=>_((0,h.jsxs)(l,{...e,children:[(0,h.jsxs)(d,{label:`File`,children:[(0,h.jsx)(m,{children:`New`}),(0,h.jsx)(m,{children:`Open...`}),(0,h.jsx)(m,{children:`Save`}),(0,h.jsx)(m,{children:`Exit`})]}),(0,h.jsxs)(d,{label:`Edit`,children:[(0,h.jsx)(m,{children:`Undo`}),(0,h.jsx)(m,{children:`Cut`}),(0,h.jsx)(m,{children:`Copy`}),(0,h.jsx)(m,{children:`Paste`})]}),(0,h.jsxs)(d,{label:`View`,children:[(0,h.jsx)(m,{children:`Normal`}),(0,h.jsx)(m,{children:`Zoom...`})]}),(0,h.jsxs)(d,{label:`Help`,children:[(0,h.jsx)(m,{children:`Contents`}),(0,h.jsx)(m,{children:`About`})]})]}))},b={args:{variant:`status-bar`},render:e=>_((0,h.jsxs)(l,{...e,children:[(0,h.jsx)(f,{children:`Ready`}),(0,h.jsx)(f,{children:`Line 1, Col 1`}),(0,h.jsx)(f,{children:`NUM`}),(0,h.jsx)(f,{children:`CAPS`})]}))},x=[`Default`,`MenuBar`,`StatusBar`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	args: { variant: 'default' },
	render: (args) =>
		frame(
			<Navbar {...args}>
				<NavLogo>
					<Text variant="body2" sx={{ fontWeight: 'bold' }}>
						RetroApp
					</Text>
				</NavLogo>
				<NavItem>
					<a href="#" onClick={(e) => e.preventDefault()}>
						Home
					</a>
				</NavItem>
				<NavItem>
					<a href="#" onClick={(e) => e.preventDefault()}>
						Products
					</a>
				</NavItem>
				<NavItem>
					<a href="#" onClick={(e) => e.preventDefault()}>
						About
					</a>
				</NavItem>
				<NavItem>
					<a href="#" onClick={(e) => e.preventDefault()}>
						Contact
					</a>
				</NavItem>
			</Navbar>,
		),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	args: { variant: 'menu-bar' },
	render: (args) =>
		frame(
			<Navbar {...args}>
				<NavMenu label="File">
					<MenuItem>New</MenuItem>
					<MenuItem>Open...</MenuItem>
					<MenuItem>Save</MenuItem>
					<MenuItem>Exit</MenuItem>
				</NavMenu>
				<NavMenu label="Edit">
					<MenuItem>Undo</MenuItem>
					<MenuItem>Cut</MenuItem>
					<MenuItem>Copy</MenuItem>
					<MenuItem>Paste</MenuItem>
				</NavMenu>
				<NavMenu label="View">
					<MenuItem>Normal</MenuItem>
					<MenuItem>Zoom...</MenuItem>
				</NavMenu>
				<NavMenu label="Help">
					<MenuItem>Contents</MenuItem>
					<MenuItem>About</MenuItem>
				</NavMenu>
			</Navbar>,
		),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	args: { variant: 'status-bar' },
	render: (args) =>
		frame(
			<Navbar {...args}>
				<NavItem>Ready</NavItem>
				<NavItem>Line 1, Col 1</NavItem>
				<NavItem>NUM</NavItem>
				<NavItem>CAPS</NavItem>
			</Navbar>,
		),
}`,...b.parameters?.docs?.source}}}})))()}S();export{v as Default,y as MenuBar,b as StatusBar,x as __namedExportsOrder,g as default};