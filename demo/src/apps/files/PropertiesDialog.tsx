import { useRef } from 'react';
import { Button, Modal, styled, Tab, TabContent, Tabs } from 'retro-react';
import {
	descendantsOf,
	type FsNode,
	pathOf,
	sizeOf,
} from '../../fs/fileSystem';
import { useFileSystem } from '../../fs/FileSystemContext';
import { formatModified, formatSize, typeOf } from '../../fs/format';
import { DocumentIcon, FolderIcon } from '../../icons';

const Heading = styled.div`
	display: flex;
	align-items: center;
	gap: 12px;
	padding-bottom: 10px;
	margin-bottom: 10px;
	border-bottom: 1px solid #808080;
	box-shadow: 0 1px 0 #fff;
`;

const Facts = styled.dl`
	display: grid;
	grid-template-columns: 76px 1fr;
	gap: 6px 8px;
	margin: 0;

	dd {
		margin: 0;
		overflow-wrap: anywhere;
	}
`;

const Footer = styled.div`
	display: flex;
	justify-content: flex-end;
	margin-top: 8px;
`;

type Fact = [label: string, value: string];

const FactList = ({ facts }: { facts: Fact[] }) => (
	<Facts>
		{facts.map(([label, value]) => (
			<div key={label} style={{ display: 'contents' }}>
				<dt>{label}:</dt>
				<dd>{value}</dd>
			</div>
		))}
	</Facts>
);

const count = (n: number, noun: string) => `${n} ${noun}${n === 1 ? '' : 's'}`;

const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

interface PropertiesDialogProps {
	node: FsNode;
	onClose: () => void;
}

export const PropertiesDialog = ({ node, onClose }: PropertiesDialogProps) => {
	const { fs } = useFileSystem();
	const okButton = useRef<HTMLButtonElement>(null);
	const Icon = node.kind === 'folder' ? FolderIcon : DocumentIcon;
	const path = pathOf(fs, node.id);
	const isRoot = node.parentId === null;

	const general: Fact[] = [
		['Type', typeOf(node)],
		['Location', node.parentId === null ? path : pathOf(fs, node.parentId)],
		['Size', formatSize(sizeOf(fs, node.id))],
		['Modified', formatModified(node.modified)],
	];

	const below = node.kind === 'folder' ? descendantsOf(fs, node.id) : [];
	const statistics: Fact[] =
		node.kind === 'folder'
			? [
					['Files', String(below.filter((n) => n.kind === 'file').length)],
					['Folders', String(below.filter((n) => n.kind === 'folder').length)],
				]
			: [
					['Lines', String(node.content.split('\n').length)],
					['Words', String(words(node.content))],
					['Characters', String(node.content.length)],
				];

	return (
		<Modal
			initialFocus={okButton}
			open
			onClose={onClose}
			title={`${node.name} Properties`}
		>
			<Tabs sx={{ width: 300, maxWidth: '100%' }}>
				<Tab label="General">General</Tab>
				<Tab label="Statistics">Statistics</Tab>
				<TabContent label="General" sx={{ minHeight: 150 }}>
					<Heading>
						<Icon />
						<strong>{isRoot ? path : node.name}</strong>
					</Heading>
					<FactList facts={general} />
				</TabContent>
				<TabContent label="Statistics" sx={{ minHeight: 150 }}>
					<p style={{ marginTop: 0 }}>
						{node.kind === 'folder'
							? `This folder holds ${count(below.length, 'item')} in all.`
							: 'Counted from the text as it was last saved.'}
					</p>
					<FactList facts={statistics} />
				</TabContent>
			</Tabs>
			<Footer>
				<Button ref={okButton} onClick={onClose}>
					OK
				</Button>
			</Footer>
		</Modal>
	);
};
