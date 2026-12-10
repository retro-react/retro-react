<h1 align="center">
  <img src="https://raw.githubusercontent.com/retro-react/retro-react/main/docs/images/banner.png" alt="retro-react" width="372">
</h1>

<p align="center">
  React components that look like Windows 95 and 98: windows, menus, dialogs, form controls, and a taskbar with a Start menu.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/retro-react"><img src="https://img.shields.io/npm/v/retro-react.svg" alt="npm version"></a>
  <a href="https://github.com/retro-react/retro-react/actions/workflows/ci.yml"><img src="https://github.com/retro-react/retro-react/actions/workflows/ci.yml/badge.svg" alt="CI status"></a>
  <a href="https://www.npmjs.com/package/retro-react"><img src="https://img.shields.io/npm/types/retro-react.svg" alt="TypeScript types included"></a>
  <a href="https://github.com/retro-react/retro-react/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/retro-react.svg" alt="MIT license"></a>
</p>

<p align="center">
  <a href="https://retro-react.github.io/retro-react/demo/">Live demo</a>
  ·
  <a href="https://retro-react.github.io/retro-react/?path=/docs/overview-introduction--docs">Docs</a>
  ·
  <a href="https://github.com/retro-react/retro-react/blob/main/CHANGELOG.md">Changelog</a>
  ·
  <a href="https://www.npmjs.com/package/retro-react">npm</a>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/retro-react/retro-react/main/docs/images/hero.png" alt="A Windows 95 desktop drawn with retro-react: desktop icons, a My Computer window, Notepad with a menu bar, an open Start menu and the taskbar" width="840">
</p>

Everything in that picture is a component from this package running in a browser. The windows drag, the Start menu opens, and the clock tells the time.

## Install

```bash
npm install retro-react
```

You need React 18 or 19. You don't wrap your app in a provider and you don't import a stylesheet.

## Usage

```tsx
import { useState } from 'react';
import { Button, Input, MessageBox, Window } from 'retro-react';

export default function Run() {
	const [name, setName] = useState('');
	const [missing, setMissing] = useState(false);

	return (
		<Window title="Run" sx={{ width: 300 }}>
			<p>
				Type the name of a program, folder, or document, and Windows will open
				it for you.
			</p>
			<Input
				label="Open:"
				value={name}
				onChange={(event) => setName(event.target.value)}
			/>
			<Button sx={{ marginTop: '8px' }} onClick={() => setMissing(true)}>
				OK
			</Button>

			<MessageBox
				open={missing}
				title={name}
				icon="error"
				onClose={() => setMissing(false)}
			>
				Cannot find the file '{name}'.
			</MessageBox>
		</Window>
	);
}
```

Type `doom.exe`, press OK, and you get the answer Windows usually gave:

<p align="center">
  <img src="https://raw.githubusercontent.com/retro-react/retro-react/main/docs/images/usage.png" alt="The Run dialog from the example above with doom.exe typed in, and an error message box saying the file cannot be found" width="660">
</p>

## Components

There are about 95 of them. The screenshots below are Storybook stories from this repository, captured in Chrome.

An Explorer window is a `Window` holding a `Menubar`, a `Toolbar`, a `Tree`, a `ListView` in details view and a `StatusBar`:

<p align="center">
  <img src="https://raw.githubusercontent.com/retro-react/retro-react/main/docs/images/explorer.png" alt="An Explorer window with a folder tree on the left and a details list of files on the right" width="840">
</p>

Pull-down menus, a `ContextMenu` on right click, and `Tabs` for property sheets:

<p align="center">
  <img src="https://raw.githubusercontent.com/retro-react/retro-react/main/docs/images/menus.png" alt="A Paint window with its Edit menu open, next to a desktop context menu" width="49%">
  <img src="https://raw.githubusercontent.com/retro-react/retro-react/main/docs/images/property-sheet.png" alt="The Display Properties dialog with four tabs, a drop-down list, a slider and OK, Cancel and Apply buttons" width="49%">
</p>

`MessageBox` has the four system icons and the usual button sets. The default button takes focus and answers Enter, and Escape cancels:

<p align="center">
  <img src="https://raw.githubusercontent.com/retro-react/retro-react/main/docs/images/message-boxes.png" alt="Four message boxes: a warning with Yes, No and Cancel, a question with Yes and No, an error with Retry and Cancel, and an information box with OK" width="840">
</p>

The form controls, in their normal, checked and disabled states:

<p align="center">
  <img src="https://raw.githubusercontent.com/retro-react/retro-react/main/docs/images/controls.png" alt="Group boxes holding push buttons, toggle buttons, check boxes, option buttons, text boxes, a drop-down list, a spin box, a slider and a progress bar" width="840">
</p>

`Table`, `Chip`, `Stepper`, `ProgressBar` and `Alert`:

<p align="center">
  <img src="https://raw.githubusercontent.com/retro-react/retro-react/main/docs/images/data.png" alt="A table of files, two status chips, a four-step setup indicator, a progress bar and a low disk space alert" width="840">
</p>

The rest has nothing to do with Windows but comes from the same decade: a `CRT` monitor, `WordArt`, a `Pager`, and a few more in the list below.

<p align="center">
  <img src="https://raw.githubusercontent.com/retro-react/retro-react/main/docs/images/extras.png" alt="A green phosphor CRT screen showing an MS-DOS prompt, the word Welcome in red and blue WordArt, and a pager showing CALL HOME" width="840">
</p>

<details>
<summary>The full list</summary>

<br>

| Group             | Components                                                                                                                                                                                                  |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Desktop shell     | `Taskbar`, `StartMenu`, `TaskbarButton`, `TaskbarTray`, `TaskbarClock`, `TaskbarWindowList`, `DesktopIcon`, `Window`, `WindowManager`, `ManagedWindow`, `ColorSchemeProvider`                               |
| Menus and dialogs | `Menubar`, `Menu`, `ContextMenu`, `MessageBox`, `Modal`, `Drawer`, `Popover`, `Tooltip`                                                                                                                     |
| App chrome        | `Toolbar`, `StatusBar`, `ListView`, `Tree`, `Tabs`, `Navbar`, `Breadcrumbs`, `Scrollbar`                                                                                                                    |
| Form controls     | `Button`, `ButtonGroup`, `ToggleButton`, `Input`, `PasswordInput`, `TextArea`, `NumberInput`, `Select`, `Autocomplete`, `Checkbox`, `Radio`, `Switch`, `Slider`, `DatePicker`, `GroupBox`, `DocumentUpload` |
| Data and feedback | `Table`, `Statistics`, `Avatar`, `Badge`, `Chip`, `Alert`, `ProgressBar`, `Spinner`, `Skeleton`, `Stepper`, `Carousel`                                                                                      |
| Layout            | `Box`, `Card`, `Container`, `Accordion`, `Divider`, `FlexibleLayout`, `Group`                                                                                                                               |
| Retro extras      | `CRT`, `Terminal`, `Pager`, `WordArt`, `Marquee`, `TypewriterText`, `SevenSegmentDisplay`, `StarField`, `MouseTrail`, `PixelatedImage`                                                                      |

</details>

The [Storybook](https://retro-react.github.io/retro-react/) has every component with its props and live controls.

## Colour schemes

The 21 schemes from Display Properties are included, with their original values: Windows Standard, Brick, Desert, Eggplant, Rose, Slate, Storm, the High Contrast ones and the rest. Wrap the whole app or any part of it:

```tsx
import { ColorSchemeProvider, colorSchemes, Window } from 'retro-react';

<ColorSchemeProvider scheme={colorSchemes.brick}>
	<Window title="Brick">...</Window>
</ColorSchemeProvider>;
```

<p align="center">
  <img src="https://raw.githubusercontent.com/retro-react/retro-react/main/docs/images/color-schemes.png" alt="The same pair of windows and a message box drawn in each of the 21 colour schemes" width="840">
</p>

A scheme is a plain object, so you can write your own. Without a provider nothing changes: the components use Windows Standard.

## Icons

81 pixel icons drawn for this project, each at 16px and 37 of them also at 32px. They live in their own entry point, so you only bundle the ones you import:

```tsx
import { FolderIcon, SaveIcon } from 'retro-react/icons';

<FolderIcon size={32} title="Documents" />;
```

<p align="center">
  <img src="https://raw.githubusercontent.com/retro-react/retro-react/main/docs/images/icons.png" alt="The icon set: files and devices, toolbar actions, status signs, media controls and applications" width="840">
</p>

## Windows and the taskbar

`Window` has minimise, maximise and close buttons. `WindowManager` keeps track of which windows are open, which one is active and how they stack, and `TaskbarWindowList` draws a taskbar button for each:

```tsx
import {
	emptyWindowManagerState,
	ManagedWindow,
	Taskbar,
	TaskbarWindowList,
	WindowManager,
} from 'retro-react';

const [state, setState] = useState(emptyWindowManagerState);

<WindowManager state={state} onStateChange={setState}>
	{state.windows.map((w) => (
		<ManagedWindow key={w.id} windowId={w.id} resizable>
			...
		</ManagedWindow>
	))}
	<Taskbar>
		<TaskbarWindowList />
	</Taskbar>
</WindowManager>;
```

The [live demo](https://retro-react.github.io/retro-react/demo/) is built this way. Its source is in [`demo/`](https://github.com/retro-react/retro-react/tree/main/demo).

## Why this one

The proportions come from the 1995 Windows Interface Guidelines: four-colour bevels, 75x23 buttons, 13px check boxes, 18px title bars and 11px MS Sans Serif. A pressed button moves its label one pixel down and to the right, and keyboard focus is a dotted rectangle.

The components also behave like the originals. Menus, tabs, trees, list views and dialogs work from the keyboard and carry the ARIA roles for their patterns. Modal dialogs trap focus and hand it back when they close. Windows drag by the title bar. Anything animated stops when the system asks for reduced motion.

Most stateful components can be controlled or left to manage themselves, with `value` / `defaultValue` or `open` / `defaultOpen`.

Bundlers keep only what you import. A lone `Button` adds about 10 KB minified on top of Emotion.

The test suite has over 800 tests and runs on every pull request, along with an accessibility check of every example and a build of a Next.js app that uses the package.

## Styling and theming

Components take an `sx` prop for one-off changes:

```tsx
<Button sx={{ minWidth: 120 }}>Send</Button>
```

`sx` is a [Theme UI](https://theme-ui.com/sx-prop) style object, so a small bare number on a margin or padding is read as a step on its spacing scale. Write `'8px'` when you mean eight pixels.

Each component has a `retro-ui` class and a class of its own (`button-root`, `window-root` and so on), so plain CSS works too:

```css
.window-root {
	box-shadow: 4px 4px 0 rgba(0, 0, 0, 0.4);
}
```

Colour names such as `primary` are looked up in a theme. To change them, spread `defaultTheme` and pass the result to `ThemeProvider`. This turns every navy title bar teal:

```tsx
import { defaultTheme, ThemeProvider } from 'retro-react';

const theme = {
	...defaultTheme,
	colors: { ...defaultTheme.colors, primary: '#008080' },
};

export default function App({ children }: { children: React.ReactNode }) {
	return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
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

For the real thing, import the bundled bitmap font once, anywhere in your app:

```tsx
import 'retro-react/fonts.css';
```

The screenshots on this page use it. `CRT` and `Terminal` look best with [VT323](https://fonts.google.com/specimen/VT323) and fall back to Courier New without it.

## Using it with coding agents

The package ships two text files for tools like Claude Code, Cursor and Copilot, generated from the source at build time so they match the version you installed:

```
node_modules/retro-react/llms.txt
node_modules/retro-react/llms-full.txt
```

`llms.txt` lists every component with a one-line description. `llms-full.txt` adds a props table and an example for each. The docs site serves the same files at [`/llms.txt`](https://retro-react.github.io/retro-react/llms.txt) and [`/llms-full.txt`](https://retro-react.github.io/retro-react/llms-full.txt).

## Requirements

- React 18 or 19.
- TypeScript is optional. Types ship with the package and resolve under every `moduleResolution` setting.
- The build is ESM and CommonJS.
- It works in the Next.js App Router. Every module is marked `"use client"`, so you don't need a wrapper file of your own.
- It renders on the server. Components touch `window` and `document` only inside effects, and ids come from `useId`.

## Upgrading from 1.x

Version 2.0 removes and renames no prop, export or class name, so your code keeps compiling. What changes is how it looks: `Button` is grey by default, `Modal` no longer dims the page, and the neon colours are gone from the standard controls. React 18 is now the minimum. The [changelog](https://github.com/retro-react/retro-react/blob/main/CHANGELOG.md) lists every visual and markup change.

## Contributing

Bug reports and pull requests are welcome. [CONTRIBUTING.md](https://github.com/retro-react/retro-react/blob/main/CONTRIBUTING.md) explains the setup and the conventions every component follows.

## License

[MIT](https://github.com/retro-react/retro-react/blob/main/LICENSE)

---

<p align="center">
  <sub>
    The bundled bitmap font is from <a href="https://github.com/jdan/98.css">98.css</a> (MIT). Sizes and spacing follow <i>The Windows Interface Guidelines for Software Design</i> (Microsoft Press, 1995).<br>
    Windows is a trademark of Microsoft. This project is not affiliated with Microsoft.
  </sub>
</p>
