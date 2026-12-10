import {
	type ListViewMode,
	Toolbar,
	ToolbarButton,
	ToolbarSeparator,
} from 'retro-react';
import {
	DeleteIcon,
	DetailsViewIcon,
	type Icon,
	IconsViewIcon,
	ListViewIcon,
	NewFolderIcon,
	PropertiesIcon,
	RenameIcon,
	UpIcon,
} from '../../icons';
import { type FilesCommands, views } from './commands';

const viewIcons: Record<ListViewMode, Icon> = {
	icons: IconsViewIcon,
	list: ListViewIcon,
	details: DetailsViewIcon,
};

interface FilesToolbarProps {
	commands: FilesCommands;
	view: ListViewMode;
}

export const FilesToolbar = ({ commands, view }: FilesToolbarProps) => {
	const button = (name: string, Icon: Icon, command?: () => void) => (
		<ToolbarButton
			aria-label={name}
			title={name}
			disabled={!command}
			onClick={command}
		>
			<Icon size={16} />
		</ToolbarButton>
	);

	return (
		<Toolbar aria-label="Files" size="small">
			{button('Up One Level', UpIcon, commands.up)}
			<ToolbarSeparator />
			{button('New Folder', NewFolderIcon, commands.newFolder)}
			{button('Rename', RenameIcon, commands.rename)}
			{button('Delete', DeleteIcon, commands.remove)}
			{button('Properties', PropertiesIcon, commands.properties)}
			<ToolbarSeparator />
			{views.map(({ view: option, name }) => {
				const Icon = viewIcons[option];
				return (
					<ToolbarButton
						key={option}
						aria-label={name}
						title={name}
						active={option === view}
						onClick={() => commands.setView(option)}
					>
						<Icon size={16} />
					</ToolbarButton>
				);
			})}
		</Toolbar>
	);
};
