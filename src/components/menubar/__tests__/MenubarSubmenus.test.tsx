import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRef } from 'react';
import { MenuItem } from '../../menu';
import { Menubar, MenubarMenu, MenubarProps } from '../Menubar';

const item = (name: string) => screen.getByRole('menuitem', { name });

const Bar = ({
	onZoom,
	...props
}: Partial<MenubarProps> & { onZoom?: () => void }) => (
	<>
		<textarea aria-label="Document" />
		<Menubar {...props}>
			<MenubarMenu label="View" mnemonic="V">
				<MenuItem checked>Status Bar</MenuItem>
				<MenuItem
					submenu={
						<>
							<MenuItem onClick={onZoom}>Zoom In</MenuItem>
							<MenuItem submenu={<MenuItem>Mono</MenuItem>}>Font</MenuItem>
						</>
					}
				>
					Text Size
				</MenuItem>
			</MenubarMenu>
			<MenubarMenu label="Help" mnemonic="H">
				<MenuItem>About</MenuItem>
			</MenubarMenu>
		</Menubar>
	</>
);

describe('Menubar with enriched items', () => {
	it('focuses a check box item first when it leads the dropdown', async () => {
		render(<Bar />);
		item('View').focus();
		await userEvent.keyboard('{ArrowDown}');
		expect(screen.getByRole('menuitemcheckbox')).toHaveFocus();
	});

	it('closes the dropdown when a check box item is chosen', async () => {
		render(<Bar />);
		await userEvent.click(item('View'));
		await userEvent.click(screen.getByRole('menuitemcheckbox'));
		expect(item('View')).toHaveAttribute('aria-expanded', 'false');
		expect(item('View')).toHaveFocus();
	});

	it('keeps the dropdown open for an item with a submenu', async () => {
		render(<Bar />);
		await userEvent.click(item('View'));
		await userEvent.click(item('Text Size'));
		expect(item('View')).toHaveAttribute('aria-expanded', 'true');
		expect(item('Text Size')).toHaveAttribute('aria-expanded', 'true');
	});

	it('runs a nested item, closes everything and focuses the title', async () => {
		const onZoom = vi.fn();
		render(<Bar onZoom={onZoom} />);
		item('View').focus();
		await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowRight}');
		expect(item('Zoom In')).toHaveFocus();
		await userEvent.keyboard('{Enter}');
		expect(onZoom).toHaveBeenCalledTimes(1);
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
		expect(item('View')).toHaveFocus();
	});

	it('closes two levels of submenus one at a time with Escape', async () => {
		render(<Bar />);
		item('View').focus();
		await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowRight}{End}');
		await userEvent.keyboard('{ArrowRight}');
		expect(item('Mono')).toHaveFocus();
		await userEvent.keyboard('{Escape}');
		expect(item('Font')).toHaveFocus();
		await userEvent.keyboard('{Escape}');
		expect(item('Text Size')).toHaveFocus();
		await userEvent.keyboard('{Escape}');
		expect(item('View')).toHaveFocus();
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it('moves to the next menu on Right from an item without a submenu', async () => {
		render(<Bar />);
		item('View').focus();
		await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowRight}');
		await userEvent.keyboard('{ArrowRight}');
		expect(item('About')).toHaveFocus();
		expect(item('Help')).toHaveAttribute('aria-expanded', 'true');
	});

	it('opens a submenu with its mnemonic letter', async () => {
		render(
			<Menubar>
				<MenubarMenu label="File">
					<MenuItem mnemonic="n" submenu={<MenuItem>Folder</MenuItem>}>
						New
					</MenuItem>
				</MenubarMenu>
			</Menubar>,
		);
		item('File').focus();
		await userEvent.keyboard('{ArrowDown}n');
		expect(item('Folder')).toHaveFocus();
	});
});

describe('Menubar returnFocus', () => {
	it('returns focus to the element focused before the menubar', async () => {
		render(<Bar returnFocus="previous" />);
		const doc = screen.getByRole('textbox', { name: 'Document' });
		doc.focus();
		await userEvent.click(item('View'));
		await userEvent.click(screen.getByRole('menuitemcheckbox'));
		expect(doc).toHaveFocus();
	});

	it('returns focus to the element focused before an Alt shortcut', async () => {
		render(<Bar returnFocus="previous" />);
		const doc = screen.getByRole('textbox', { name: 'Document' });
		doc.focus();
		// Alt+V from a text field types a character, so start from the bar.
		fireEvent.keyDown(document.body, { key: 'v', altKey: true });
		expect(screen.getByRole('menuitemcheckbox')).toHaveFocus();
		await userEvent.keyboard('{Enter}');
		expect(doc).toHaveFocus();
	});

	it('moves focus to a given element', async () => {
		const Target = () => {
			const ref = useRef<HTMLButtonElement>(null);
			return (
				<>
					<button ref={ref}>Canvas</button>
					<Bar returnFocus={ref} />
				</>
			);
		};
		render(<Target />);
		await userEvent.click(item('Help'));
		await userEvent.click(item('About'));
		expect(screen.getByRole('button', { name: 'Canvas' })).toHaveFocus();
	});

	it('still returns to the title on Escape', async () => {
		render(<Bar returnFocus="previous" />);
		screen.getByRole('textbox').focus();
		await userEvent.click(item('View'));
		await userEvent.keyboard('{Escape}');
		expect(item('View')).toHaveFocus();
	});
});

const TwoWindows = () => (
	<>
		<div className="window-root" data-testid="one">
			<Menubar mnemonicScope="window">
				<MenubarMenu label="File" mnemonic="F">
					<MenuItem>One</MenuItem>
				</MenubarMenu>
			</Menubar>
			<button>in one</button>
		</div>
		<div className="window-root" data-testid="two">
			<Menubar mnemonicScope="window">
				<MenubarMenu label="File" mnemonic="F">
					<MenuItem>Two</MenuItem>
				</MenubarMenu>
			</Menubar>
			<button>in two</button>
		</div>
		<button>between</button>
	</>
);

describe('Menubar mnemonic scope', () => {
	it('answers Alt+letter from anywhere on the page by default', async () => {
		render(
			<>
				<div>
					<Bar />
				</div>
				<button>elsewhere</button>
			</>,
		);
		screen.getByRole('button', { name: 'elsewhere' }).focus();
		await userEvent.keyboard('{Alt>}h{/Alt}');
		expect(item('About')).toHaveFocus();
	});

	it('answers Alt+letter only in the window that has focus with a window scope', async () => {
		render(<TwoWindows />);
		screen.getByRole('button', { name: 'in two' }).focus();
		await userEvent.keyboard('{Alt>}f{/Alt}');
		expect(item('Two')).toHaveFocus();
		expect(screen.queryByText('One')).not.toBeInTheDocument();
	});

	it('ignores Alt+letter from outside every scope', async () => {
		render(<TwoWindows />);
		screen.getByRole('button', { name: 'between' }).focus();
		await userEvent.keyboard('{Alt>}f{/Alt}');
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it('uses a scope passed as a ref', async () => {
		const Scoped = () => {
			const scope = useRef<HTMLDivElement>(null);
			return (
				<>
					<div ref={scope}>
						<button>editor</button>
					</div>
					<div>
						<Menubar mnemonicScope={scope}>
							<MenubarMenu label="File" mnemonic="F">
								<MenuItem>Open</MenuItem>
							</MenubarMenu>
						</Menubar>
						<button>beside</button>
					</div>
				</>
			);
		};
		render(<Scoped />);
		screen.getByRole('button', { name: 'beside' }).focus();
		await userEvent.keyboard('{Alt>}f{/Alt}');
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
		screen.getByRole('button', { name: 'editor' }).focus();
		await userEvent.keyboard('{Alt>}f{/Alt}');
		expect(item('Open')).toHaveFocus();
	});

	it('lets the only menubar answer when nothing has focus', () => {
		render(<Bar />);
		fireEvent.keyDown(document.body, { key: 'h', altKey: true });
		expect(item('About')).toHaveFocus();
	});

	it('ignores Alt+letter with nothing focused when there are two menubars', () => {
		render(<TwoWindows />);
		fireEvent.keyDown(document.body, { key: 'f', altKey: true });
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});
});
