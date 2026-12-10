import { useContext, useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { getColorSchemeVariables } from '../../themes/colorSchemes';
import { ColorSchemeContext } from '../colorschemeprovider/ColorSchemeContext';

export interface Position {
	top?: number;
	bottom?: number;
	left?: number;
	right?: number;
}

export interface PortalProps {
	children: React.ReactNode;
	position?: Position;
}

export const Portal = ({ children, position }: PortalProps) => {
	const [mounted, setMounted] = useState(false);
	const [element] = useState(() =>
		typeof document !== 'undefined' ? document.createElement('div') : null,
	);

	useEffect(() => {
		if (!element) return;

		setMounted(true);
		document.body.appendChild(element);

		return () => {
			if (element.parentNode === document.body) {
				document.body.removeChild(element);
			}
		};
	}, [element]);

	const { top, bottom, left, right } = position ?? {};
	const isPositioned = position !== undefined;

	useEffect(() => {
		if (!element) return;

		const px = (value?: number) => (value !== undefined ? `${value}px` : '');

		element.style.position = isPositioned ? 'fixed' : '';
		element.style.top = px(top);
		element.style.bottom = px(bottom);
		element.style.left = px(left);
		element.style.right = px(right);
	}, [element, isPositioned, top, bottom, left, right]);

	// The container is outside the tree that opened it, so it would miss the
	// variables of a ColorSchemeProvider. Copy them onto it.
	const scheme = useContext(ColorSchemeContext);

	useEffect(() => {
		if (!element || !scheme) return;

		const variables = Object.entries(getColorSchemeVariables(scheme));
		for (const [name, value] of variables) {
			element.style.setProperty(name, value);
		}

		return () => {
			for (const [name] of variables) element.style.removeProperty(name);
		};
	}, [element, scheme]);

	return mounted && element ? ReactDOM.createPortal(children, element) : null;
};
