import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { MenuItem } from '../../menu';
import { Menubar, MenubarMenu, MenubarMenuProps } from '../Menubar';

interface BarProps {
	onNew?: () => void;
	file?: Partial<MenubarMenuProps>;
	edit?: Partial<MenubarMenuProps>;
}

const Bar = ({ onNew, file, edit }: BarProps) => (
	<>
		<Menubar>
			<MenubarMenu label="File" mnemonic="F" {...file}>
				<MenuItem onClick={onNew}>New</MenuItem>
				<MenuItem disabled>Print</MenuItem>
				<MenuItem>Exit</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="Edit" mnemonic="E" {...edit}>
				<MenuItem>Cut</MenuItem>
				<MenuItem>Copy</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="Help" mnemonic="H">
				<MenuItem>About</MenuItem>
			</MenubarMenu>
		</Menubar>
		<button>outside</button>
	</>
);

const top = (name: string) => screen.getByRole('menuitem', { name });

describe('Menubar', () => {
	it('renders a menubar of collapsed menus with one tab stop', () => {
		render(<Bar />);
		expect(screen.getByRole('menubar')).toHaveClass('menubar-root');
		expect(top('File')).toHaveAttribute('aria-haspopup', 'menu');
		expect(top('File')).toHaveAttribute('aria-expanded', 'false');
		expect(top('File')).toHaveAttribute('tabindex', '0');
		expect(top('Edit')).toHaveAttribute('tabindex', '-1');
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it('moves between top-level menus with Left and Right, wrapping', async () => {
		render(<Bar />);
		top('File').focus();
		await userEvent.keyboard('{ArrowRight}');
		expect(top('Edit')).toHaveFocus();
		expect(top('Edit')).toHaveAttribute('tabindex', '0');
		expect(top('File')).toHaveAttribute('tabindex', '-1');
		await userEvent.keyboard('{ArrowRight}{ArrowRight}');
		expect(top('File')).toHaveFocus();
		await userEvent.keyboard('{ArrowLeft}');
		expect(top('Help')).toHaveFocus();
		await userEvent.keyboard('{Home}');
		expect(top('File')).toHaveFocus();
		await userEvent.keyboard('{End}');
		expect(top('Help')).toHaveFocus();
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it.each(['{ArrowDown}', '{Enter}', ' '])(
		'opens the menu on %s and focuses its first item',
		async (key) => {
			render(<Bar />);
			top('File').focus();
			await userEvent.keyboard(key);
			expect(top('File')).toHaveAttribute('aria-expanded', 'true');
			expect(screen.getByRole('menu', { name: 'File' })).toBeInTheDocument();
			expect(screen.getByRole('menuitem', { name: 'New' })).toHaveFocus();
		},
	);

	it('opens on Arrow Up with the last item focused', async () => {
		render(<Bar />);
		top('File').focus();
		await userEvent.keyboard('{ArrowUp}');
		expect(screen.getByRole('menuitem', { name: 'Exit' })).toHaveFocus();
	});

	it('walks the open menu with Down, skipping disabled items', async () => {
		render(<Bar />);
		top('File').focus();
		await userEvent.keyboard('{ArrowDown}{ArrowDown}');
		expect(screen.getByRole('menuitem', { name: 'Exit' })).toHaveFocus();
	});

	it('closes on Escape and returns focus to the top-level entry', async () => {
		render(<Bar />);
		top('Edit').focus();
		await userEvent.keyboard('{ArrowDown}');
		expect(screen.getByRole('menuitem', { name: 'Cut' })).toHaveFocus();
		await userEvent.keyboard('{Escape}');
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
		expect(top('Edit')).toHaveFocus();
	});

	it('switches to the neighbouring menu with Left and Right while open', async () => {
		render(<Bar />);
		top('File').focus();
		await userEvent.keyboard('{ArrowDown}{ArrowRight}');
		expect(screen.getByRole('menu', { name: 'Edit' })).toBeInTheDocument();
		expect(
			screen.queryByRole('menu', { name: 'File' }),
		).not.toBeInTheDocument();
		expect(screen.getByRole('menuitem', { name: 'Cut' })).toHaveFocus();
		await userEvent.keyboard('{ArrowLeft}');
		expect(screen.getByRole('menuitem', { name: 'New' })).toHaveFocus();
	});

	it('toggles a menu on click', async () => {
		render(<Bar />);
		await userEvent.click(top('File'));
		expect(screen.getByRole('menu', { name: 'File' })).toBeInTheDocument();
		await userEvent.click(top('File'));
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it('switches on hover only while a menu is open', async () => {
		render(<Bar />);
		await userEvent.hover(top('Edit'));
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
		await userEvent.click(top('File'));
		await userEvent.hover(top('Edit'));
		expect(screen.getByRole('menu', { name: 'Edit' })).toBeInTheDocument();
		expect(
			screen.queryByRole('menu', { name: 'File' }),
		).not.toBeInTheDocument();
	});

	it('closes on an outside click', async () => {
		render(<Bar />);
		await userEvent.click(top('File'));
		await userEvent.click(screen.getByText('outside'));
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it('runs the item handler, closes and refocuses the entry on activation', async () => {
		const onNew = vi.fn();
		render(<Bar onNew={onNew} />);
		top('File').focus();
		await userEvent.keyboard('{ArrowDown}{Enter}');
		expect(onNew).toHaveBeenCalledTimes(1);
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
		expect(top('File')).toHaveFocus();
	});

	it('stays open when a disabled item is clicked', async () => {
		render(<Bar />);
		await userEvent.click(top('File'));
		await userEvent.click(screen.getByRole('menuitem', { name: 'Print' }));
		expect(screen.getByRole('menu', { name: 'File' })).toBeInTheDocument();
	});

	it('closes when Tab leaves the menu', async () => {
		render(<Bar />);
		top('File').focus();
		await userEvent.keyboard('{ArrowDown}');
		await userEvent.tab();
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it('underlines the mnemonic and opens the menu on Alt plus the letter', () => {
		render(<Bar />);
		// eslint-disable-next-line testing-library/no-node-access
		expect(top('Edit').querySelector('span')).toHaveTextContent('E');
		expect(top('Edit')).toHaveAttribute('aria-keyshortcuts', 'Alt+E');

		fireEvent.keyDown(document.body, { key: 'e', code: 'KeyE', altKey: true });
		expect(screen.getByRole('menu', { name: 'Edit' })).toBeInTheDocument();
		expect(screen.getByRole('menuitem', { name: 'Cut' })).toHaveFocus();
	});

	it('ignores the mnemonic letter without Alt', () => {
		render(<Bar />);
		fireEvent.keyDown(document.body, { key: 'e', code: 'KeyE' });
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it('skips disabled menus', async () => {
		render(<Bar edit={{ disabled: true }} />);
		expect(top('Edit')).toBeDisabled();
		top('File').focus();
		await userEvent.keyboard('{ArrowRight}');
		expect(top('Help')).toHaveFocus();
		fireEvent.keyDown(document.body, { key: 'e', code: 'KeyE', altKey: true });
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it('reports open changes for each menu', async () => {
		const fileChange = vi.fn();
		const editChange = vi.fn();
		render(
			<Bar
				file={{ onOpenChange: fileChange }}
				edit={{ onOpenChange: editChange }}
			/>,
		);
		top('File').focus();
		await userEvent.keyboard('{ArrowDown}');
		expect(fileChange).toHaveBeenLastCalledWith(true);
		await userEvent.keyboard('{ArrowRight}');
		expect(fileChange).toHaveBeenLastCalledWith(false);
		expect(editChange).toHaveBeenLastCalledWith(true);
		await userEvent.keyboard('{Escape}');
		expect(editChange).toHaveBeenLastCalledWith(false);
		expect(fileChange).toHaveBeenCalledTimes(2);
	});

	it('supports defaultOpen and a controlled open prop', async () => {
		const { unmount } = render(<Bar edit={{ defaultOpen: true }} />);
		expect(screen.getByRole('menu', { name: 'Edit' })).toBeInTheDocument();
		unmount();

		const onOpenChange = vi.fn();
		render(<Bar file={{ open: true, onOpenChange }} />);
		expect(screen.getByRole('menu', { name: 'File' })).toBeInTheDocument();
		await userEvent.click(top('File'));
		expect(onOpenChange).toHaveBeenCalledWith(false);
		expect(screen.getByRole('menu', { name: 'File' })).toBeInTheDocument();
	});

	it('runs the consumer onKeyDown first and respects preventDefault', async () => {
		render(
			<Menubar onKeyDown={(event) => event.preventDefault()}>
				<MenubarMenu label="File">
					<MenuItem>New</MenuItem>
				</MenubarMenu>
			</Menubar>,
		);
		top('File').focus();
		await userEvent.keyboard('{ArrowDown}');
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it('forwards refs and class names', () => {
		const barRef = createRef<HTMLDivElement>();
		const menuRef = createRef<HTMLDivElement>();
		render(
			<Menubar ref={barRef} className="bar">
				<MenubarMenu ref={menuRef} label="File" className="file">
					<MenuItem>New</MenuItem>
				</MenubarMenu>
			</Menubar>,
		);
		expect(barRef.current).toBe(screen.getByRole('menubar'));
		expect(barRef.current).toHaveClass('menubar-root', 'bar');
		expect(menuRef.current).toHaveClass('menubarmenu-root', 'file');
		expect(menuRef.current).toContainElement(top('File'));
	});
});

describe('Menubar review fixes', () => {
	it('continues Tab from the menubar when a menu was open', async () => {
		render(
			<>
				<button>before</button>
				<Menubar>
					<MenubarMenu label="File">
						<MenuItem>New</MenuItem>
					</MenubarMenu>
				</Menubar>
				<button>after</button>
			</>,
		);
		screen.getByRole('menuitem', { name: 'File' }).focus();
		await userEvent.keyboard('{ArrowDown}');
		expect(screen.getByRole('menuitem', { name: 'New' })).toHaveFocus();
		await userEvent.tab();
		expect(screen.getByText('after')).toHaveFocus();
	});

	it('keeps a tab stop when the last focused menu becomes disabled', async () => {
		const bar = (fileDisabled: boolean) => (
			<Menubar>
				<MenubarMenu label="File" disabled={fileDisabled}>
					<MenuItem>New</MenuItem>
				</MenubarMenu>
				<MenubarMenu label="Edit">
					<MenuItem>Undo</MenuItem>
				</MenubarMenu>
			</Menubar>
		);
		const { rerender } = render(bar(false));
		screen.getByRole('menuitem', { name: 'File' }).focus();
		rerender(bar(true));
		expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveAttribute(
			'tabindex',
			'0',
		);
	});
});

describe('Menubar mnemonics and children', () => {
	const bar = (
		<>
			<input aria-label="Notes" />
			<Menubar>
				<>
					<MenubarMenu label="File" mnemonic="F">
						<MenuItem>New</MenuItem>
					</MenubarMenu>
					<MenubarMenu label="Edit" mnemonic="E">
						<MenuItem>Undo</MenuItem>
					</MenubarMenu>
				</>
			</Menubar>
		</>
	);

	it('leaves Alt+letter alone while typing in a text field', () => {
		render(bar);
		const input = screen.getByLabelText('Notes');
		input.focus();
		fireEvent.keyDown(input, { key: 'e', code: 'KeyE', altKey: true });
		expect(input).toHaveFocus();
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it('opens one menu at a time when menus are wrapped in a fragment', async () => {
		render(bar);
		await userEvent.click(screen.getByRole('menuitem', { name: 'File' }));
		expect(screen.getAllByRole('menu')).toHaveLength(1);
		expect(screen.getByRole('menuitem', { name: 'New' })).toBeInTheDocument();
	});
});

describe('Menubar dropdown placement', () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	const box = (left: number, top: number, width: number, height: number) =>
		({
			left,
			top,
			width,
			height,
			right: left + width,
			bottom: top + height,
			x: left,
			y: top,
			toJSON: () => ({}),
		}) as DOMRect;

	// `origin` is where a fixed element at 0,0 lands: the viewport corner, or
	// the corner of a transformed ancestor such as a Modal.
	const mockLayout = (origin: { left: number; top: number }) =>
		vi
			.spyOn(HTMLElement.prototype, 'getBoundingClientRect')
			.mockImplementation(function (this: HTMLElement) {
				if (this.classList.contains('menubarmenu-dropdown')) {
					return box(
						origin.left + parseFloat(this.style.left || '0'),
						origin.top + parseFloat(this.style.top || '0'),
						120,
						60,
					);
				}
				return box(300, 200, 40, 20);
			});

	it('opens under the entry', async () => {
		mockLayout({ left: 0, top: 0 });
		render(<Bar />);
		await userEvent.click(top('File'));
		// eslint-disable-next-line testing-library/no-node-access
		const dropdown = document.querySelector<HTMLElement>(
			'.menubarmenu-dropdown',
		);
		expect(dropdown).toHaveStyle({
			position: 'fixed',
			top: '220px',
			left: '300px',
		});
	});

	it('still opens under the entry inside a transformed ancestor', async () => {
		mockLayout({ left: 250, top: 150 });
		render(<Bar />);
		await userEvent.click(top('File'));
		// eslint-disable-next-line testing-library/no-node-access
		const dropdown = document.querySelector<HTMLElement>(
			'.menubarmenu-dropdown',
		);
		expect(dropdown).toHaveStyle({ top: '70px', left: '50px' });
		expect(dropdown?.getBoundingClientRect().top).toBe(220);
		expect(dropdown?.getBoundingClientRect().left).toBe(300);
	});
});

describe('Menubar item that prevents default', () => {
	it('keeps the menu open', async () => {
		render(
			<Menubar>
				<MenubarMenu label="View">
					<MenuItem onClick={(event) => event.preventDefault()}>
						Status Bar
					</MenuItem>
					<MenuItem>Refresh</MenuItem>
				</MenubarMenu>
			</Menubar>,
		);
		await userEvent.click(top('View'));
		await userEvent.click(top('Status Bar'));
		expect(screen.getByRole('menu')).toBeInTheDocument();

		await userEvent.click(top('Refresh'));
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});
});
