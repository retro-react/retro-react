import { addons } from 'storybook/manager-api';
import theme from './theme';

addons.setConfig({
	theme,
});

// Storybook titles every tab "<group> / <page> - <entry> ⋅ Storybook" and
// offers no option to change it. Rewrite it to "<page> - <entry> · retro-react"
// whenever it changes.
const SUFFIX = / ⋅ Storybook$/;

const retitle = () => {
	const current = document.title;
	if (current === 'Storybook' || /^storybook - Storybook$/i.test(current)) {
		document.title = 'retro-react';
		return;
	}
	if (!SUFFIX.test(current)) return;
	const path = current.replace(SUFFIX, '');
	const slash = path.lastIndexOf(' / ');
	const last = slash === -1 ? path : path.slice(slash + 3);
	const cut = last.indexOf(' - ');
	const page = cut === -1 ? last : last.slice(0, cut);
	const entry = cut === -1 ? '' : last.slice(cut + 3);
	const label = !entry || entry === page ? page : `${page} - ${entry}`;
	document.title = `${label} · retro-react`;
};

retitle();
new MutationObserver(retitle).observe(document.head, {
	subtree: true,
	childList: true,
	characterData: true,
});
