import {
	createFile,
	createFolder,
	emptyFileSystem,
	type FileSystem,
	ROOT_ID,
} from './fileSystem';

type SeedEntry = { name: string } & (
	{ content: string } | { children: SeedEntry[] }
);

/** Where the "Read me" shortcut on the desktop points. */
export const README_PATH = 'C:\\Documents\\Read me.txt';

const README = `Welcome.

Everything on this screen is a component from retro-react: the windows,
the taskbar, the menus, the dialogs and this text box.

Things to try:

  - Drag a window by its title bar. Resize it from the corner.
  - Open Files and right-click something.
  - Change the desktop colour in Settings.
  - Do a sum in Calculator. Check it by hand if you like.
  - Press Tab. Everything works from the keyboard.

Your changes are kept when you reload the page. To start again,
choose Shut Down from the Start menu.

To use the components in your own project:

  npm install retro-react

The shortcuts on the desktop and in the Start menu open the package
on npm, the source code on GitHub and the documentation.
`;

const SEED: SeedEntry[] = [
	{
		name: 'Documents',
		children: [
			{ name: 'Read me.txt', content: README },
			{
				name: 'Shopping list.txt',
				content: 'Floppy disks (box of 10)\nMouse mat\nCoffee\nMore coffee\n',
			},
			{
				name: 'Letters',
				children: [
					{
						name: 'To the landlord.txt',
						content:
							'Dear Sir,\n\nThe radiator in the hall is making the noise again.\n\nYours faithfully,\nFlat 3\n',
					},
				],
			},
		],
	},
	{
		name: 'Projects',
		children: [
			{
				name: 'Home page',
				children: [
					{
						name: 'Ideas.txt',
						content:
							'1. A visitor counter.\n2. An "under construction" sign.\n3. Finish it this time.\n',
					},
					{
						name: 'Guestbook.txt',
						content: 'Nobody has signed the guestbook yet.\n',
					},
				],
			},
		],
	},
	{
		name: 'System',
		children: [
			{
				name: 'Startup.log',
				content:
					'Checking memory... OK\nLoading desktop... OK\nLooking busy... OK\n',
			},
			{
				name: 'Settings.ini',
				content: '[desktop]\ncolour=teal\noptimism=cautious\n',
			},
		],
	},
	{
		name: 'Unsorted',
		children: [],
	},
];

const add = (
	fs: FileSystem,
	parentId: string,
	entry: SeedEntry,
	now: number,
): FileSystem => {
	const result =
		'content' in entry
			? createFile(fs, parentId, entry.name, entry.content, now)
			: createFolder(fs, parentId, entry.name, now);
	if (!result.ok) throw new Error(result.error);
	if ('content' in entry) return result.fs;
	return entry.children.reduce(
		(next, child) => add(next, result.id, child, now),
		result.fs,
	);
};

/** The files a new visitor starts with. */
export const seedFileSystem = (now: number): FileSystem =>
	SEED.reduce(
		(fs, entry) => add(fs, ROOT_ID, entry, now),
		emptyFileSystem(now),
	);
