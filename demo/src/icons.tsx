// Pixel icons drawn on a 16px grid, so they stay crisp at 16px and 32px.
import type { ReactNode } from 'react';

export interface IconProps {
	size?: number;
}

export type Icon = (props: IconProps) => ReactNode;

const Pixels = ({
	size = 32,
	children,
}: IconProps & { children: ReactNode }) => (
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

export const ComputerIcon = ({ size }: IconProps) => (
	<Pixels size={size}>
		<path fill="#000" d="M1 1h14v10H1zM2 12h12v3H2z" />
		<path fill="#c0c0c0" d="M2 2h12v8H2zM3 13h10v1H3z" />
		<path fill="#fff" d="M2 2h12v1H2zM2 2h1v8H2z" />
		<path fill="#000" d="M3 3h10v6H3z" />
		<path fill="#00a8a8" d="M4 4h8v4H4z" />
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

export const NotesIcon = ({ size }: IconProps) => (
	<Pixels size={size}>
		<path fill="#000" d="M3 1h10v14H3z" />
		<path fill="#fff" d="M4 2h8v12H4z" />
		<path fill="#00a8a8" d="M4 2h8v2H4z" />
		<path fill="#000" d="M5 1h1v2H5zM8 1h1v2H8zM11 1h1v2h-1z" />
		<path fill="#808080" d="M5 6h6v1H5zM5 8h6v1H5zM5 10h6v1H5zM5 12h3v1H5z" />
	</Pixels>
);

export const CalculatorIcon = ({ size }: IconProps) => (
	<Pixels size={size}>
		<path fill="#000" d="M2 1h12v14H2z" />
		<path fill="#c0c0c0" d="M3 2h10v12H3z" />
		<path fill="#fff" d="M3 2h10v1H3zM3 2h1v12H3z" />
		<path fill="#003c00" d="M4 3h8v3H4z" />
		<path fill="#55ff55" d="M9 4h2v1H9z" />
		<path
			fill="#000080"
			d="M4 7h2v2H4zM7 7h2v2H7zM4 10h2v1H4zM7 10h2v1H7zM4 12h2v1H4zM7 12h2v1H7z"
		/>
		<path fill="#aa0000" d="M10 7h2v2h-2zM10 10h2v3h-2z" />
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

export const RunIcon = ({ size }: IconProps) => (
	<Pixels size={size}>
		<path fill="#000" d="M1 2h14v12H1z" />
		<path fill="#fff" d="M2 5h12v8H2z" />
		<path fill="#000080" d="M2 3h12v2H2z" />
		<path fill="#c0c0c0" d="M12 3h1v1h-1z" />
		<path fill="#000" d="M4 7h1v1H4zM5 8h1v1H5zM4 9h1v1H4zM7 10h4v1H7z" />
	</Pixels>
);

export const BookIcon = ({ size }: IconProps) => (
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

export const PowerIcon = ({ size }: IconProps) => (
	<Pixels size={size}>
		<path fill="#000" d="M1 1h14v10H1zM2 12h12v3H2z" />
		<path fill="#c0c0c0" d="M2 2h12v8H2zM3 13h10v1H3z" />
		<path fill="#fff" d="M2 2h12v1H2zM2 2h1v8H2z" />
		<path fill="#000" d="M3 3h10v6H3z" />
		<path fill="#808080" d="M5 11h6v1H5z" />
		<path fill="#aa0000" d="M11 13h1v1h-1z" />
	</Pixels>
);

export const UpIcon = ({ size }: IconProps) => (
	<Pixels size={size}>
		<path fill="#000" d="M1 3h6v2H1zM1 4h14v10H1z" />
		<path fill="#e8b800" d="M2 4h4v1H2zM2 5h12v8H2z" />
		<path
			fill="#000"
			d="M7 6h1v1H7zM6 7h3v1H6zM5 8h5v1H5zM7 9h1v2H7zM7 11h4v1H7z"
		/>
	</Pixels>
);

export const NewFolderIcon = ({ size }: IconProps) => (
	<Pixels size={size}>
		<path fill="#000" d="M1 4h6v2H1zM1 5h13v10H1z" />
		<path fill="#ffe680" d="M2 5h4v1H2zM2 6h11v1H2z" />
		<path fill="#e8b800" d="M2 7h11v7H2z" />
		<path fill="#aa0000" d="M12 0h1v5h-1zM10 2h5v1h-5z" />
		<path
			fill="#fff"
			d="M11 1h1v1h-1zM13 1h1v1h-1zM11 3h1v1h-1zM13 3h1v1h-1z"
		/>
	</Pixels>
);

export const DeleteIcon = ({ size }: IconProps) => (
	<Pixels size={size}>
		<path
			fill="#aa0000"
			d="M3 3h2v1H3zM11 3h2v1h-2zM4 4h2v1H4zM10 4h2v1h-2zM5 5h2v1H5zM9 5h2v1H9zM6 6h4v1H6zM7 7h2v2H7zM6 9h4v1H6zM5 10h2v1H5zM9 10h2v1H9zM4 11h2v1H4zM10 11h2v1h-2zM3 12h2v1H3zM11 12h2v1h-2z"
		/>
	</Pixels>
);

export const RenameIcon = ({ size }: IconProps) => (
	<Pixels size={size}>
		<path fill="#000" d="M1 5h10v6H1z" />
		<path fill="#fff" d="M2 6h8v4H2z" />
		<path fill="#000080" d="M3 7h3v2H3z" />
		<path fill="#000" d="M11 3h4v1h-4zM13 4h1v8h-1zM11 12h4v1h-4z" />
	</Pixels>
);

export const PropertiesIcon = ({ size }: IconProps) => (
	<Pixels size={size}>
		<path fill="#000" d="M2 1h12v14H2z" />
		<path fill="#fff" d="M3 2h10v12H3z" />
		<path fill="#aa0000" d="M4 4h2v2H4zM4 7h2v2H4zM4 10h2v2H4z" />
		<path fill="#808080" d="M7 5h5v1H7zM7 8h5v1H7zM7 11h5v1H7z" />
	</Pixels>
);

export const IconsViewIcon = ({ size }: IconProps) => (
	<Pixels size={size}>
		<path fill="#000080" d="M2 2h5v4H2zM9 2h5v4H9zM2 9h5v4H2zM9 9h5v4H9z" />
		<path fill="#000" d="M2 7h5v1H2zM9 7h5v1H9zM2 14h5v1H2zM9 14h5v1H9z" />
	</Pixels>
);

export const ListViewIcon = ({ size }: IconProps) => (
	<Pixels size={size}>
		<path
			fill="#000080"
			d="M2 2h2v2H2zM9 2h2v2H9zM2 6h2v2H2zM9 6h2v2H9zM2 10h2v2H2zM9 10h2v2H9z"
		/>
		<path
			fill="#000"
			d="M5 3h3v1H5zM12 3h3v1h-3zM5 7h3v1H5zM12 7h3v1h-3zM5 11h3v1H5zM12 11h3v1h-3z"
		/>
	</Pixels>
);

export const DetailsViewIcon = ({ size }: IconProps) => (
	<Pixels size={size}>
		<path fill="#000080" d="M1 3h2v2H1zM1 7h2v2H1zM1 11h2v2H1z" />
		<path
			fill="#000"
			d="M4 4h4v1H4zM9 4h3v1H9zM13 4h2v1h-2zM4 8h4v1H4zM9 8h3v1H9zM13 8h2v1h-2zM4 12h4v1H4zM9 12h3v1H9zM13 12h2v1h-2z"
		/>
	</Pixels>
);

export const PackageIcon = ({ size }: IconProps) => (
	<Pixels size={size}>
		<path fill="#000" d="M3 1h10v1H3zM2 2h12v3H2zM1 5h14v10H1z" />
		<path fill="#e0a860" d="M4 2h8v1H4zM3 3h10v2H3z" />
		<path fill="#c08040" d="M2 6h12v8H2z" />
		<path fill="#804000" d="M7 3h2v2H7zM2 6h12v1H2z" />
		<path fill="#f0e0b0" d="M7 6h2v8H7z" />
		<path fill="#fff" d="M3 9h3v3H3z" />
		<path fill="#000" d="M4 10h1v1H4z" />
	</Pixels>
);

export const CodeIcon = ({ size }: IconProps) => (
	<Pixels size={size}>
		<path fill="#000" d="M1 2h14v12H1z" />
		<path fill="#fff" d="M2 5h12v8H2z" />
		<path fill="#000080" d="M2 3h12v2H2z" />
		<path fill="#c0c0c0" d="M12 3h1v1h-1z" />
		<path
			fill="#008000"
			d="M5 7h1v1H5zM4 8h1v1H4zM3 9h1v1H3zM4 10h1v1H4zM5 11h1v1H5zM10 7h1v1h-1zM11 8h1v1h-1zM12 9h1v1h-1zM11 10h1v1h-1zM10 11h1v1h-1z"
		/>
		<path fill="#000" d="M8 7h1v2H8zM7 9h1v3H7z" />
	</Pixels>
);

/**
 * The arrow in the bottom-left corner that marks a shortcut, drawn over an
 * icon.
 */
export const ShortcutIcon = ({
	icon: Base,
	size = 32,
}: IconProps & { icon: Icon }) => (
	<span
		style={{
			position: 'relative',
			display: 'inline-block',
			width: size,
			height: size,
		}}
	>
		<Base size={size} />
		<span style={{ position: 'absolute', left: 0, top: 0 }}>
			<Pixels size={size}>
				<path fill="#000" d="M0 8h8v8H0z" />
				<path fill="#fff" d="M1 9h6v6H1z" />
				<path
					fill="#000"
					d="M3 9h4v1H3zM4 10h3v1H4zM3 11h4v1H3zM2 12h3v1H2zM6 12h1v1H6zM1 13h3v1H1zM1 14h2v1H1z"
				/>
			</Pixels>
		</span>
	</span>
);
