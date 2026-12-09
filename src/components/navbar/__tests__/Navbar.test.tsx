import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Navbar, NavItem, NavLogo, NavMenu } from '../Navbar';

describe('Navbar', () => {
	it('uses plain list semantics instead of menu roles', () => {
		render(
			<Navbar>
				<NavItem>
					<a href="#home">Home</a>
				</NavItem>
			</Navbar>,
		);
		expect(screen.getByRole('navigation')).toBeInTheDocument();
		expect(screen.getByRole('list')).toBeInTheDocument();
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
		expect(screen.queryByRole('menuitem')).not.toBeInTheDocument();
	});

	it('renders the hamburger as a non-submit button', () => {
		render(
			<Navbar>
				<NavItem>Home</NavItem>
			</Navbar>,
		);
		expect(screen.getByLabelText('Menu')).toHaveAttribute('type', 'button');
	});

	it('forwards refs to NavItem, NavLogo and NavMenu', () => {
		const item = createRef<HTMLSpanElement>();
		const logo = createRef<HTMLDivElement>();
		const menu = createRef<HTMLDivElement>();
		render(
			<Navbar>
				<NavLogo ref={logo}>Logo</NavLogo>
				<NavItem ref={item}>Home</NavItem>
				<NavMenu ref={menu} label="File">
					<span>New</span>
				</NavMenu>
			</Navbar>,
		);
		expect(item.current).toHaveTextContent('Home');
		expect(logo.current).toHaveTextContent('Logo');
		expect(menu.current).toHaveClass('nav-menu');
	});
});

describe('NavMenu', () => {
	it('opens from the keyboard and reports its state', async () => {
		render(
			<NavMenu label="File">
				<span>New</span>
			</NavMenu>,
		);
		const trigger = screen.getByRole('button', { name: 'File' });
		expect(trigger).toHaveAttribute('aria-expanded', 'false');

		await userEvent.tab();
		expect(trigger).toHaveFocus();
		await userEvent.keyboard('{Enter}');
		expect(trigger).toHaveAttribute('aria-expanded', 'true');
		expect(screen.getByText('New')).toBeInTheDocument();

		await userEvent.keyboard('{Escape}');
		expect(trigger).toHaveAttribute('aria-expanded', 'false');
		expect(screen.queryByText('New')).not.toBeInTheDocument();
	});

	it('still runs a consumer onMouseLeave and closes', async () => {
		const onMouseLeave = vi.fn();
		render(
			<NavMenu label="File" onMouseLeave={onMouseLeave}>
				<span>New</span>
			</NavMenu>,
		);
		const trigger = screen.getByRole('button', { name: 'File' });
		await userEvent.click(trigger);
		expect(screen.getByText('New')).toBeInTheDocument();
		await userEvent.unhover(trigger);
		expect(onMouseLeave).toHaveBeenCalled();
		expect(screen.queryByText('New')).not.toBeInTheDocument();
	});

	it('does not leak internal props to the DOM inside a Navbar', () => {
		const error = vi
			.spyOn(console, 'error')
			.mockImplementation(() => undefined);
		render(
			<Navbar>
				<NavMenu label="File">
					<span>New</span>
				</NavMenu>
			</Navbar>,
		);
		expect(error).not.toHaveBeenCalled();
		error.mockRestore();
	});
});

describe('Navbar hamburger menu', () => {
	const renderNavbar = (onClick?: React.MouseEventHandler<HTMLSpanElement>) =>
		render(
			<Navbar>
				<NavItem onClick={onClick}>Home</NavItem>
			</Navbar>,
		);

	it('toggles and closes on Escape and when an item is clicked', async () => {
		renderNavbar();
		const hamburger = screen.getByLabelText('Menu');
		expect(hamburger).toHaveAttribute('aria-expanded', 'false');
		expect(hamburger).toHaveAttribute(
			'aria-controls',
			screen.getByRole('list').id,
		);

		await userEvent.click(hamburger);
		expect(hamburger).toHaveAttribute('aria-expanded', 'true');
		await userEvent.keyboard('{Escape}');
		expect(hamburger).toHaveAttribute('aria-expanded', 'false');

		await userEvent.click(hamburger);
		await userEvent.click(screen.getByText('Home'));
		expect(hamburger).toHaveAttribute('aria-expanded', 'false');
	});

	it('runs the NavItem onClick first and stays open when it prevents the default', async () => {
		const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault());
		renderNavbar(onClick);
		const hamburger = screen.getByLabelText('Menu');
		await userEvent.click(hamburger);
		await userEvent.click(screen.getByText('Home'));
		expect(onClick).toHaveBeenCalledTimes(1);
		expect(hamburger).toHaveAttribute('aria-expanded', 'true');
	});

	it('closes on a click outside the bar', async () => {
		renderNavbar();
		const hamburger = screen.getByLabelText('Menu');
		await userEvent.click(hamburger);
		await userEvent.click(document.body);
		expect(hamburger).toHaveAttribute('aria-expanded', 'false');
	});
});

describe('NavMenu consumer handlers', () => {
	it('runs the consumer onKeyDown first and stays open when it prevents the default', async () => {
		const onKeyDown = vi.fn((event: React.KeyboardEvent) =>
			event.preventDefault(),
		);
		render(
			<NavMenu label="File" onKeyDown={onKeyDown}>
				<span>New</span>
			</NavMenu>,
		);
		await userEvent.click(screen.getByRole('button', { name: 'File' }));
		await userEvent.keyboard('{Escape}');
		expect(onKeyDown).toHaveBeenCalled();
		expect(screen.getByText('New')).toBeInTheDocument();
	});

	it('closes when focus leaves the menu', async () => {
		render(
			<>
				<NavMenu label="File">
					<button>New</button>
				</NavMenu>
				<button>after</button>
			</>,
		);
		await userEvent.click(screen.getByRole('button', { name: 'File' }));
		await userEvent.tab();
		expect(screen.getByRole('button', { name: 'New' })).toHaveFocus();
		await userEvent.tab();
		expect(screen.queryByRole('button', { name: 'New' })).toBeNull();
	});
});
