import { BookIcon, CodeIcon, type Icon, PackageIcon } from '../icons';

export interface Link {
	label: string;
	url: string;
	icon: Icon;
}

/** Shortcuts to the project's pages, on the desktop and in the Start menu. */
export const links: Link[] = [
	{
		label: 'retro-react on npm',
		url: 'https://www.npmjs.com/package/retro-react',
		icon: PackageIcon,
	},
	{
		label: 'GitHub',
		url: 'https://github.com/retro-react/retro-react',
		icon: CodeIcon,
	},
	{
		label: 'Documentation',
		url: 'https://retro-react.github.io/retro-react/',
		icon: BookIcon,
	},
];

/** Opens a link in a new tab that cannot reach back to this page. */
export const openLink = (link: Link) => {
	window.open(link.url, '_blank', 'noopener,noreferrer');
};
