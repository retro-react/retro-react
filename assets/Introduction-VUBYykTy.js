import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n}from"./react-BtfgjVaL.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{c as i,o as a,s as o}from"./blocks-BOcJPiqc.js";function s(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...t(),...e.components};return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(a,{title:`Overview/Introduction`}),`
`,(0,l.jsx)(n.h1,{id:`retro-react`,children:`retro-react`}),`
`,(0,l.jsx)(n.p,{children:`React components that look like Windows 95 and 98: grey bevels, navy title bars, dotted focus rectangles, and a taskbar with a Start menu.`}),`
`,(0,l.jsx)(n.h2,{id:`install`,children:`Install`}),`
`,(0,l.jsx)(n.pre,{children:(0,l.jsx)(n.code,{className:`language-bash`,children:`npm install retro-react
`})}),`
`,(0,l.jsx)(n.p,{children:`It needs React 18 or 19. Emotion and Theme UI install with it. There is no provider to add and no stylesheet to import.`}),`
`,(0,l.jsx)(n.h2,{id:`quick-start`,children:`Quick start`}),`
`,(0,l.jsx)(o,{dark:!0,language:`tsx`,code:`import { Button, Card, Input } from 'retro-react';

export default function App() {
return (
	<Card header="Sign in">
		<Input placeholder="Username" />
		<Button>OK</Button>
		<Button>Cancel</Button>
	</Card>
);
}`}),`
`,(0,l.jsx)(n.h2,{id:`how-the-components-behave`,children:`How the components behave`}),`
`,(0,l.jsx)(n.p,{children:`Types ship with the package, and the props are documented on each component's page here.`}),`
`,(0,l.jsx)(n.p,{children:`Most stateful components can be controlled or left alone:`}),`
`,(0,l.jsx)(o,{dark:!0,language:`tsx`,code:`// The component keeps its own state.
<Accordion title="Settings" defaultOpen>
General preferences...
</Accordion>

// You keep the state.
const [open, setOpen] = useState(false);

<Accordion title="Settings" open={open} onToggle={setOpen}>
General preferences...
</Accordion>`}),`
`,(0,l.jsxs)(n.p,{children:[`A few older components still use their own prop names for this (`,(0,l.jsx)(n.code,{children:`Drawer`}),` takes `,(0,l.jsx)(n.code,{children:`isOpen`}),`, `,(0,l.jsx)(n.code,{children:`Tabs`}),` takes `,(0,l.jsx)(n.code,{children:`activeTabLabel`}),`). Their pages list the exact props.`]}),`
`,(0,l.jsxs)(n.p,{children:[`Menus, tabs, trees, list views and dialogs work from the keyboard. `,(0,l.jsx)(n.code,{children:`Modal`}),`, `,(0,l.jsx)(n.code,{children:`Drawer`}),` and `,(0,l.jsx)(n.code,{children:`MessageBox`}),` trap focus while open and return it when they close. Animated components stop moving when the system asks for reduced motion.`]}),`
`,(0,l.jsx)(n.p,{children:`Bundlers only include the components you import.`}),`
`,(0,l.jsxs)(n.h2,{id:`styling-with-sx`,children:[`Styling with `,(0,l.jsx)(n.code,{children:`sx`})]}),`
`,(0,l.jsxs)(n.p,{children:[`Components accept an `,(0,l.jsx)(n.code,{children:`sx`}),` prop (`,(0,l.jsx)(n.a,{href:`https://theme-ui.com`,rel:`nofollow`,children:`Theme UI`}),`) for one-off changes:`]}),`
`,(0,l.jsx)(o,{dark:!0,language:`tsx`,code:`<Button sx={{ minWidth: 200 }}>Wide button</Button>`}),`
`,(0,l.jsx)(n.h2,{id:`styling-with-css`,children:`Styling with CSS`}),`
`,(0,l.jsxs)(n.p,{children:[`Each component has a `,(0,l.jsx)(n.code,{children:`retro-ui`}),` class and a class of its own, such as `,(0,l.jsx)(n.code,{children:`button-root`}),`, so a normal stylesheet can restyle the whole library or one part of it:`]}),`
`,(0,l.jsx)(o,{dark:!0,language:`css`,code:`.retro-ui {
font-family: 'Perfect DOS VGA 437', monospace;
}

.button-root {
letter-spacing: 0.5px;
}`}),`
`,(0,l.jsxs)(n.p,{children:[`The `,(0,l.jsx)(n.a,{href:`/docs/css-general--docs`,children:`CSS page`}),` has more on class names.`]}),`
`,(0,l.jsx)(n.h2,{id:`where-to-look`,children:`Where to look`}),`
`,(0,l.jsx)(n.p,{children:`Desktop shell: Taskbar, StartMenu, DesktopIcon, Window.`}),`
`,(0,l.jsx)(n.p,{children:`Menus and dialogs: Menubar, Menu, ContextMenu, MessageBox, Modal, Drawer, Popover, Tooltip.`}),`
`,(0,l.jsx)(n.p,{children:`App chrome: Toolbar, StatusBar, ListView, Tree, Tabs, Navbar, Breadcrumbs, Scrollbar.`}),`
`,(0,l.jsx)(n.p,{children:`Forms: Button, ToggleButton, Input, PasswordInput, TextArea, NumberInput, Select, Autocomplete, Checkbox, Radio, Switch, Slider, DatePicker, GroupBox, DocumentUpload.`}),`
`,(0,l.jsx)(n.p,{children:`Data and feedback: Table, Statistics, Avatar, Badge, Chip, Alert, ProgressBar, Spinner, Skeleton, Stepper, Carousel.`}),`
`,(0,l.jsx)(n.p,{children:`Layout: Box, Card, Container, Accordion, Divider, FlexibleLayout, Group.`}),`
`,(0,l.jsx)(n.p,{children:`Retro extras: CRT, Terminal, Pager, WordArt, Marquee, TypewriterText, SevenSegmentDisplay, StarField, MouseTrail, PixelatedImage.`}),`
`,(0,l.jsxs)(n.p,{children:[`The `,(0,l.jsx)(n.a,{href:`/story/overview-retro-components--components-overview`,children:`components overview`}),` shows most of them on one page.`]})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,l.jsx)(n,{...e,children:(0,l.jsx)(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),i()})))()}u();export{c as default};