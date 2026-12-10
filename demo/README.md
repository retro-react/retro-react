# retro-react demo

A small desktop that runs in the browser, built only from `retro-react` components. It is the live demo linked from the main README, and it doubles as example code for an app that uses many components together.

It imports `retro-react` by name. An alias in `vite.config.mts` and `tsconfig.json` points that name at `../src/index.tsx`, so the demo always runs against the working tree.

## Running it

Use Node 24, from the repository root. The demo uses the root `node_modules` and has no dependencies of its own.

```bash
npx vite demo                        # dev server, http://localhost:5173/retro-react/demo/
npx vitest run --root demo           # tests
npx tsc --noEmit -p demo/tsconfig.json
npx eslint demo
npx vite build demo                  # writes docs-build/demo
```

The build is served from `/retro-react/demo/` on GitHub Pages, next to the Storybook docs. Change `base` in `vite.config.mts` if it moves.

## What is in it

- A desktop with icons, a taskbar, a Start menu and a clock.
- Files: a file manager over an in-memory folder tree, with a menu bar, toolbar, tree, list in three views, context menu, rename, delete and a properties dialog.
- Notes: a text editor that opens and saves documents in that file system.
- Calculator.
- Settings: a property sheet for the desktop colour, icon spacing, clock format and the desktop's date and time.
- Run and Shut Down dialogs in the Start menu.

Open windows, files and settings are kept in `localStorage`. Shut Down has an option that erases them.

## Layout

```
src/
  main.tsx, App.tsx    entry point and the three providers
  storage.ts           usePersistentState, a useState backed by localStorage
  colorScheme.ts       extension point for a colour-scheme picker
  icons.tsx            pixel icons as inline SVG
  wm/                  window manager
    windowManager.ts     pure reducer: open, close, focus, minimize, move, resize
    AppWindow.tsx        the library's Window wired to that state
  fs/                  in-memory file system
    fileSystem.ts        pure functions over a flat map of nodes
    seed.ts              the files a new visitor starts with
  settings/            settings values, defaults and the clock format
  shell/               desktop, taskbar, Start menu, Shut Down and About dialogs
  apps/
    manifest.ts          name, icon and window size of each app
    registry.ts          the component for each app
    files/ notes/ calculator/ settings/ run/
  __tests__/           reducer, file system, calculator and desktop tests
```

Each app is a component that receives the window it runs in and renders an `AppWindow`. To add one, give it an entry in `manifest.ts` and `registry.ts`.

State lives in three contexts: `WindowManagerProvider`, `FileSystemProvider` and `SettingsProvider`. The logic behind the first two is plain functions with no React in them, which is what the tests cover.

## Adding colour schemes

`src/colorScheme.ts` is the only file to change. Add names to `colorSchemes` and make `setColorScheme` apply them. The Appearance tab of Settings lists the names, stores the choice and calls the setter when the user applies it and when the page loads.

## Working around the library

A few places adapt to how a component behaves today. Each has a comment at the spot:

- `shell/useFocusOnOpen.ts`: `Modal` focuses its close button first.
- `apps/files/FolderTree.tsx`: `Tree` identifies nodes by label and draws childless nodes as documents.
- `apps/files/Files.tsx`: `ListView` does not select on right click.
- `apps/files/FilesMenubar.tsx` and `apps/notes/NotesMenubar.tsx`: `Menubar` mnemonics are global, so only the active window sets them.
- `wm/AppWindow.tsx`: `Window` closes on Escape, which app windows opt out of.
