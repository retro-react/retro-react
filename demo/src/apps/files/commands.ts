import type { ListViewMode } from 'retro-react';

/**
 * What the menu bar, the toolbar and the context menu of Files can do. A
 * command that does not apply right now is `undefined`, and its menu item or
 * button is disabled.
 */
export interface FilesCommands {
	/** Not at the top folder. */
	up?: () => void;
	newFolder: () => void;
	newDocument: () => void;
	/** These three need a selected item. */
	open?: () => void;
	rename?: () => void;
	remove?: () => void;
	/** Of the selected item, or of the folder when nothing is selected. */
	properties: () => void;
	setView: (view: ListViewMode) => void;
	close: () => void;
	about: () => void;
}

export const views: { view: ListViewMode; name: string }[] = [
	{ view: 'icons', name: 'Large Icons' },
	{ view: 'list', name: 'List' },
	{ view: 'details', name: 'Details' },
];
