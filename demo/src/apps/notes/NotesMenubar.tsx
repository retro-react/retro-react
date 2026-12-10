import { Menubar, MenubarMenu, MenuItem, MenuSeparator } from 'retro-react';
import { CheckMark, Shortcut } from '../../shell/menuParts';

export interface NotesCommands {
	newDocument: () => void;
	open: () => void;
	save: () => void;
	saveAs: () => void;
	exit: () => void;
	cut: () => void;
	copy: () => void;
	deleteSelection: () => void;
	selectAll: () => void;
	insertDateTime: () => void;
	toggleWrap: () => void;
	about: () => void;
}

interface NotesMenubarProps {
	commands: NotesCommands;
	wrap: boolean;
	/**
	 * Whether the window is the active one. Alt+letter reaches every Menubar
	 * on the page, so only the active window gives its menus a mnemonic.
	 */
	active: boolean;
}

export const NotesMenubar = ({ commands, wrap, active }: NotesMenubarProps) => {
	const mnemonic = (letter: string) => (active ? letter : undefined);

	return (
		<Menubar>
			<MenubarMenu label="File" mnemonic={mnemonic('F')}>
				<MenuItem onClick={commands.newDocument}>New</MenuItem>
				<MenuItem onClick={commands.open}>Open...</MenuItem>
				<MenuItem onClick={commands.save}>
					Save<Shortcut>Ctrl+S</Shortcut>
				</MenuItem>
				<MenuItem onClick={commands.saveAs}>Save As...</MenuItem>
				<MenuSeparator />
				<MenuItem onClick={commands.exit}>Exit</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="Edit" mnemonic={mnemonic('E')}>
				<MenuItem onClick={commands.cut}>Cut</MenuItem>
				<MenuItem onClick={commands.copy}>Copy</MenuItem>
				<MenuItem onClick={commands.deleteSelection}>Delete</MenuItem>
				<MenuSeparator />
				<MenuItem onClick={commands.selectAll}>Select All</MenuItem>
				<MenuItem onClick={commands.insertDateTime}>Time/Date</MenuItem>
				<MenuSeparator />
				<MenuItem onClick={commands.toggleWrap}>
					{wrap && <CheckMark />}
					Word Wrap
				</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="Help" mnemonic={mnemonic('H')}>
				<MenuItem onClick={commands.about}>About Notes</MenuItem>
			</MenubarMenu>
		</Menubar>
	);
};
