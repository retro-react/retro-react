# retro-react

[![npm version](https://img.shields.io/npm/v/retro-react.svg)](https://www.npmjs.com/package/retro-react)
[![CI](https://github.com/retro-react/retro-react/actions/workflows/ci.yml/badge.svg)](https://github.com/retro-react/retro-react/actions/workflows/ci.yml)
[![license](https://img.shields.io/npm/l/retro-react.svg)](./LICENSE)

React components that look like Windows 95 and 98. Grey bevels, navy title bars, dotted focus rectangles, and a taskbar with a Start menu if you want to go all the way.

![A desktop built with retro-react: taskbar, Start menu, desktop icons and two windows](https://raw.githubusercontent.com/retro-react/retro-react/main/docs/images/hero.png)

[Live demo and docs](https://retro-react.github.io/retro-react/?path=/docs/overview-introduction--docs/)

## Install

```bash
npm install retro-react
```

It needs React 18 or 19. There is no provider to wrap your app in and no stylesheet to import.

## Usage

```tsx
import { useState } from 'react';
import { Button, MessageBox, Window } from 'retro-react';

export default function App() {
	const [asking, setAsking] = useState(false);

	return (
		<Window title="Untitled - Notepad" onClose={() => setAsking(true)}>
			<Button onClick={() => setAsking(true)}>Exit</Button>

			<MessageBox
				open={asking}
				title="Notepad"
				icon="warning"
				buttons="yesNoCancel"
				onAction={(action) => console.log(action)}
				onClose={() => setAsking(false)}
			>
				Do you want to save the changes?
			</MessageBox>
		</Window>
	);
}
```

## Components

![Dialogs built from group boxes, radios, a spin field, a calendar and a menu bar](https://raw.githubusercontent.com/retro-react/retro-react/main/docs/images/forms-and-dialogs.png)

Desktop shell: `Taskbar`, `StartMenu`, `TaskbarButton`, `TaskbarClock`, `DesktopIcon`, `Window`.

Menus and dialogs: `Menubar`, `Menu`, `ContextMenu`, `MessageBox`, `Modal`, `Drawer`, `Popover`, `Tooltip`.

App chrome: `Toolbar`, `StatusBar`, `ListView`, `Tree`, `Tabs`, `Navbar`, `Breadcrumbs`, `Scrollbar`.

Form controls: `Button`, `ButtonGroup`, `ToggleButton`, `Input`, `PasswordInput`, `TextArea`, `NumberInput`, `Select`, `Autocomplete`, `Checkbox`, `Radio`, `Switch`, `Slider`, `DatePicker`, `GroupBox`, `DocumentUpload`.

Data and feedback: `Table`, `Statistics`, `Avatar`, `Badge`, `Chip`, `Alert`, `ProgressBar`, `Spinner`, `Skeleton`, `Stepper`, `Carousel`.

Layout: `Box`, `Card`, `Container`, `Accordion`, `Divider`, `FlexibleLayout`, `Group`.

And the parts that have nothing to do with Windows but belong to the same decade: `CRT`, `Terminal`, `Pager`, `WordArt`, `Marquee`, `TypewriterText`, `SevenSegmentDisplay`, `StarField`, `MouseTrail`, `PixelatedImage`.

![CRT monitor, WordArt, a pager and a seven segment display](https://raw.githubusercontent.com/retro-react/retro-react/main/docs/images/atmosphere.png)

The [Storybook](https://retro-react.github.io/retro-react/) has every component with its props and live controls.

## What you get

Types ship with the package and resolve under every TypeScript `moduleResolution` setting. The build is ESM and CommonJS.

Bundlers only include what you import. A lone `Button` adds about 10 KB minified on top of Emotion.

Every file is marked `"use client"`, so the components work in the Next.js App Router without a wrapper of your own.

Menus, tabs, trees, list views and dialogs work from the keyboard. Modal dialogs trap focus and give it back when they close. Animations stop when the system asks for reduced motion.

Most stateful components can be controlled or left to manage themselves, with `value` / `defaultValue` or `open` / `defaultOpen`.

## Styling

Components take an `sx` prop for one-off changes:

```tsx
<Button sx={{ minWidth: 120 }}>Send</Button>
```

Each one also has a `retro-ui` class and a class of its own (`button-root`, `window-root` and so on), so plain CSS works too:

```css
.retro-ui {
	font-family: 'Pixelated MS Sans Serif', Tahoma, sans-serif;
}
```

Styles are written with [Emotion](https://emotion.sh), which installs along with the package. `styled`, `css` and `useTheme` are re-exported if you want to build your own pieces in the same style:

```tsx
import { styled } from 'retro-react';

const Panel = styled.div`
	background: #c0c0c0;
	border: 2px solid;
	border-color: #fff #808080 #808080 #fff;
	padding: 8px 12px;
`;
```

## Fonts

Windows 95 drew its interface in MS Sans Serif at 8 points, a bitmap font no current system ships. The components ask for `'Pixelated MS Sans Serif'` first and fall back to Tahoma, which is close and is installed on both Windows and macOS.

For the real thing, load the bitmap recreation from [98.css](https://github.com/jdan/98.css) (MIT). Nothing else needs to change:

```css
@font-face {
	font-family: 'Pixelated MS Sans Serif';
	font-weight: 400;
	src: url('https://unpkg.com/98.css@0.1.21/dist/ms_sans_serif.woff2')
		format('woff2');
}
@font-face {
	font-family: 'Pixelated MS Sans Serif';
	font-weight: 700;
	src: url('https://unpkg.com/98.css@0.1.21/dist/ms_sans_serif_bold.woff2')
		format('woff2');
}
.retro-ui {
	-webkit-font-smoothing: none;
}
```

The screenshots on this page use it. `CRT` and `Terminal` look best with [VT323](https://fonts.google.com/specimen/VT323) and fall back to Courier New without it.

## Using it with coding agents

The package ships two plain text files for tools like Claude Code, Cursor and Copilot. `llms.txt` lists every component with a one-line description and the conventions they share. `llms-full.txt` adds a props table and an example for each one. Both are generated from the source at build time, so they match the version you installed.

```
node_modules/retro-react/llms.txt
node_modules/retro-react/llms-full.txt
```

The same files are served from the docs site at [`/llms.txt`](https://retro-react.github.io/retro-react/llms.txt) and [`/llms-full.txt`](https://retro-react.github.io/retro-react/llms-full.txt). Pointing your agent at one of them is usually enough for it to pick the right components and props.

## Contributing

Bug reports and pull requests are welcome. [CONTRIBUTING.md](./CONTRIBUTING.md) explains the setup and the conventions the components follow.

## License

MIT
