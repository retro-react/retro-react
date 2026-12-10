import { currentColorScheme } from '../colorScheme';

export interface Settings {
	/** Desktop background, a CSS colour. */
	background: string;
	/** Gap between desktop icons in pixels. */
	iconSpacing: number;
	/** Name of a scheme from `colorScheme.ts`. */
	colorScheme: string;
	showClock: boolean;
	clockFormat: '12' | '24';
	/** Shows the date next to the time on the taskbar. */
	showDate: boolean;
	/**
	 * Milliseconds added to the real clock. Setting the date and time in
	 * Settings changes this, not the computer's clock.
	 */
	clockOffset: number;
}

export const defaultSettings: Settings = {
	background: '#008080',
	iconSpacing: 16,
	colorScheme: currentColorScheme(),
	showClock: true,
	clockFormat: '12',
	showDate: false,
	clockOffset: 0,
};

export const backgrounds: { name: string; value: string }[] = [
	{ name: 'Teal', value: '#008080' },
	{ name: 'Navy', value: '#000080' },
	{ name: 'Forest', value: '#005c2e' },
	{ name: 'Plum', value: '#5c2a55' },
	{ name: 'Slate', value: '#3a4a5c' },
	{ name: 'Brick', value: '#80302a' },
	{ name: 'Black', value: '#000000' },
];

/** The time, and the date if asked for, as the taskbar shows it. */
export const formatClock = (date: Date, settings: Settings): string => {
	const time = date.toLocaleTimeString([], {
		hour: settings.clockFormat === '24' ? '2-digit' : 'numeric',
		minute: '2-digit',
		hour12: settings.clockFormat === '12',
	});
	if (!settings.showDate) return time;
	const day = date.toLocaleDateString([], { day: 'numeric', month: 'short' });
	return `${day}  ${time}`;
};

/**
 * The clock offset after the user picks a day in Settings. `now` is the real
 * time. The time of day the desktop clock shows stays the same.
 */
export const offsetForDay = (
	offset: number,
	now: number,
	day: Date,
): number => {
	const shown = new Date(now + offset);
	shown.setFullYear(day.getFullYear(), day.getMonth(), day.getDate());
	return shown.getTime() - now;
};

/** The clock offset after the user sets the hour and minute in Settings. */
export const offsetForTime = (
	offset: number,
	now: number,
	hours: number,
	minutes: number,
): number => {
	const shown = new Date(now + offset);
	shown.setHours(hours, minutes);
	return shown.getTime() - now;
};
