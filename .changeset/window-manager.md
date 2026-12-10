---
'retro-react': minor
---

Add window management. `Window` gets Minimize, Maximize and Restore buttons in its title bar (`onMinimize`, `minimizable`, `maximized`, `defaultMaximized`, `onMaximizedChange`, `maximizable`), a double click on the title bar to maximize, translatable button names (`captionLabels`) and `closeOnEscape`. A maximized window fills the viewport, or its positioned ancestor with `bounds="parent"`, and returns to its old position and size when restored.

New `WindowManager`, `useWindowManager` and `ManagedWindow` track a set of windows: opening and closing by id, stacking, one active window, minimize and maximize, cascading positions, and focus moving to the window that becomes active. The state is plain data and can be controlled with `state` and `onStateChange`, for example to save it. `TaskbarWindowList` puts a `TaskbarButton` for each window in a `Taskbar`; clicking the active window's button minimizes it and clicking another restores and activates it. `windowManagerReducer` and `getActiveWindowId` are exported for apps that build the state themselves.

`Modal` gets `initialFocus`, a ref or a selector for the element to focus when it opens.
