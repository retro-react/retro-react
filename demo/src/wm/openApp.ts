import { type AppId, manifest } from '../apps/manifest';
import type { WindowAction } from './windowManager';

/** The action that opens an app with the geometry from its manifest entry. */
export const openApp = (app: AppId, target?: string): WindowAction => {
	const { chrome, width, height } = manifest[app];
	return {
		type: 'open',
		app,
		target,
		size: height === undefined ? undefined : { width, height },
		singleInstance: chrome === 'dialog',
	};
};
