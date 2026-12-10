import {
	type ListViewMode,
	Menubar,
	MenubarMenu,
	MenuItem,
	MenuSeparator,
} from 'retro-react';
import { CheckMark, Shortcut } from '../../shell/menuParts';
import { type FilesCommands, views } from './commands';

interface FilesMenubarProps {
	commands: FilesCommands;
	view: ListViewMode;
	/**
	 * Whether the window is the active one. Alt+letter reaches every Menubar
	 * on the page, so only the active window gives its menus a mnemonic.
	 */
	active: boolean;
}

export const FilesMenubar = ({ commands, view, active }: FilesMenubarProps) => {
	const mnemonic = (letter: string) => (active ? letter : undefined);

	return (
		<Menubar>
			<MenubarMenu label="File" mnemonic={mnemonic('F')}>
				<MenuItem onClick={commands.newFolder}>New Folder</MenuItem>
				<MenuItem onClick={commands.newDocument}>New Text Document</MenuItem>
				<MenuSeparator />
				<MenuItem disabled={!commands.open} onClick={commands.open}>
					Open<Shortcut>Enter</Shortcut>
				</MenuItem>
				<MenuItem disabled={!commands.rename} onClick={commands.rename}>
					Rename<Shortcut>F2</Shortcut>
				</MenuItem>
				<MenuItem disabled={!commands.remove} onClick={commands.remove}>
					Delete<Shortcut>Del</Shortcut>
				</MenuItem>
				<MenuItem onClick={commands.properties}>Properties</MenuItem>
				<MenuSeparator />
				<MenuItem onClick={commands.close}>Close</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="View" mnemonic={mnemonic('V')}>
				{views.map(({ view: option, name }) => (
					<MenuItem key={option} onClick={() => commands.setView(option)}>
						{option === view && <CheckMark />}
						{name}
					</MenuItem>
				))}
			</MenubarMenu>
			<MenubarMenu label="Go" mnemonic={mnemonic('G')}>
				<MenuItem disabled={!commands.up} onClick={commands.up}>
					Up One Level<Shortcut>Backspace</Shortcut>
				</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="Help" mnemonic={mnemonic('H')}>
				<MenuItem onClick={commands.about}>About Files</MenuItem>
			</MenubarMenu>
		</Menubar>
	);
};
