import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Autocomplete } from '../Autocomplete';

describe('Autocomplete', () => {
	it('filters suggestions as the user types', async () => {
		render(<Autocomplete suggestions={['Apple', 'Banana', 'Cherry']} />);
		await userEvent.type(screen.getByRole('combobox'), 'an');
		expect(screen.getByRole('option', { name: 'Banana' })).toBeInTheDocument();
		expect(screen.queryByRole('option', { name: 'Apple' })).toBeNull();
	});

	it('does not loop or crash when suggestions is omitted', async () => {
		render(<Autocomplete />);
		await userEvent.type(screen.getByRole('combobox'), 'abc');
		expect(screen.getByRole('combobox')).toHaveValue('abc');
		expect(screen.getByRole('status')).toHaveTextContent('No suggestions');
	});

	it('stays closed on mount with a controlled value', () => {
		render(<Autocomplete value="App" suggestions={['Apple']} />);
		expect(screen.queryByRole('listbox')).toBeNull();
	});

	it('selects with the keyboard and reports the suggestion', async () => {
		const onSelect = vi.fn();
		render(
			<Autocomplete suggestions={['Apple']} onSuggestionSelect={onSelect} />,
		);
		await userEvent.type(screen.getByRole('combobox'), 'a{ArrowDown}{Enter}');
		expect(onSelect).toHaveBeenCalledWith('Apple');
		expect(screen.getByRole('combobox')).toHaveValue('Apple');
		expect(screen.queryByRole('listbox')).toBeNull();
	});

	it('keeps its own key handling when the consumer passes onKeyDown', async () => {
		const onKeyDown = vi.fn();
		render(<Autocomplete suggestions={['Apple']} onKeyDown={onKeyDown} />);
		await userEvent.type(screen.getByRole('combobox'), 'a{ArrowDown}');
		expect(onKeyDown).toHaveBeenCalled();
		expect(screen.getByRole('option', { name: 'Apple' })).toHaveAttribute(
			'aria-selected',
			'true',
		);
	});

	it('lets Enter submit the form when no suggestion is active', async () => {
		const onSubmit = vi.fn((e) => e.preventDefault());
		render(
			<form onSubmit={onSubmit}>
				<Autocomplete suggestions={['Apple']} />
			</form>,
		);
		await userEvent.type(screen.getByRole('combobox'), 'zzz{Enter}');
		expect(onSubmit).toHaveBeenCalled();
	});
});

describe('Autocomplete with changing suggestions', () => {
	it('drops the highlight when the list changes', async () => {
		const { rerender } = render(
			<Autocomplete suggestions={['Apple', 'Apricot']} />,
		);
		await userEvent.type(screen.getByRole('combobox'), 'a{ArrowDown}');
		rerender(<Autocomplete suggestions={['Apricot', 'Apple']} />);
		await userEvent.keyboard('{Enter}');
		expect(screen.getByRole('combobox')).toHaveValue('a');
	});
});

describe('Autocomplete list and clear button', () => {
	const games = ['Doom', 'Duke Nukem 3D', 'Quake'];

	it('points aria-activedescendant at the highlighted option', async () => {
		render(<Autocomplete suggestions={games} />);
		const input = screen.getByRole('combobox');
		expect(input).toHaveAttribute('aria-expanded', 'false');
		await userEvent.type(input, 'd');
		expect(input).toHaveAttribute('aria-expanded', 'true');
		expect(input).not.toHaveAttribute('aria-activedescendant');
		await userEvent.keyboard('{ArrowDown}');
		const active = screen.getByRole('option', { selected: true });
		expect(active).toHaveTextContent('Doom');
		expect(input).toHaveAttribute('aria-activedescendant', active.id);
	});

	it('closes on Escape and reopens with Arrow Down', async () => {
		render(<Autocomplete suggestions={games} />);
		const input = screen.getByRole('combobox');
		await userEvent.type(input, 'd');
		await userEvent.keyboard('{Escape}');
		expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
		expect(input).toHaveValue('d');
		await userEvent.keyboard('{ArrowDown}');
		expect(screen.getByRole('listbox')).toBeInTheDocument();
		// The first press only opens the list.
		expect(input).not.toHaveAttribute('aria-activedescendant');
	});

	it('stays closed on Arrow Down while the field is empty', async () => {
		render(<Autocomplete suggestions={games} />);
		await userEvent.click(screen.getByRole('combobox'));
		await userEvent.keyboard('{ArrowDown}');
		expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
	});

	it('shows the no results message', async () => {
		render(<Autocomplete suggestions={games} noResultsMessage="Nothing" />);
		await userEvent.type(screen.getByRole('combobox'), 'zzz');
		expect(screen.getByRole('status')).toHaveTextContent('Nothing');
	});

	it('clears an uncontrolled value and reports it', async () => {
		const onChange = vi.fn();
		render(
			<Autocomplete
				suggestions={games}
				defaultValue="Quake"
				onChange={onChange}
			/>,
		);
		await userEvent.click(screen.getByRole('button', { name: 'Clear input' }));
		expect(onChange).toHaveBeenCalledWith('');
		expect(screen.getByRole('combobox')).toHaveValue('');
		expect(screen.queryByRole('button')).not.toBeInTheDocument();
	});

	it('leaves a controlled value alone until the prop changes', async () => {
		const onChange = vi.fn();
		render(<Autocomplete suggestions={games} value="Do" onChange={onChange} />);
		await userEvent.type(screen.getByRole('combobox'), 'o');
		expect(onChange).toHaveBeenCalledWith('Doo');
		expect(screen.getByRole('combobox')).toHaveValue('Do');
	});

	it('selects a clicked suggestion', async () => {
		const onSuggestionSelect = vi.fn();
		render(
			<Autocomplete
				suggestions={games}
				onSuggestionSelect={onSuggestionSelect}
			/>,
		);
		await userEvent.type(screen.getByRole('combobox'), 'qu');
		await userEvent.click(screen.getByRole('option', { name: 'Quake' }));
		expect(onSuggestionSelect).toHaveBeenCalledWith('Quake');
		expect(screen.getByRole('combobox')).toHaveValue('Quake');
		expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
	});

	it('forwards the ref to the input and the class to the root', () => {
		const ref = createRef<HTMLInputElement>();
		const { container } = render(<Autocomplete ref={ref} className="mine" />);
		expect(ref.current).toBe(screen.getByRole('combobox'));
		// eslint-disable-next-line testing-library/no-node-access
		expect(container.firstChild).toHaveClass('autocomplete-root', 'mine');
	});
});

describe('Autocomplete color', () => {
	// Emotion writes its rules into style elements in the document head.
	const focusRules = (input: HTMLElement) => {
		const styles = Array.from(
			// eslint-disable-next-line testing-library/no-node-access
			document.querySelectorAll('style[data-emotion]'),
			(style) => style.textContent ?? '',
		).join('');
		return input.className
			.split(' ')
			.flatMap((name) =>
				Array.from(
					styles.matchAll(new RegExp(`\\.${name}:focus\\{([^}]*)\\}`, 'g')),
					(match) => match[1],
				),
			)
			.join('');
	};

	it('draws no coloured focus ring by default', () => {
		render(<Autocomplete />);
		expect(focusRules(screen.getByRole('combobox'))).not.toContain('solid');
	});

	it('applies an explicit color to the focused field', () => {
		render(<Autocomplete variant="outlined" color="error" />);
		const rules = focusRules(screen.getByRole('combobox'));
		expect(rules).toContain('outline:1px solid #800000');
		expect(rules).toContain('border-color:#800000');
	});
});
