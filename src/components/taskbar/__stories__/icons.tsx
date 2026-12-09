// Pixel icons for the stories, drawn on a 16px grid so they stay crisp at
// 16px and 32px. They are fixtures, not part of the library.
interface IconProps {
	size?: number;
}

const Pixels = ({
	size = 32,
	children,
}: IconProps & { children: React.ReactNode }) => (
	<svg
		width={size}
		height={size}
		viewBox="0 0 16 16"
		shapeRendering="crispEdges"
		aria-hidden="true"
	>
		{children}
	</svg>
);

export const ComputerIcon = ({
	size,
	screen = '#00a8a8',
}: IconProps & { screen?: string }) => (
	<Pixels size={size}>
		<path fill="#000" d="M1 1h14v10H1zM2 12h12v3H2z" />
		<path fill="#c0c0c0" d="M2 2h12v8H2zM3 13h10v1H3z" />
		<path fill="#fff" d="M2 2h12v1H2zM2 2h1v8H2z" />
		<path fill="#000" d="M3 3h10v6H3z" />
		<path fill={screen} d="M4 4h8v4H4z" />
		<path fill="#fff" d="M5 5h3v1H5z" />
		<path fill="#808080" d="M5 11h6v1H5z" />
		<path fill="#00aa00" d="M11 13h1v1h-1z" />
	</Pixels>
);

export const FolderIcon = ({ size }: IconProps) => (
	<Pixels size={size}>
		<path fill="#000" d="M1 2h6v2H1zM1 3h14v11H1z" />
		<path fill="#ffe680" d="M2 3h4v1H2zM2 4h12v1H2z" />
		<path fill="#e8b800" d="M2 5h12v8H2z" />
		<path fill="#a07800" d="M2 12h12v1H2zM13 5h1v8h-1z" />
	</Pixels>
);

export const DocumentIcon = ({ size }: IconProps) => (
	<Pixels size={size}>
		<path fill="#000" d="M3 1h10v14H3z" />
		<path fill="#fff" d="M4 2h8v12H4z" />
		<path fill="#000080" d="M5 4h6v1H5zM5 6h6v1H5zM5 8h6v1H5z" />
		<path fill="#808080" d="M5 10h4v1H5z" />
	</Pixels>
);

export const NotepadIcon = ({ size }: IconProps) => (
	<Pixels size={size}>
		<path fill="#000" d="M3 1h10v14H3z" />
		<path fill="#fff" d="M4 2h8v12H4z" />
		<path fill="#00a8a8" d="M4 2h8v2H4z" />
		<path fill="#000" d="M5 1h1v2H5zM8 1h1v2H8zM11 1h1v2h-1z" />
		<path fill="#808080" d="M5 6h6v1H5zM5 8h6v1H5zM5 10h6v1H5zM5 12h3v1H5z" />
	</Pixels>
);

export const BinIcon = ({ size }: IconProps) => (
	<Pixels size={size}>
		<path fill="#000" d="M6 1h4v1H6zM2 2h12v2H2zM3 4h10v11H3z" />
		<path fill="#c0c0c0" d="M3 2h10v1H3zM4 4h8v10H4z" />
		<path fill="#fff" d="M4 4h1v10H4z" />
		<path fill="#808080" d="M6 6h1v7H6zM9 6h1v7H9zM11 4h1v10h-1z" />
	</Pixels>
);

export const SettingsIcon = ({ size }: IconProps) => (
	<Pixels size={size}>
		<path fill="#000" d="M1 2h14v12H1z" />
		<path fill="#c0c0c0" d="M2 3h12v10H2z" />
		<path fill="#808080" d="M4 4h1v8H4zM8 4h1v8H8zM12 4h1v8h-1z" />
		<path fill="#000080" d="M3 6h3v2H3z" />
		<path fill="#aa0000" d="M7 9h3v2H7z" />
		<path fill="#00aa00" d="M11 5h3v2h-3z" />
	</Pixels>
);

export const FindIcon = ({ size }: IconProps) => (
	<Pixels size={size}>
		<path fill="#c0ffff" d="M4 3h5v6H4zM3 4h7v4H3z" />
		<path fill="#fff" d="M4 4h2v1H4zM4 5h1v1H4z" />
		<path
			fill="#000"
			d="M4 2h5v1H4zM3 3h1v1H3zM9 3h1v1H9zM2 4h1v4H2zM10 4h1v4h-1zM3 8h1v1H3zM9 8h1v1H9zM4 9h5v1H4z"
		/>
		<path fill="#a07800" d="M10 9h2v2h-2zM11 10h2v2h-2zM12 11h2v2h-2z" />
		<path fill="#000" d="M13 12h2v2h-2z" />
	</Pixels>
);

export const HelpIcon = ({ size }: IconProps) => (
	<Pixels size={size}>
		<path fill="#000" d="M2 1h12v14H2z" />
		<path fill="#800080" d="M3 2h10v11H3z" />
		<path fill="#fff" d="M4 13h9v1H4z" />
		<path
			fill="#ffff55"
			d="M6 4h4v1H6zM5 5h2v1H5zM9 5h2v2H9zM8 7h2v1H8zM7 8h2v1H7zM7 10h2v2H7z"
		/>
	</Pixels>
);

export const RunIcon = ({ size }: IconProps) => (
	<Pixels size={size}>
		<path fill="#000" d="M1 2h14v12H1z" />
		<path fill="#fff" d="M2 5h12v8H2z" />
		<path fill="#000080" d="M2 3h12v2H2z" />
		<path fill="#c0c0c0" d="M12 3h1v1h-1z" />
		<path fill="#000" d="M4 7h1v1H4zM5 8h1v1H5zM4 9h1v1H4zM7 10h4v1H7z" />
	</Pixels>
);
