/** @jsxImportSource theme-ui */
import {
	Children,
	cloneElement,
	forwardRef,
	Fragment,
	isValidElement,
	useId,
	useRef,
	useState,
	version,
} from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './Tabs.styled';

// React 19 moved `ref` into props and warns when `element.ref` is read.
const getElementRef = (element: React.ReactElement<any>) =>
	(parseInt(version, 10) >= 19
		? element.props.ref
		: (element as unknown as { ref?: React.Ref<unknown> }).ref) as
		React.Ref<HTMLButtonElement> | undefined;

export type TabsChildren =
	React.ReactElement<TabProps> | React.ReactElement<TabContentProps>;

/**
 * What `Tabs` accepts as children: `Tab` and `TabContent` elements, also
 * inside fragments and arrays such as the result of `.map()`. `null`,
 * `undefined` and `false` are skipped, so conditional tabs work.
 */
export type TabsChildrenNode =
	TabsChildren | null | undefined | false | Iterable<TabsChildrenNode>;

// Children.toArray flattens arrays but keeps fragments as one child.
const flattenChildren = (
	children: React.ReactNode,
): React.ReactElement<any>[] =>
	Children.toArray(children).flatMap((child) =>
		isValidElement<{ children?: React.ReactNode }>(child) &&
		child.type === Fragment
			? flattenChildren(child.props.children)
			: isValidElement(child)
				? [child]
				: [],
	);

export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The default active tab label (uncontrolled mode).
	 *
	 * @default undefined
	 */
	defaultActiveTabLabel?: string;
	/**
	 * The active tab label (controlled mode).
	 *
	 * @default undefined
	 */
	activeTabLabel?: string;
	/**
	 * Callback fired when the active tab changes.
	 *
	 * @default undefined
	 */
	onTabChange?: (label: string) => void;
	/**
	 * The content of the tabs: `Tab` and `TabContent` elements, directly or
	 * inside fragments and arrays.
	 */
	children: TabsChildren | TabsChildren[] | TabsChildrenNode;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * Tabs are used to group content together. Used with `Tab` and `TabContent` components.
 * `Tab` is used to create the tab header, and `TabContent` is used to create the tab content.
 * Both components have to have the same label. The first tab is active by default.
 *
 * The order of the `Tab` and `TabContent` components doesn't matter.
 *
 * Left and Right move between tabs and wrap around, Home and End jump to
 * the first and last tab. The tab that takes focus becomes the active one.
 *
 * @example
 * <Tabs>
 * 	<Tab label="Tab 1">
 * 		Content 1
 * 	</Tab>
 * 	<Tab label="Tab 2">
 * 		Content 2
 * 	</Tab>
 * 	<TabContent label="Tab 1">
 * 		Content 1
 * 	</TabContent>
 * 	<TabContent label="Tab 2">
 * 		Content 2
 * 	</TabContent>
 * </Tabs>
 */
export const Tabs = forwardRef<HTMLDivElement, TabsProps>(
	(
		{
			id,
			className,
			children,
			defaultActiveTabLabel,
			activeTabLabel: controlledActiveTabLabel,
			onTabChange,
			...rest
		},
		ref,
	) => {
		const childArray = flattenChildren(children as React.ReactNode);

		const tabs = childArray.filter(
			(child) => child && child.type === Tab,
		) as React.ReactElement<any>[];

		const tabContents = childArray.filter(
			(child) => child && child.type === TabContent,
		) as React.ReactElement<any>[];

		const firstTabLabel = tabs[0]?.props.label as string | undefined;
		const isControlled = controlledActiveTabLabel !== undefined;
		const [internalActiveTabLabel, setInternalActiveTabLabel] = useState<
			string | undefined
		>(defaultActiveTabLabel ?? firstTabLabel);
		const activeTabLabel = isControlled
			? controlledActiveTabLabel
			: internalActiveTabLabel;

		const setActiveTabLabel = (label: string) => {
			if (!isControlled) {
				setInternalActiveTabLabel(label);
			}
			onTabChange?.(label);
		};

		// A label that matches no tab would leave the tab list without a tab
		// stop, so the first tab takes it.
		const tabStopLabel = tabs.some((tab) => tab.props.label === activeTabLabel)
			? activeTabLabel
			: firstTabLabel;

		const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
		const tabId = useId();

		const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
			rest.onKeyDown?.(e);
			if (e.defaultPrevented) return;
			const target = e.target as HTMLElement;
			if (!target?.getAttribute('data-tab-id')) return;

			// Counted from the focused tab. A controlled parent may keep another
			// tab active.
			const currentIndex = tabsRef.current.indexOf(target as HTMLButtonElement);
			if (currentIndex < 0) return;

			if (e.key === 'Home' || e.key === 'End') {
				const edgeTab =
					tabsRef.current[e.key === 'Home' ? 0 : tabsRef.current.length - 1];
				if (edgeTab) {
					e.preventDefault();
					setActiveTabLabel(edgeTab.getAttribute('data-tab-id') || '');
					edgeTab.focus();
				}
			} else if (e.key === 'ArrowRight') {
				const nextIndex = (currentIndex + 1) % tabsRef.current.length;
				const nextTab = tabsRef.current[nextIndex];

				if (nextTab) {
					e.preventDefault();
					setActiveTabLabel(nextTab.getAttribute('data-tab-id') || '');
					nextTab.focus();
				}
			} else if (e.key === 'ArrowLeft') {
				const prevIndex =
					(currentIndex - 1 + tabsRef.current.length) % tabsRef.current.length;
				const prevTab = tabsRef.current[prevIndex];
				if (prevTab) {
					e.preventDefault();
					setActiveTabLabel(prevTab.getAttribute('data-tab-id') || '');
					prevTab.focus();
				}
			}
		};

		const tabButtonId = (label: string) =>
			`${tabId}-tab-${encodeURIComponent(label)}`;
		const tabPanelId = (label: string) =>
			`${tabId}-panel-${encodeURIComponent(label)}`;

		tabsRef.current.length = tabs.length;

		const enhancedTabs = tabs.map((tab, index) => {
			const tabRef = getElementRef(tab);
			return cloneElement(tab, {
				ref: (el: HTMLButtonElement | null) => {
					tabsRef.current[index] = el;
					if (typeof tabRef === 'function') {
						tabRef(el);
					} else if (tabRef) {
						(tabRef as React.MutableRefObject<typeof el>).current = el;
					}
				},
				key: `${tabId}-tab-${index}`,
				id: tabButtonId(tab.props.label),
				$isActive: tab.props.label === activeTabLabel,
				setActiveTabLabel,
				tabIndex: tab.props.label === tabStopLabel ? 0 : -1,
				'data-tab-id': tab.props.label,
				'aria-controls': tabPanelId(tab.props.label),
				'aria-selected': tab.props.label === activeTabLabel,
			});
		});

		const activeTabContent = tabContents.find(
			(tabContent) => tabContent.props.label === activeTabLabel,
		);

		return (
			<Sc.TabsWrapper
				ref={ref}
				id={id}
				className={classNames('tabs-root', className, commonClassNames)}
				{...rest}
				onKeyDown={handleKeyDown}
			>
				<Sc.TabList
					className="tabs-header"
					role="tablist"
					aria-orientation="horizontal"
				>
					{enhancedTabs}
				</Sc.TabList>
				{activeTabContent &&
					activeTabLabel &&
					cloneElement(activeTabContent, {
						id: tabPanelId(activeTabLabel),
						'aria-labelledby': tabButtonId(activeTabLabel),
					})}
			</Sc.TabsWrapper>
		);
	},
);

export interface TabProps extends React.HTMLAttributes<HTMLButtonElement> {
	/**
	 *	The label of the tab. Has to match the id of the corresponding TabContent.
	 */
	label: string;
	/**
	 * Whether the tab is active.
	 *
	 *	@internal Used to set the active tab.
	 */
	$isActive?: boolean;
	/**
	 * The onClick handler of the tab. It runs before the tab is activated.
	 * Call `event.preventDefault()` to keep the current tab.
	 *
	 * @default undefined
	 */
	onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
	/**
	 * @internal Used to set the active tab label.
	 */
	setActiveTabLabel?: (label: string) => void;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * The tab header. Has to be used with `Tabs` component. Has to have the same label as the corresponding `TabContent`.
 *
 */
export const Tab = forwardRef<HTMLButtonElement, TabProps>(
	(
		{
			sx,
			className,
			label,
			children,
			$isActive = false,
			onClick,
			setActiveTabLabel,
			...rest
		},
		ref,
	) => {
		const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
			onClick?.(event);
			if (event.defaultPrevented) return;
			setActiveTabLabel?.(label);
		};

		return (
			<Sc.TabItem
				ref={ref}
				sx={sx}
				$isActive={$isActive}
				data-tab-id={label}
				aria-label={typeof children === 'string' ? undefined : label}
				onClick={handleClick}
				className={classNames(
					'tab-root',
					$isActive ? 'tab-active' : '',
					className,
				)}
				role="tab"
				type="button"
				{...rest}
			>
				{children}
			</Sc.TabItem>
		);
	},
);

export interface TabContentProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The content of the tab.
	 *
	 * @default undefined
	 */
	children?: React.ReactNode;
	/**
	 * The label of the `TabContent` component. Has to match the label of the corresponding Tab.
	 */
	label: string;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * The content of the tab. Has to be a child of the `Tabs` component.
 * Pass the label of the `Tab` component as the `label` prop.
 *
 * The `label` prop has to match the label of the corresponding `Tab` component.
 */
export const TabContent: React.FC<TabContentProps> = ({
	// consumed by parent <Tabs> to match TabContent → Tab; kept off the DOM

	label: _label,
	children,
	sx,
	className,
	...rest
}) => {
	return (
		<Sc.TabContent
			sx={sx}
			{...rest}
			className={classNames('tab-content', className)}
			role="tabpanel"
		>
			{children}
		</Sc.TabContent>
	);
};

Tabs.displayName = 'Tabs';
Tab.displayName = 'Tab';
TabContent.displayName = 'TabContent';
