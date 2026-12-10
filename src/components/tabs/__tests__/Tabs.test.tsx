import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Tab, TabContent, Tabs } from '../Tabs';

describe('Tabs', () => {
	it('defaults active tab to the first when none specified', () => {
		render(
			<Tabs>
				<Tab label="one">First</Tab>
				<Tab label="two">Second</Tab>
				<TabContent label="one">Content 1</TabContent>
				<TabContent label="two">Content 2</TabContent>
			</Tabs>,
		);
		expect(screen.getByText('Content 1')).toBeInTheDocument();
		expect(screen.queryByText('Content 2')).not.toBeInTheDocument();
	});

	it('switches active tab on click', async () => {
		render(
			<Tabs>
				<Tab label="a">A</Tab>
				<Tab label="b">B</Tab>
				<TabContent label="a">aaa</TabContent>
				<TabContent label="b">bbb</TabContent>
			</Tabs>,
		);
		await userEvent.click(screen.getByText('B'));
		expect(screen.getByText('bbb')).toBeInTheDocument();
	});

	it('honors controlled activeTabLabel', () => {
		render(
			<Tabs activeTabLabel="two" onTabChange={() => undefined}>
				<Tab label="one">One</Tab>
				<Tab label="two">Two</Tab>
				<TabContent label="one">o1</TabContent>
				<TabContent label="two">o2</TabContent>
			</Tabs>,
		);
		expect(screen.getByText('o2')).toBeInTheDocument();
	});
});

describe('Tabs structure and keyboard', () => {
	const renderTabs = () =>
		render(
			<Tabs>
				<Tab label="one" className="custom-tab">
					One
				</Tab>
				<Tab label="two">Two</Tab>
				<Tab label="three">Three</Tab>
				<TabContent label="one" className="custom-panel">
					Content 1
				</TabContent>
				<TabContent label="two">Content 2</TabContent>
				<TabContent label="three">Content 3</TabContent>
			</Tabs>,
		);

	it('keeps the tabpanel outside the tablist', () => {
		renderTabs();
		const tablist = screen.getByRole('tablist');
		expect(tablist).not.toContainElement(screen.getByRole('tabpanel'));
		expect(tablist).toContainElement(screen.getByRole('tab', { name: 'One' }));
	});

	it('merges a consumer className with the built-in classes', () => {
		renderTabs();
		expect(screen.getByRole('tab', { name: 'One' })).toHaveClass(
			'tab-root',
			'custom-tab',
		);
		expect(screen.getByRole('tabpanel')).toHaveClass(
			'tab-content',
			'custom-panel',
		);
	});

	it('moves to the last and first tab with End and Home', async () => {
		renderTabs();
		await userEvent.tab();
		expect(screen.getByRole('tab', { name: 'One' })).toHaveFocus();
		await userEvent.keyboard('{End}');
		expect(screen.getByRole('tab', { name: 'Three' })).toHaveFocus();
		expect(screen.getByText('Content 3')).toBeInTheDocument();
		await userEvent.keyboard('{Home}');
		expect(screen.getByRole('tab', { name: 'One' })).toHaveFocus();
		expect(screen.getByText('Content 1')).toBeInTheDocument();
	});
});

describe('Tabs consumer handlers and tab stop', () => {
	const renderTabs = (props: Partial<React.ComponentProps<typeof Tabs>> = {}) =>
		render(
			<Tabs {...props}>
				<Tab label="one">First</Tab>
				<Tab label="two">Second</Tab>
				<Tab label="three">Third</Tab>
				<TabContent label="one">Content 1</TabContent>
				<TabContent label="two">Content 2</TabContent>
				<TabContent label="three">Content 3</TabContent>
			</Tabs>,
		);

	it('passes the click event to a Tab onClick and respects preventDefault', async () => {
		const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault());
		const onTabChange = vi.fn();
		render(
			<Tabs onTabChange={onTabChange}>
				<Tab label="one">First</Tab>
				<Tab label="two" onClick={onClick}>
					Second
				</Tab>
				<TabContent label="one">Content 1</TabContent>
				<TabContent label="two">Content 2</TabContent>
			</Tabs>,
		);
		await userEvent.click(screen.getByRole('tab', { name: 'Second' }));
		expect(onClick).toHaveBeenCalledTimes(1);
		expect(onClick.mock.calls[0][0].type).toBe('click');
		expect(onTabChange).not.toHaveBeenCalled();
		expect(screen.getByText('Content 1')).toBeInTheDocument();
	});

	it('keeps a tab stop when the active label matches no tab', () => {
		renderTabs({ activeTabLabel: 'missing' });
		const tabs = screen.getAllByRole('tab');
		expect(tabs[0]).toHaveAttribute('tabindex', '0');
		expect(tabs[1]).toHaveAttribute('tabindex', '-1');
	});

	it('moves from the focused tab with the arrows, wrapping at both ends', async () => {
		const onTabChange = vi.fn();
		renderTabs({ onTabChange });
		const [first, second, third] = screen.getAllByRole('tab');
		first.focus();
		await userEvent.keyboard('{ArrowLeft}');
		expect(third).toHaveFocus();
		expect(onTabChange).toHaveBeenLastCalledWith('three');
		expect(third).toHaveAttribute('aria-selected', 'true');
		await userEvent.keyboard('{ArrowRight}');
		expect(first).toHaveFocus();
		await userEvent.keyboard('{ArrowRight}');
		expect(second).toHaveFocus();
		expect(screen.getByRole('tabpanel')).toHaveTextContent('Content 2');
	});

	it('steps from the focused tab when a controlled parent keeps another active', async () => {
		const onTabChange = vi.fn();
		renderTabs({ activeTabLabel: 'one', onTabChange });
		const [, second, third] = screen.getAllByRole('tab');
		second.focus();
		await userEvent.keyboard('{ArrowRight}');
		expect(third).toHaveFocus();
		expect(onTabChange).toHaveBeenLastCalledWith('three');
	});

	it('starts on defaultActiveTabLabel and links the panel to its tab', () => {
		renderTabs({ defaultActiveTabLabel: 'two' });
		const tab = screen.getByRole('tab', { name: 'Second' });
		const panel = screen.getByRole('tabpanel');
		expect(tab).toHaveAttribute('aria-selected', 'true');
		expect(tab).toHaveAttribute('aria-controls', panel.id);
		expect(panel).toHaveAttribute('aria-labelledby', tab.id);
	});
});

describe('Tab ref', () => {
	it("keeps the consumer's ref and the arrow keys working", async () => {
		const objectRef = createRef<HTMLButtonElement>();
		const callbackRef = vi.fn();
		render(
			<Tabs>
				<Tab ref={objectRef} label="one">
					First
				</Tab>
				<Tab ref={callbackRef} label="two">
					Second
				</Tab>
				<TabContent label="one">Content 1</TabContent>
				<TabContent label="two">Content 2</TabContent>
			</Tabs>,
		);
		const [first, second] = screen.getAllByRole('tab');
		expect(objectRef.current).toBe(first);
		expect(callbackRef).toHaveBeenCalledWith(second);

		first.focus();
		await userEvent.keyboard('{ArrowRight}');
		expect(second).toHaveFocus();
	});
});

describe('Tabs children', () => {
	const pages = [
		{ label: 'General', body: 'General page' },
		{ label: 'Advanced', body: 'Advanced page' },
	];

	it('accepts arrays from map and fragments', async () => {
		const showExtra = false;
		render(
			<Tabs>
				{pages.map((page) => (
					<Tab key={page.label} label={page.label}>
						{page.label}
					</Tab>
				))}
				<>
					<Tab label="About">About</Tab>
					{showExtra && <Tab label="Extra">Extra</Tab>}
				</>
				{pages.map((page) => (
					<TabContent key={page.label} label={page.label}>
						{page.body}
					</TabContent>
				))}
				<>
					<TabContent label="About">About page</TabContent>
				</>
			</Tabs>,
		);
		expect(screen.getAllByRole('tab').map((tab) => tab.textContent)).toEqual([
			'General',
			'Advanced',
			'About',
		]);
		expect(screen.getByRole('tabpanel')).toHaveTextContent('General page');
		await userEvent.click(screen.getByRole('tab', { name: 'About' }));
		expect(screen.getByRole('tabpanel')).toHaveTextContent('About page');
		await userEvent.keyboard('{ArrowLeft}');
		expect(screen.getByRole('tabpanel')).toHaveTextContent('Advanced page');
	});
});
