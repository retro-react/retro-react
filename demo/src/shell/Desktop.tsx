import { useState } from 'react';
import {
	ContextMenu,
	DesktopIcon,
	MenuItem,
	MenuSeparator,
	styled,
} from 'retro-react';
import { type AppId, manifest, programs } from '../apps/manifest';
import { registry } from '../apps/registry';
import { resolvePath } from '../fs/fileSystem';
import { useFileSystem } from '../fs/FileSystemContext';
import { README_PATH } from '../fs/seed';
import { ComputerIcon, DocumentIcon, ShortcutIcon } from '../icons';
import { useSettings } from '../settings/SettingsContext';
import { TASKBAR_HEIGHT } from '../wm/AppWindow';
import { type DesktopWindow, useDesktop } from '../wm/openApp';
import { AboutDialog } from './AboutDialog';
import { DesktopTaskbar } from './DesktopTaskbar';
import { links, openLink } from './links';
import { PowerOff } from './PowerOff';
import { ShutDownDialog } from './ShutDownDialog';

const Screen = styled.div`
	position: fixed;
	inset: 0;
	overflow: hidden;
`;

// Windows are children of this element and cannot be dragged out of it.
const WorkArea = styled.div`
	position: absolute;
	inset: 0 0 ${TASKBAR_HEIGHT}px 0;
`;

const Icons = styled.div`
	display: flex;
	flex-direction: column;
	flex-wrap: wrap;
	align-content: flex-start;
	box-sizing: border-box;
	height: 100%;
	padding: 12px 8px;
`;

const desktopIcons: AppId[] = [...programs, 'settings'];

export const Desktop = () => {
	const { state, openApp } = useDesktop();
	const { settings } = useSettings();
	const { fs } = useFileSystem();
	const [dialog, setDialog] = useState<'about' | 'shutDown' | null>(null);
	const [poweredOff, setPoweredOff] = useState(false);

	if (poweredOff) return <PowerOff onStart={() => setPoweredOff(false)} />;

	const readme = resolvePath(fs, README_PATH);
	const closeDialog = () => setDialog(null);

	return (
		<Screen style={{ background: settings.background }}>
			<WorkArea>
				<ContextMenu
					menuLabel="Desktop"
					sx={{ position: 'absolute', inset: 0 }}
					menu={
						<>
							<MenuItem onClick={() => openApp('settings')}>Settings</MenuItem>
							<MenuItem onClick={() => openApp('run')}>Run...</MenuItem>
							<MenuSeparator />
							<MenuItem onClick={() => setDialog('about')}>
								About this desktop
							</MenuItem>
						</>
					}
				>
					<Icons style={{ gap: settings.iconSpacing }}>
						{desktopIcons.map((app) => {
							const { name, icon: Icon } = manifest[app];
							return (
								<DesktopIcon
									key={app}
									icon={<Icon />}
									label={name}
									onOpen={() => openApp(app)}
								/>
							);
						})}
						{readme && (
							<DesktopIcon
								icon={<DocumentIcon />}
								label={readme.name}
								onOpen={() => openApp('notes', readme.id)}
							/>
						)}
						{links.map((link) => (
							<DesktopIcon
								key={link.url}
								icon={<ShortcutIcon icon={link.icon} />}
								label={link.label}
								title={link.url}
								onOpen={() => openLink(link)}
							/>
						))}
					</Icons>
				</ContextMenu>

				{state.windows.map((win) => {
					// Skips a stored window from an older version of the demo.
					if (!win.data || !(win.data.app in registry)) return null;
					const App = registry[win.data.app];
					return <App key={win.id} win={win as DesktopWindow} />;
				})}
			</WorkArea>

			<DesktopTaskbar onShutDown={() => setDialog('shutDown')} />

			<AboutDialog
				open={dialog === 'about'}
				onClose={closeDialog}
				name="The desktop"
				icon={ComputerIcon}
			/>
			<ShutDownDialog
				open={dialog === 'shutDown'}
				onClose={closeDialog}
				onShutDown={() => setPoweredOff(true)}
			/>
		</Screen>
	);
};
