import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n}from"./react-BtfgjVaL.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{c as i,o as a,s as o}from"./blocks-BOcJPiqc.js";function s(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,...t(),...e.components};return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(a,{title:`Overview/Global Styles`}),`
`,(0,l.jsx)(n.h1,{id:`global-styles-and-theming`,children:`Global styles and theming`}),`
`,(0,l.jsxs)(n.p,{children:[`retro-react is built on `,(0,l.jsx)(n.a,{href:`https://theme-ui.com`,rel:`nofollow`,children:`Theme UI`}),` and `,(0,l.jsx)(n.a,{href:`https://emotion.sh`,rel:`nofollow`,children:`Emotion`}),`. The default Windows 95 theme is built in, and you can override any part of it.`]}),`
`,(0,l.jsx)(n.h2,{id:`wrap-your-app`,children:`Wrap your app`}),`
`,(0,l.jsx)(n.p,{children:`You only need this to change the theme, because components already use the default one. To override colors or extend the theme, wrap your app:`}),`
`,(0,l.jsx)(o,{dark:!0,language:`tsx`,code:`import { ThemeProvider, defaultTheme } from 'retro-react';

const myTheme = {
...defaultTheme,
colors: {
...defaultTheme.colors,
primary: '#003366',
secondary: '#cc0066',
},
};

export default function App({ children }) {
return <ThemeProvider theme={myTheme}>{children}</ThemeProvider>;
}`}),`
`,(0,l.jsx)(n.h2,{id:`what-the-theme-contains`,children:`What the theme contains`}),`
`,(0,l.jsxs)(n.p,{children:[`The `,(0,l.jsx)(n.code,{children:`defaultTheme`}),` export gives you a typed view of every token:`]}),`
`,(0,l.jsx)(o,{dark:!0,language:`ts`,code:`{
colors: {
	primary: '#000080',     // Win95 navy
	secondary: '#AA00AA',
	success: '#00FF41',     // CRT green
	error: '#AA0000',
	warn: '#FFFF55',
	text: '#000000',
	greyscale: '#C0C0C0',
	'greyscale-dark': '#808080',
},
gui: {
	buttonFace: '#C0C0C0',
	buttonShadow: '#808080',
	buttonHighlight: '#FFFFFF',
},
terminal: {
	background: '#000000',
	foreground: '#00FF41',
},
// ...shades, etc.
}`}),`
`,(0,l.jsx)(n.h2,{id:`styling-individual-components`,children:`Styling individual components`}),`
`,(0,l.jsxs)(n.p,{children:[`Every component accepts an `,(0,l.jsx)(n.code,{children:`sx`}),` prop for one-off styling, with access to the theme:`]}),`
`,(0,l.jsx)(o,{dark:!0,language:`tsx`,code:`import { Button } from 'retro-react';

<Button
sx={{
	minWidth: 200,
	px: 3,
	'&:hover': { filter: 'brightness(1.1)' },
}}
>
Wide Button
</Button>`}),`
`,(0,l.jsx)(n.h2,{id:`reusing-the-emotion-helpers`,children:`Reusing the Emotion helpers`}),`
`,(0,l.jsx)(n.p,{children:`If you need to write your own styled components, the Emotion helpers are re-exported so you only need one import:`}),`
`,(0,l.jsx)(o,{dark:!0,language:`tsx`,code:`import { styled, useTheme, css } from 'retro-react';

const MyStyledButton = styled.button\`
background: \${(p) => p.theme.colors.primary};
color: #fff;
border: 2px solid;
border-color: #fff #808080 #808080 #fff;
padding: 4px 12px;
font-family: 'MS Sans Serif', sans-serif;
\`;

function Hello() {
const theme = useTheme();
return <MyStyledButton>Hello, {theme.colors.primary}</MyStyledButton>;
}`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,l.jsx)(n,{...e,children:(0,l.jsx)(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),i()})))()}u();export{c as default};