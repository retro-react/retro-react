import {
	CalculatorIcon,
	FolderIcon,
	type Icon,
	NotesIcon,
	RunIcon,
	SettingsIcon,
} from '../icons';

export type AppId = 'files' | 'notes' | 'calculator' | 'settings' | 'run';

export interface AppManifest {
	name: string;
	icon: Icon;
	/**
	 * - app: resizable, content runs edge to edge, Escape does not close it
	 * - dialog: fixed size, padded content, one instance, Escape closes it
	 */
	chrome: 'app' | 'dialog';
	width: number;
	/** Starting height of an `app` window. A dialog is as tall as its content. */
	height?: number;
	/** Has a Minimize button in its title bar. */
	minimizable: boolean;
}

export const manifest: Record<AppId, AppManifest> = {
	files: {
		name: 'Files',
		icon: FolderIcon,
		chrome: 'app',
		width: 620,
		height: 400,
		minimizable: true,
	},
	notes: {
		name: 'Notes',
		icon: NotesIcon,
		chrome: 'app',
		width: 440,
		height: 340,
		minimizable: true,
	},
	calculator: {
		name: 'Calculator',
		icon: CalculatorIcon,
		chrome: 'dialog',
		width: 232,
		minimizable: true,
	},
	settings: {
		name: 'Settings',
		icon: SettingsIcon,
		chrome: 'dialog',
		width: 440,
		minimizable: false,
	},
	run: {
		name: 'Run',
		icon: RunIcon,
		chrome: 'dialog',
		width: 340,
		minimizable: false,
	},
};

/** Apps listed on the desktop and at the top of the Start menu. */
export const programs: AppId[] = ['files', 'notes', 'calculator'];
