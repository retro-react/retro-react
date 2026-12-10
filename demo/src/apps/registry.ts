import type { ComponentType } from 'react';
import type { AppProps } from '../wm/AppWindow';
import { Calculator } from './calculator/Calculator';
import { Files } from './files/Files';
import type { AppId } from './manifest';
import { Notes } from './notes/Notes';
import { Run } from './run/Run';
import { Settings } from './settings/Settings';

/** The component that draws each app's window. */
export const registry: Record<AppId, ComponentType<AppProps>> = {
	files: Files,
	notes: Notes,
	calculator: Calculator,
	settings: Settings,
	run: Run,
};
