import {
	createContext,
	type ReactNode,
	useContext,
	useEffect,
	useMemo,
} from 'react';
import { setColorScheme } from '../colorScheme';
import { usePersistentState } from '../storage';
import { defaultSettings, type Settings } from './settings';

interface SettingsApi {
	settings: Settings;
	setSettings: (settings: Settings) => void;
}

const SettingsContext = createContext<SettingsApi | null>(null);

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
	const [settings, setSettings] = usePersistentState(
		'settings',
		() => defaultSettings,
	);

	useEffect(() => {
		setColorScheme(settings.colorScheme);
	}, [settings.colorScheme]);

	const value = useMemo(
		() => ({ settings, setSettings }),
		[settings, setSettings],
	);

	return (
		<SettingsContext.Provider value={value}>
			{children}
		</SettingsContext.Provider>
	);
};

export const useSettings = (): SettingsApi => {
	const value = useContext(SettingsContext);
	if (!value) throw new Error('useSettings needs a SettingsProvider');
	return value;
};
