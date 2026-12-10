import { useEffect, useRef } from 'react';
import {
	StartMenu,
	StartMenuItem,
	StartMenuSeparator,
	Taskbar,
	TaskbarClock,
	TaskbarTray,
	TaskbarWindowList,
} from 'retro-react';
import { manifest, programs } from '../apps/manifest';
import { PowerIcon } from '../icons';
import { formatClock } from '../settings/settings';
import { useSettings } from '../settings/SettingsContext';
import {
	type AppWindowData,
	type DesktopWindow,
	useDesktop,
} from '../wm/openApp';
import { WindowTitle } from '../wm/useWindowTitle';
import { links, openLink } from './links';

export const DesktopTaskbar = ({ onShutDown }: { onShutDown: () => void }) => {
	const { openApp } = useDesktop();
	const { settings } = useSettings();
	const startMenu = useRef<HTMLDivElement>(null);

	useEffect(() => {
		// Ctrl+Escape stands in for the Start key, which the real operating
		// system keeps. Pressing the button also moves focus into the menu.
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.ctrlKey && event.key === 'Escape') {
				startMenu.current?.querySelector('button')?.click();
			}
		};
		document.addEventListener('keydown', onKeyDown);
		return () => document.removeEventListener('keydown', onKeyDown);
	}, []);

	const { settings: settingsApp, run } = manifest;

	return (
		<Taskbar position="absolute" data-testid="taskbar">
			<StartMenu ref={startMenu} banner="retro-react">
				{programs.map((app) => {
					const { name, icon: Icon } = manifest[app];
					return (
						<StartMenuItem
							key={app}
							icon={<Icon />}
							onClick={() => openApp(app)}
						>
							{name}
						</StartMenuItem>
					);
				})}
				<StartMenuSeparator />
				<StartMenuItem
					icon={<settingsApp.icon />}
					onClick={() => openApp('settings')}
				>
					Settings
				</StartMenuItem>
				<StartMenuItem icon={<run.icon />} onClick={() => openApp('run')}>
					Run...
				</StartMenuItem>
				<StartMenuSeparator />
				{links.map((link) => (
					<StartMenuItem
						key={link.url}
						icon={<link.icon />}
						onClick={() => openLink(link)}
					>
						{link.label}
					</StartMenuItem>
				))}
				<StartMenuSeparator />
				<StartMenuItem icon={<PowerIcon />} onClick={onShutDown}>
					Shut Down...
				</StartMenuItem>
			</StartMenu>
			<TaskbarWindowList<AppWindowData>
				getLabel={(win) => <WindowTitle win={win as DesktopWindow} />}
				getIcon={(win) => {
					const Icon = win.data && manifest[win.data.app]?.icon;
					return Icon && <Icon size={16} />;
				}}
			/>
			{settings.showClock && (
				<TaskbarTray>
					<TaskbarClock
						format={(date) =>
							formatClock(
								new Date(date.getTime() + settings.clockOffset),
								settings,
							)
						}
					/>
				</TaskbarTray>
			)}
		</Taskbar>
	);
};
