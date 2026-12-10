/** @jsxImportSource theme-ui */
import React, { forwardRef, useCallback, useId, useRef, useState } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import {
	ChildrenContainer,
	ExpandIcon,
	ExpandSpacer,
	NodeContainer,
	NodeContent,
	NodeIcon,
	NodeLabel,
	NodeText,
	TreeContainer,
	TreeNodeContainer,
	TreeNodeWrapper,
	TreeVariant,
} from './Tree.styled';

export interface TreeProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The data to be displayed in the tree.
	 *
	 * `Label` is the only required property.
	 *
	 * @default []
	 *
	 * @example
	 * ```tsx
	 * const data = [
	 * 	{
	 * 		label: 'Parent 1',
	 * 		content: <Text variant="paragraph">This is some content</Text>,
	 * 		children: [
	 * 			{
	 * 				label: 'Child 1',
	 * 				content: 'Child 1 content',
	 * 				collapsed: false,
	 * 			},
	 * 			{
	 * 				label: 'Child 2',
	 * 				children: [ ... ],
	 * 			},
	 * 		],
	 * 	},
	 * ];
	 *```
	 */
	data: TreeNodeData[];
	/**
	 * The visual variant of the Tree.
	 * - default: white background with dotted connector lines
	 * - file-manager: white background, indentation only, no connector lines
	 * - explorer: button face background with dotted connector lines
	 *
	 * @default 'default'
	 */
	variant?: TreeVariant;
	/**
	 * Initial collapsed state of every node that does not set its own
	 * `collapsed`. Read once on mount and ignored when `expandedNodes` is set.
	 *
	 * @default false
	 */
	defaultCollapsed?: boolean;
	/**
	 * Label of the selected node, or its `id` when the node has one.
	 * Selection is always controlled: update this from `onNodeSelect`.
	 *
	 * @default undefined
	 */
	selectedNode?: string;
	/**
	 * Fires with the node's label, or its `id` when it has one, on click,
	 * Enter and Space.
	 *
	 * @default undefined
	 */
	onNodeSelect?: (nodeLabel: string) => void;
	/**
	 * Set of expanded node labels, or ids for nodes that have one (for
	 * controlled expand state). When provided, the Tree's expand/collapse state is controlled.
	 *
	 * @default undefined
	 */
	expandedNodes?: string[];
	/**
	 * Fires with the node's label, or its `id` when it has one, and its next
	 * expanded state when a node is expanded or collapsed.
	 *
	 * @default undefined
	 */
	onNodeToggle?: (nodeLabel: string, expanded: boolean) => void;
	/**
	 * Theme UI style object. Applied after the component's own styles.
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

export type TreeNodeData = {
	/**
	 * Text of the node. Selection and controlled expansion identify a node by
	 * this label unless it has an `id`, so labels of nodes without an id
	 * should be unique within a tree.
	 */
	label: string;
	/**
	 * Identifies the node for selection, expansion and the callbacks in place
	 * of its label. Give nodes an id when two of them can share a label.
	 *
	 * @default undefined
	 */
	id?: string;
	/**
	 * Icon shown before the label, 16 by 16 pixels. Replaces the folder or
	 * document picture.
	 *
	 * @default undefined
	 */
	icon?: React.ReactNode;
	/**
	 * Icon shown while the node is expanded. Falls back to `icon`.
	 *
	 * @default undefined
	 */
	expandedIcon?: React.ReactNode;
	/** Extra content rendered under the label. */
	content?: React.ReactNode;
	/** Child nodes. A node with children can be expanded and collapsed. */
	children?: TreeNodeData[];
	/**
	 * Initial collapsed state of this node when the tree is uncontrolled.
	 * Overrides `defaultCollapsed`.
	 */
	collapsed?: boolean;
};

interface TreeNodeProps {
	/**
	 * @internal The object representing the node.
	 */
	node: TreeNodeData;
	$variant: TreeVariant;
	$path: string;
	$idPrefix: string;
	$selectedNode?: string;
	$expanded: boolean;
	$focusedPath: string | null;
	$onNodeSelect?: (nodeLabel: string) => void;
	$onToggle: (path: string, label: string) => void;
	$onFocusNode: (path: string) => void;
	$registerNode: (path: string, el: HTMLElement | null) => void;
	$isExpanded: (path: string) => boolean;
}

const iconProps = {
	width: 16,
	height: 16,
	viewBox: '0 0 16 16',
	shapeRendering: 'crispEdges',
} as const;

const folderIcon = (
	<svg {...iconProps}>
		<path d="M1.5 3.5h4l1 1h7v8h-12z" fill="#ffff80" stroke="#000" />
		<path d="M2.5 11.5v-6h10" fill="none" stroke="#fff" />
		<path d="M3 11.5h9.5v-6" fill="none" stroke="#808000" />
	</svg>
);

const openFolderIcon = (
	<svg {...iconProps}>
		<path d="M1.5 12.5v-9h4l1 1h6v2" fill="#ffff80" stroke="#000" />
		<path d="M1.5 12.5l2-6h11l-2 6z" fill="#ffff80" stroke="#000" />
	</svg>
);

const fileIcon = (
	<svg {...iconProps}>
		<path d="M3.5 1.5h6l3 3v10h-9z" fill="#fff" stroke="#000" />
		<path d="M9.5 1.5v3h3" fill="none" stroke="#000" />
		<path d="M5 7.5h6M5 9.5h6M5 11.5h4" stroke="#808080" />
	</svg>
);

/** What selection, expansion and the callbacks identify a node by. */
const keyOf = (node: TreeNodeData) => node.id ?? node.label;

/**
 * What internal state and React keys identify a node by: its id when it has
 * one, so that state follows a node that moves, else its position. The
 * prefixes keep an id such as "root.1" apart from the path of another node.
 */
const stateKeyOf = (node: TreeNodeData | undefined, path: string) =>
	node?.id !== undefined ? `id:${node.id}` : `path:${path}`;

const TreeNode: React.FC<TreeNodeProps> = ({
	node,
	$variant,
	$path,
	$idPrefix,
	$selectedNode,
	$expanded,
	$focusedPath,
	$onNodeSelect,
	$onToggle,
	$onFocusNode,
	$registerNode,
	$isExpanded,
}) => {
	const hasChildren = !!node.children && node.children.length > 0;
	const collapsed = hasChildren ? !$expanded : false;
	const isSelected = $selectedNode === keyOf(node);
	const labelId = `${$idPrefix}-${$path}`;

	const handleToggle = (e: React.MouseEvent) => {
		e.stopPropagation();
		if (hasChildren) {
			$onToggle($path, keyOf(node));
		}
	};

	const handleSelect = () => {
		$onFocusNode($path);
		$onNodeSelect?.(keyOf(node));
	};

	return (
		<TreeNodeContainer
			$collapsed={collapsed}
			$variant={$variant}
			className="tree-node"
			role="treeitem"
			// Names the item by its own label. Without this the name could
			// include the text of every descendant.
			aria-labelledby={labelId}
			aria-expanded={hasChildren ? !collapsed : undefined}
			aria-selected={isSelected}
			tabIndex={$focusedPath === $path ? 0 : -1}
			data-tree-path={$path}
			ref={(el) => $registerNode($path, el)}
		>
			<NodeLabel
				className="tree-node-label"
				onClick={handleSelect}
				$collapsible={hasChildren}
				$variant={$variant}
				$selected={isSelected}
			>
				{hasChildren ? (
					<ExpandIcon
						$variant={$variant}
						$collapsed={collapsed}
						onClick={handleToggle}
						aria-hidden="true"
					>
						{collapsed ? '+' : '−'}
					</ExpandIcon>
				) : (
					<ExpandSpacer aria-hidden="true" />
				)}
				<NodeIcon aria-hidden="true">
					{hasChildren
						? collapsed
							? (node.icon ?? folderIcon)
							: (node.expandedIcon ?? node.icon ?? openFolderIcon)
						: (node.icon ?? fileIcon)}
				</NodeIcon>
				<NodeText
					id={labelId}
					className="tree-node-text"
					$selected={isSelected}
				>
					{node.label}
				</NodeText>
			</NodeLabel>
			{!hasChildren && node.content && (
				<NodeContent className="tree-node-content">{node.content}</NodeContent>
			)}
			{hasChildren && (
				<TreeNodeWrapper
					$expanded={!collapsed}
					className={collapsed ? '' : 'tree-expanded'}
				>
					<NodeContainer className="tree-node-container">
						{node.content && (
							<NodeContent className="tree-node-content">
								{node.content}
							</NodeContent>
						)}
						<ChildrenContainer className="tree-node-children" role="group">
							{node.children?.map((child, index) => {
								const childPath = `${$path}.${index}`;
								return (
									<TreeNode
										key={stateKeyOf(child, childPath)}
										node={child}
										$path={childPath}
										$idPrefix={$idPrefix}
										$variant={$variant}
										$selectedNode={$selectedNode}
										$expanded={$isExpanded(childPath)}
										$focusedPath={$focusedPath}
										$onNodeSelect={$onNodeSelect}
										$onToggle={$onToggle}
										$onFocusNode={$onFocusNode}
										$registerNode={$registerNode}
										$isExpanded={$isExpanded}
									/>
								);
							})}
						</ChildrenContainer>
					</NodeContainer>
				</TreeNodeWrapper>
			)}
		</TreeNodeContainer>
	);
};

const collectExpandedPaths = (
	nodes: TreeNodeData[],
	defaultCollapsed: boolean,
	prefix: string,
	acc: Set<string>,
) => {
	nodes.forEach((node, index) => {
		const path = `${prefix}.${index}`;
		const hasChildren = !!node.children && node.children.length > 0;
		if (hasChildren) {
			const expanded =
				node.collapsed !== undefined ? !node.collapsed : !defaultCollapsed;
			if (expanded) {
				acc.add(stateKeyOf(node, path));
			}
			collectExpandedPaths(node.children ?? [], defaultCollapsed, path, acc);
		}
	});
	return acc;
};

const collectVisiblePaths = (
	nodes: TreeNodeData[],
	prefix: string,
	isExpanded: (path: string) => boolean,
	acc: { path: string; hasChildren: boolean; parentPath: string | null }[],
	parentPath: string | null,
) => {
	nodes.forEach((node, index) => {
		const path = `${prefix}.${index}`;
		const hasChildren = !!node.children && node.children.length > 0;
		acc.push({ path, hasChildren, parentPath });
		if (hasChildren && isExpanded(path)) {
			collectVisiblePaths(node.children ?? [], path, isExpanded, acc, path);
		}
	});
	return acc;
};

const getNodeByPath = (
	nodes: TreeNodeData[],
	path: string,
): TreeNodeData | undefined => {
	const indices = path.split('.').slice(1).map(Number);
	let current: TreeNodeData[] | undefined = nodes;
	let node: TreeNodeData | undefined;
	for (const index of indices) {
		node = current?.[index];
		current = node?.children;
	}
	return node;
};

/** The current path of the node a state key names, or null. */
const findPathByKey = (
	nodes: TreeNodeData[],
	key: string,
	prefix = 'root',
): string | null => {
	if (key.startsWith('path:')) {
		const path = key.slice('path:'.length);
		const node = getNodeByPath(nodes, path);
		return node && node.id === undefined ? path : null;
	}
	for (let index = 0; index < nodes.length; index++) {
		const path = `${prefix}.${index}`;
		if (stateKeyOf(nodes[index], path) === key) return path;
		const found = findPathByKey(nodes[index].children ?? [], key, path);
		if (found) return found;
	}
	return null;
};

/**
 * A tree view styled like Windows 95 Explorer. It shows hierarchical data
 * as collapsible nodes with + and - expand boxes, dotted connector lines
 * and small folder and file icons.
 * Variants: default, file-manager, explorer.
 *
 * @example
 * ```tsx
 * <Tree
 * 	variant="file-manager"
 * 	data={[
 * 		{
 * 			label: 'Documents',
 * 			children: [
 * 				{ label: 'Resume.doc' },
 * 				{ label: 'Cover Letter.doc' }
 * 			]
 * 		}
 * 	]}
 * />
 * ```
 */
export const Tree = forwardRef<HTMLDivElement, TreeProps>(
	(
		{
			id,
			sx,
			className,
			data,
			variant = 'default',
			defaultCollapsed = false,
			selectedNode,
			onNodeSelect,
			expandedNodes,
			onNodeToggle,
			...rest
		},
		ref,
	) => {
		const isExpandControlled = expandedNodes !== undefined;
		const [internalExpanded, setInternalExpanded] = useState<Set<string>>(() =>
			collectExpandedPaths(data, defaultCollapsed, 'root', new Set()),
		);
		// The focused node by its state key, so that focus follows a node with
		// an id when the data is reordered, as React keeps its element.
		const [focusedKey, setFocusedKey] = useState<string | null>(null);
		const focusedPath = focusedKey ? findPathByKey(data, focusedKey) : null;
		const setFocusedPath = useCallback(
			(path: string) =>
				setFocusedKey(stateKeyOf(getNodeByPath(data, path), path)),
			[data],
		);
		const nodeRefs = useRef<Map<string, HTMLElement>>(new Map());
		const idPrefix = useId();

		const isExpanded = useCallback(
			(path: string) => {
				if (isExpandControlled) {
					const node = getNodeByPath(data, path);
					return node ? !!expandedNodes?.includes(keyOf(node)) : false;
				}
				return internalExpanded.has(
					stateKeyOf(getNodeByPath(data, path), path),
				);
			},
			[isExpandControlled, expandedNodes, internalExpanded, data],
		);

		const handleToggle = useCallback(
			(path: string, label: string) => {
				const currentlyExpanded = isExpanded(path);
				if (!isExpandControlled) {
					const stateKey = stateKeyOf(getNodeByPath(data, path), path);
					setInternalExpanded((prev) => {
						const next = new Set(prev);
						if (currentlyExpanded) {
							next.delete(stateKey);
						} else {
							next.add(stateKey);
						}
						return next;
					});
				}
				onNodeToggle?.(label, !currentlyExpanded);
				// Focus inside a subtree that is about to hide moves to its ancestor.
				if (currentlyExpanded && focusedPath?.startsWith(`${path}.`)) {
					setFocusedPath(path);
					nodeRefs.current.get(path)?.focus();
				}
			},
			[
				isExpanded,
				isExpandControlled,
				onNodeToggle,
				focusedPath,
				setFocusedPath,
				data,
			],
		);

		const registerNode = useCallback((path: string, el: HTMLElement | null) => {
			if (el) {
				nodeRefs.current.set(path, el);
			} else {
				nodeRefs.current.delete(path);
			}
		}, []);

		const focusNode = useCallback(
			(path: string) => {
				setFocusedPath(path);
				nodeRefs.current.get(path)?.focus();
			},
			[setFocusedPath],
		);

		const visible = collectVisiblePaths(data, 'root', isExpanded, [], null);

		// The roving tab stop: the focused node, else its nearest visible
		// ancestor, else the first node, so the tree is always reachable by Tab.
		let tabStopPath = visible[0]?.path ?? null;
		for (
			let candidate = focusedPath;
			candidate && candidate !== 'root';
			candidate = candidate.slice(0, candidate.lastIndexOf('.'))
		) {
			if (visible.some((v) => v.path === candidate)) {
				tabStopPath = candidate;
				break;
			}
		}

		const handleFocus = (e: React.FocusEvent<HTMLDivElement>) => {
			rest.onFocus?.(e);
			const path = e.target.getAttribute('data-tree-path');
			if (path) setFocusedPath(path);
		};

		const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
			rest.onKeyDown?.(e);
			if (e.defaultPrevented) return;
			if (visible.length === 0) return;
			const currentIndex = visible.findIndex((v) => v.path === tabStopPath);

			if (e.key === 'ArrowDown') {
				e.preventDefault();
				const nextIndex =
					currentIndex < 0 ? 0 : Math.min(currentIndex + 1, visible.length - 1);
				focusNode(visible[nextIndex].path);
			} else if (e.key === 'ArrowUp') {
				e.preventDefault();
				const prevIndex = currentIndex <= 0 ? 0 : currentIndex - 1;
				focusNode(visible[prevIndex].path);
			} else if (e.key === 'ArrowRight') {
				e.preventDefault();
				if (currentIndex < 0) return;
				const current = visible[currentIndex];
				if (current.hasChildren && !isExpanded(current.path)) {
					const node = getNodeByPath(data, current.path);
					if (node) handleToggle(current.path, keyOf(node));
				} else if (currentIndex < visible.length - 1) {
					focusNode(visible[currentIndex + 1].path);
				}
			} else if (e.key === 'ArrowLeft') {
				e.preventDefault();
				if (currentIndex < 0) return;
				const current = visible[currentIndex];
				if (current.hasChildren && isExpanded(current.path)) {
					const node = getNodeByPath(data, current.path);
					if (node) handleToggle(current.path, keyOf(node));
				} else if (current.parentPath) {
					focusNode(current.parentPath);
				}
			} else if (e.key === 'Home') {
				e.preventDefault();
				focusNode(visible[0].path);
			} else if (e.key === 'End') {
				e.preventDefault();
				focusNode(visible[visible.length - 1].path);
			} else if (e.key === 'Enter' || e.key === ' ') {
				e.preventDefault();
				if (currentIndex < 0) return;
				const node = getNodeByPath(data, visible[currentIndex].path);
				if (node) onNodeSelect?.(keyOf(node));
			}
		};

		return (
			<TreeContainer
				sx={sx}
				id={id}
				className={classNames('tree-root', className, commonClassNames)}
				$variant={variant}
				ref={ref}
				role="tree"
				{...rest}
				onKeyDown={handleKeyDown}
				onFocus={handleFocus}
			>
				{data.map((node, index) => {
					const path = `root.${index}`;
					return (
						<TreeNode
							key={stateKeyOf(node, path)}
							node={node}
							$path={path}
							$idPrefix={idPrefix}
							$variant={variant}
							$selectedNode={selectedNode}
							$expanded={isExpanded(path)}
							$focusedPath={tabStopPath}
							$onNodeSelect={onNodeSelect}
							$onToggle={(p, label) => handleToggle(p, label)}
							$onFocusNode={focusNode}
							$registerNode={registerNode}
							$isExpanded={isExpanded}
						/>
					);
				})}
			</TreeContainer>
		);
	},
);

Tree.displayName = 'Tree';
