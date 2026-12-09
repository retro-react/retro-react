import { TextVariant } from './Text';

const sizes: Record<TextVariant, string> = {
	h1: '24px',
	h2: '20px',
	h3: '16px',
	h4: '14px',
	h5: '12px',
	h6: '11px',
	body1: '12px',
	body2: '11px',
	paragraph: '11px',
	small: '10px',
};

export const fontSizeForVariant = (variant: TextVariant): string =>
	sizes[variant] || '11px';
