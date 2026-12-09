---
'retro-react': major
---

The components now look like Windows 95 and 98 by default, measured against the 1995 interface guidelines. Your code keeps compiling: no prop, export or class name was removed or renamed. What changes is how an app looks after upgrading, and some markup.

What changed visually

- `Button` is grey by default (`variant="secondary"`), 75x23, with the four-colour button edge. Pressing it moves the label, not the button. `primary` is navy.
- `Input`, `PasswordInput` and `Select` default to the sunken white field (`variant="classic"`). All single-line fields are 23px tall and line up in a row. `Select` has the raised arrow button.
- `Checkbox` is 13px with a black tick, `Radio` is 12px and round, `Switch` is square by default, `Slider` has the pointed thumb.
- `Window` and `Modal` share one 18px title bar with a pixel close button. `Modal` no longer dims the page behind it.
- `Menu` rows are 17px and highlight navy. `Menu` no longer draws a line between every item; use `MenuSeparator`, or pass `separators` to get the old look.
- `Tabs` are all raised, with the selected tab taller. `ProgressBar` is navy blocks. `Tree` has the 9px expander boxes, dotted lines and small folder icons. `Table` looks like a list view.
- `Drawer`, `Navbar`, `Divider`, `Chip`, `Badge`, `Avatar`, `Skeleton` and `Stepper` are redrawn in grey chrome and the 16-colour palette. `Avatar` is square by default, `Chip` is grey, `Divider` is an etched line.
- The semantic colours are now the Windows ones: green `#008000`, maroon `#800000`, yellow `#FFFF00`, purple `#800080`. The neon values are gone from standard controls.
- Text is 11px. The font stack asks for `'Pixelated MS Sans Serif'` and falls back to Tahoma; the README shows how to load the bitmap font.
- Standard controls no longer change colour on hover, and text fields show focus with the caret instead of a dotted outline.
- The bevel helpers were corrected, so every raised and sunken edge has its lines on the right sides.

Markup that changed

- `Breadcrumbs` renders `nav > ol > li`.
- The `Navbar` menu trigger is a `button`.
- Sortable `Table` headers contain a `button`.
- `Badge` wraps its child in a `span` instead of passing `sx` to it.
- `Alert` renders no title element when there is no title.
- `WordArt` rotation uses the CSS `rotate` property.

React 18 or 19 is now required. Earlier versions were listed before, but several components already used `useId` and crashed on them.

New components

- `Taskbar`, `StartMenu`, `TaskbarButton`, `TaskbarTray` and `TaskbarClock`
- `DesktopIcon`
- `Toolbar`, `StatusBar` and `ListView` (icons, list and details views)
- `Menubar` and `ContextMenu`, plus `MenuSeparator` and a `separators` prop on `Menu`
- `StatusBar` can show a size grip (`sizeGrip`)
- `MessageBox`
- `NumberInput`, `TextArea`, `GroupBox` and `DatePicker`
- `Select` has a `clearable` prop to hide its clear button

For coding agents

- The package now includes `llms.txt` (every component with a one-line description) and `llms-full.txt` (props tables and examples), generated from the source at build time.

Packaging

- Bundlers now drop the components you don't import. Importing only `Button` used to pull in nearly the whole library (about 176 KB minified); it is now about 10 KB.
- The CommonJS build no longer requires ESM-only helper files, which broke it on Node 18 and on Node 20 before 20.19.
- Types resolve for ESM consumers using `moduleResolution: node16` or `nodenext`.
- `polished` and `@babel/runtime` are no longer pulled in. `theme-ui` moves to 0.17.

Fixes

- `Modal` moves focus into the dialog when it opens and returns it on close. With a `Drawer` open underneath, only the top one reacts to Escape and Tab.
- `Drawer` no longer leaves its content focusable while closed, and a click outside closes it once, not twice.
- `Autocomplete` stays closed until you type, lets Enter submit a form when nothing is highlighted, accepts `defaultValue`, and keeps working when you pass your own `onKeyDown` or `onBlur`.
- `Tree` can be reached with Tab, a selected node no longer paints its whole subtree, and collapsing a branch keeps focus visible.
- `Popover` is positioned correctly on first open and keeps the props you put on `PopoverContent`.
- `Tooltip` positions itself against any child, including plain function components.
- `Select` passes `required` to the native element and hides the clear button when disabled.
- `RadioGroup` no longer re-enables a `Radio` that is disabled on its own.
- `Tabs` puts only the tabs inside the tablist and supports Home and End.
- `Table` sort headers and clickable rows work from the keyboard.
- `Window` no longer throws `process is not defined` in Vite, merges a `style` you pass with its own position, and reports the clamped position from `onDragEnd`.
- `Checkbox` keeps a stable id between renders.
- `DocumentUpload` can be reached from the keyboard and ignores drops while disabled.
- `WordArt` gradients render (the CSS was invalid), and `Skeleton` accepts a numeric `height`.
- Ids come from `useId`, so server rendering no longer produces mismatched ids.
- Buttons inside components no longer submit a surrounding form.

Accessibility

- Focus rectangles show for keyboard focus only.
- Animated components respect `prefers-reduced-motion`. The `CRT` scanline sweep is slower and stops entirely under reduced motion.
- `Carousel`, `Stepper`, `Breadcrumbs`, `Menu`, `Navbar`, `ProgressBar` and `SevenSegmentDisplay` have the roles and labels their patterns call for.
- More prop types are exported, including `DrawerProps`, `TreeProps`, `StepperProps`, `ToggleButtonProps` and `TypewriterTextProps`.
