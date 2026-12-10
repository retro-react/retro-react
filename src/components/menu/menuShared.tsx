// Pieces shared by Menu, MenuItem, Menubar, ContextMenu and the Start menu:
// item lookup, keyboard navigation, submenu state and the pixel glyphs.
// Nothing here is exported from the package.
import styled from '@emotion/styled';
import React, {
	createContext,
	useEffect,
	useLayoutEffect,
	useMemo,
	useRef,
	useState,
} from 'react';
import { GRAY_TEXT_SHADOW } from '../../constants/system';

// Layout effects warn during server rendering in React 18.
export const useIsomorphicLayoutEffect =
	typeof window === 'undefined' ? useEffect : useLayoutEffect;

export const MENU = '[role="menu"]';
export const ITEM =
	'[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]';

/** Pause before a hovered item opens or closes a submenu, in milliseconds. */
export const SUBMENU_DELAY = 300;

/**
 * The enabled items of `menu` itself, leaving out the items of any submenu
 * nested inside it.
 */
export const getMenuItems = (menu: HTMLElement | null): HTMLElement[] =>
	menu
		? Array.from(menu.querySelectorAll<HTMLElement>(ITEM)).filter(
				(item) =>
					item.getAttribute('aria-disabled') !== 'true' &&
					item.closest(MENU) === menu,
			)
		: [];

/**
 * The item a click chose, or null. Disabled items and items that open a
 * submenu do not count, so the menu stays open for them.
 */
export const findChosenItem = (
	event: React.MouseEvent<HTMLElement>,
): HTMLElement | null => {
	const item = (event.target as HTMLElement).closest<HTMLElement>(ITEM);
	if (
		!item ||
		!event.currentTarget.contains(item) ||
		item.getAttribute('aria-disabled') === 'true' ||
		item.hasAttribute('aria-haspopup')
	) {
		return null;
	}
	return item;
};

export const mergeRefs =
	<T,>(...refs: (React.Ref<T> | undefined)[]) =>
	(node: T | null) => {
		for (const ref of refs) {
			if (typeof ref === 'function') ref(node);
			else if (ref) (ref as React.MutableRefObject<T | null>).current = node;
		}
	};

/** Which submenu of one menu level is open, and the hover timer for it. */
export interface MenuLevel {
	/** Id of the item whose submenu is open. */
	openId: string | null;
	/** Whether the open submenu moves focus to its first item. */
	focusFirst: boolean;
	/**
	 * Changes with every request to open a submenu, so an open submenu can
	 * take focus when the keyboard asks for it again.
	 */
	focusRequest: number;
	/** Whether the items of this level leave room for icons. */
	gutter: boolean;
	open: (id: string | null, focusFirst?: boolean) => void;
	/** Opens the submenu of `id`, or closes the open one, after a pause. */
	hover: (id: string | null) => void;
	cancelHover: () => void;
}

export const MenuLevelContext = createContext<MenuLevel | null>(null);

/** Closes the submenu a menu is shown in and focuses its item. */
export const SubmenuCloseContext = createContext<(() => void) | null>(null);

export const useMenuLevel = (gutter = false): MenuLevel => {
	const [state, setState] = useState<{
		id: string;
		focus: boolean;
		request: number;
	} | null>(null);
	const requests = useRef(0);
	const openIdRef = useRef<string | null>(null);
	openIdRef.current = state?.id ?? null;
	const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

	useEffect(() => () => clearTimeout(timer.current), []);

	return useMemo(() => {
		const cancelHover = () => clearTimeout(timer.current);
		const open = (id: string | null, focusFirst = false) => {
			cancelHover();
			setState(
				id === null
					? null
					: { id, focus: focusFirst, request: ++requests.current },
			);
		};
		return {
			openId: state?.id ?? null,
			focusFirst: state?.focus ?? false,
			focusRequest: state?.request ?? 0,
			gutter,
			open,
			cancelHover,
			hover: (id) => {
				cancelHover();
				if (id === openIdRef.current) return;
				timer.current = setTimeout(() => open(id), SUBMENU_DELAY);
			},
		};
	}, [state, gutter]);
};

/**
 * Moves focus back to `to` when the component unmounts while focus is inside
 * `container`, so closing a menu never leaves focus on the page body. Render
 * it inside the menu: its cleanup runs before the menu leaves the document.
 */
export const FocusReturn = ({
	container,
	to,
}: {
	container: React.RefObject<HTMLElement | null>;
	to: React.RefObject<HTMLElement | null>;
}) => {
	useIsomorphicLayoutEffect(() => {
		const menu = container.current;
		return () => {
			if (menu?.contains(document.activeElement)) to.current?.focus();
		};
	}, []);
	return null;
};

/** Whether keys typed on `target` enter text. */
export const isEditable = (target: EventTarget | null) =>
	target instanceof HTMLElement &&
	(target.isContentEditable ||
		target.matches('input, textarea, select, [role="textbox"]'));

const isLetter = (event: React.KeyboardEvent) =>
	event.key.length === 1 &&
	event.key !== ' ' &&
	!event.ctrlKey &&
	!event.metaKey &&
	!event.altKey;

/**
 * Keyboard handling of one menu level: Up, Down, Home and End move focus,
 * Enter and Space choose the focused item, Right opens its submenu, Left and
 * Escape close the submenu the menu is in (`closeLevel`), a mnemonic letter
 * chooses its item and any other letter focuses the next item starting with
 * it. Keys from a nested submenu are left alone.
 */
export const handleMenuKeyDown = (
	event: React.KeyboardEvent<HTMLElement>,
	menu: HTMLElement | null,
	closeLevel: (() => void) | null,
	level: MenuLevel | null,
) => {
	if (!menu) return;
	const owner = (event.target as HTMLElement).closest(MENU);
	if (owner && owner !== menu) return;

	const items = getMenuItems(menu);
	const current = items.indexOf(document.activeElement as HTMLElement);
	const moveTo = (index: number) => {
		event.preventDefault();
		items[index]?.focus();
		// Hovering opened a submenu that the keyboard has now left.
		if (level?.openId) level.open(null);
	};
	const last = items.length - 1;

	switch (event.key) {
		case 'ArrowDown':
			if (items.length)
				moveTo(current < 0 || current >= last ? 0 : current + 1);
			return;
		case 'ArrowUp':
			if (items.length) moveTo(current <= 0 ? last : current - 1);
			return;
		case 'Home':
		case 'End':
			if (items.length) moveTo(event.key === 'Home' ? 0 : last);
			return;
		case 'Enter':
		case ' ':
			if (current >= 0) {
				event.preventDefault();
				items[current].click();
			}
			return;
		case 'ArrowRight':
			if (current >= 0 && items[current].hasAttribute('aria-haspopup')) {
				event.preventDefault();
				items[current].click();
			}
			return;
		case 'ArrowLeft':
		case 'Escape':
			if (closeLevel) {
				event.preventDefault();
				// Only this level closes, not the menus around it.
				event.stopPropagation();
				closeLevel();
			}
			return;
	}

	// Letters typed into a field inside an item belong to the field.
	if (!isLetter(event) || isEditable(event.target)) return;
	const letter = event.key.toLowerCase();
	const byMnemonic = items.filter(
		(item) => item.dataset['mnemonic'] === letter,
	);
	if (byMnemonic.length === 1) {
		event.preventDefault();
		byMnemonic[0].focus();
		byMnemonic[0].click();
		return;
	}
	// Several items with one access key take turns, as in Windows.
	const matches = byMnemonic.length
		? byMnemonic
		: items.filter((item) =>
				(item.textContent ?? '').trim().toLowerCase().startsWith(letter),
			);
	if (!matches.length) return;
	moveTo(
		items.indexOf(
			matches.find((item) => items.indexOf(item) > current) ?? matches[0],
		),
	);
};

/** The label with its access key underlined, when the label is text. */
export const withMnemonic = (label: React.ReactNode, mnemonic?: string) => {
	if (typeof label !== 'string' || !mnemonic) return label;
	// The letter as written wins, so "A" in "Save As" marks the capital.
	const exact = label.indexOf(mnemonic);
	const at =
		exact >= 0 ? exact : label.toLowerCase().indexOf(mnemonic.toLowerCase());
	if (at < 0) return label;
	return (
		<>
			{label.slice(0, at)}
			<Mnemonic className="menu-mnemonic">{label[at]}</Mnemonic>
			{label.slice(at + 1)}
		</>
	);
};

export const Mnemonic = styled.span`
	text-decoration: underline;
`;

// Glyph shapes on the pixel grid. They are masks filled with the text colour,
// so they follow the colour scheme and turn white on the highlight.
const mask = (width: number, height: number, d: string) =>
	`url("data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}' shape-rendering='crispEdges'><path d='${d}'/></svg>`,
	)}")`;

const SHAPES = {
	check: [
		7,
		7,
		'M7 0H6v1H5v1H4v1H3v1H2V3H1V2H0v3h1v1h1v1h1V6h1V5h1V4h1V3h1V0z',
	],
	// One empty row keeps the bullet on whole pixels in a 17px row.
	bullet: [6, 7, 'M1 0h4v1h1v4H5v1H1V5H0V1h1z'],
	arrow: [4, 7, 'M0 0h1v7H0zM1 1h1v5H1zM2 2h1v3H2zM3 3h1v1H3z'],
} as const;

export type GlyphShape = keyof typeof SHAPES;

const GlyphBox = styled.span<{ $disabled: boolean }>`
	position: absolute;
	top: 0;
	bottom: 0;
	display: flex;
	align-items: center;
	pointer-events: none;
	/* Embossed like disabled text. A filter on the masked element itself
	   would be masked away, so it sits on this wrapper. */
	filter: ${({ $disabled }) =>
		$disabled ? `drop-shadow(1px 1px 0 ${GRAY_TEXT_SHADOW})` : 'none'};
`;

const GlyphFill = styled.span<{ $shape: GlyphShape }>`
	display: block;
	width: ${({ $shape }) => SHAPES[$shape][0]}px;
	height: ${({ $shape }) => SHAPES[$shape][1]}px;
	background-color: currentColor;
	mask: ${({ $shape }) => {
			const [width, height, d] = SHAPES[$shape];
			return mask(width, height, d);
		}}
		no-repeat;
	forced-color-adjust: none;
`;

/** A check, bullet or submenu arrow drawn in the text colour. */
export const Glyph = ({
	shape,
	disabled = false,
	className,
	style,
}: {
	shape: GlyphShape;
	disabled?: boolean;
	className?: string;
	style?: React.CSSProperties;
}) => (
	<GlyphBox
		aria-hidden="true"
		className={className}
		style={style}
		$disabled={disabled}
	>
		<GlyphFill $shape={shape} />
	</GlyphBox>
);
