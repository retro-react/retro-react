import {
	fireEvent,
	render,
	screen,
	waitFor,
	within,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Breadcrumbs } from '../Breadcrumbs';

const items = [
	{ text: 'Home', href: '/' },
	{ text: 'Docs', href: '/docs', disabled: true },
	{ text: 'Page', active: true },
];

describe('Breadcrumbs', () => {
	it('renders the items as a list inside the nav', () => {
		render(<Breadcrumbs items={items} />);
		const list = within(screen.getByRole('navigation')).getByRole('list');
		expect(within(list).getAllByRole('listitem')).toHaveLength(3);
	});

	it('marks disabled links as aria-disabled', () => {
		render(<Breadcrumbs items={items} />);
		expect(screen.getByText('Docs')).toHaveAttribute('aria-disabled', 'true');
		expect(screen.getByText('Home')).not.toHaveAttribute('aria-disabled');
	});

	it('labels the copy button with text', () => {
		render(<Breadcrumbs items={items} showCopyButton />);
		expect(
			screen.getByRole('button', { name: 'Copy breadcrumb path to clipboard' }),
		).toHaveTextContent('Copy');
	});
});

describe('Breadcrumbs behaviour', () => {
	const path = ['C:', 'Windows', 'System32', 'Drivers', 'Etc'].map((text) => ({
		text,
		href: `/${text}`,
	}));

	it('marks the active item as the current page and does not link it', () => {
		render(<Breadcrumbs items={items} />);
		expect(screen.getByText('Page')).toHaveAttribute('aria-current', 'page');
		expect(screen.queryByRole('link', { name: /Page/ })).toBeNull();
	});

	it('keeps the first and the last items when truncated', () => {
		render(<Breadcrumbs items={path} maxItems={4} />);
		const shown = screen
			.getAllByRole('listitem')
			.map((item) => item.textContent?.replace('>', ''));
		expect(shown).toEqual(['C:', '...', 'Drivers', 'Etc']);
		expect(screen.getByLabelText('2 items hidden')).toBeInTheDocument();
	});

	it('shows only the last items when maxItems is below 3', () => {
		render(<Breadcrumbs items={path} maxItems={2} />);
		expect(screen.getAllByRole('listitem')).toHaveLength(2);
		expect(screen.getByText('Etc')).toBeInTheDocument();
		expect(screen.queryByText('C:')).toBeNull();
	});

	it('runs onClick for an item without href, from the mouse and from Enter', async () => {
		const onClick = vi.fn();
		render(
			<Breadcrumbs items={[{ text: 'Home', onClick }, { text: 'Page' }]} />,
		);
		const home = screen.getByText('Home');
		await userEvent.click(home);
		expect(onClick).toHaveBeenCalledTimes(1);
		home.focus();
		await userEvent.keyboard('{Enter}');
		expect(onClick).toHaveBeenCalledTimes(2);
	});

	it('does not run onClick for a disabled item and takes it out of the tab order', () => {
		const onClick = vi.fn();
		render(<Breadcrumbs items={[{ text: 'Home', onClick, disabled: true }]} />);
		const home = screen.getByText('Home');
		expect(home).toHaveAttribute('tabindex', '-1');
		fireEvent.click(home);
		expect(onClick).not.toHaveBeenCalled();
	});

	it('copies the path and reports it', async () => {
		const writeText = vi.fn().mockResolvedValue(undefined);
		vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } });
		const onCopy = vi.fn();
		render(<Breadcrumbs items={items} showCopyButton onCopy={onCopy} />);
		fireEvent.click(screen.getByRole('button', { name: /Copy/ }));
		expect(writeText).toHaveBeenCalledWith('Home > Docs > Page');
		await waitFor(() =>
			expect(onCopy).toHaveBeenCalledWith('Home > Docs > Page'),
		);
		vi.unstubAllGlobals();
	});

	it('forwards its ref and lets the consumer rename the landmark', () => {
		const ref = createRef<HTMLDivElement>();
		render(
			<Breadcrumbs ref={ref} items={items} aria-label="Path" className="x" />,
		);
		const nav = screen.getByRole('navigation', { name: 'Path' });
		expect(ref.current).toBe(nav);
		expect(nav).toHaveClass('breadcrumbs-root', 'x', 'retro-ui');
	});
});
