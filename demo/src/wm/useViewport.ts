import { useEffect, useState } from 'react';
import type { WindowSize as Size } from 'retro-react';

const read = (): Size => ({
	width: window.innerWidth,
	height: window.innerHeight,
});

/** The size of the browser viewport, kept up to date. */
export const useViewport = (): Size => {
	const [viewport, setViewport] = useState(read);

	useEffect(() => {
		const onResize = () => setViewport(read());
		window.addEventListener('resize', onResize);
		return () => window.removeEventListener('resize', onResize);
	}, []);

	return viewport;
};
