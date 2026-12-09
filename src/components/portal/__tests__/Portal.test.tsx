import { render, screen } from '@testing-library/react';
import { Portal } from '../Portal';

describe('Portal', () => {
	it('clears offsets that are no longer in `position`', async () => {
		const { rerender } = render(
			<Portal position={{ top: 10, left: 20 }}>
				<span>content</span>
			</Portal>,
		);
		const content = await screen.findByText('content');
		// The portal container is a bare div with no role or text of its own.
		// eslint-disable-next-line testing-library/no-node-access
		const container = content.parentElement as HTMLElement;
		expect(container.style.top).toBe('10px');
		expect(container.style.left).toBe('20px');

		rerender(
			<Portal position={{ bottom: 5, right: 6 }}>
				<span>content</span>
			</Portal>,
		);
		expect(container.style.top).toBe('');
		expect(container.style.left).toBe('');
		expect(container.style.bottom).toBe('5px');
		expect(container.style.right).toBe('6px');
	});

	it('keeps the same container when `position` changes', async () => {
		const { rerender } = render(
			<Portal position={{ top: 1 }}>
				<input aria-label="field" />
			</Portal>,
		);
		const field = await screen.findByLabelText('field');
		field.focus();
		rerender(
			<Portal position={{ top: 2 }}>
				<input aria-label="field" />
			</Portal>,
		);
		expect(field).toHaveFocus();
	});
});
