/** @jsxImportSource theme-ui */
import {
	ForwardedRef,
	forwardRef,
	KeyboardEvent,
	useEffect,
	useId,
	useMemo,
	useRef,
	useState,
} from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import { ComponentColors } from '../../utils/getColorScheme';
import {
	AutocompleteInput,
	AutocompleteStatus,
	AutocompleteWrapper,
	ClearButton,
	SuggestionItem,
	SuggestionsList,
} from './Autocomplete.styled';

export type AutocompleteVariants = 'outlined' | 'filled';
export type AutocompleteSizes = 'small' | 'medium' | 'large' | (string & {});

export interface AutocompleteInputProps extends Omit<
	React.InputHTMLAttributes<HTMLInputElement>,
	'size' | 'value' | 'onChange'
> {
	/**
	 * Specifies the visual variant of the Autocomplete input.
	 *
	 * 'filled' - Sunken white Windows 95 field.
	 * 'outlined' - Flat white field with a plain 1px border.
	 *
	 * @default 'filled'
	 */
	variant?: AutocompleteVariants;

	/**
	 * Colour of the ring drawn around the focused input. Without it the
	 * field shows focus with its caret alone.
	 *
	 * @default undefined
	 */
	color?: ComponentColors | 'greyscale';

	/**
	 * Specifies the size of the Autocomplete input.
	 *
	 * @default 'medium'
	 */
	size?: AutocompleteSizes;

	/**
	 * Message to display when there are no suggestions.
	 *
	 * @default 'No suggestions'
	 */
	noResultsMessage?: string;
	/**
	 * Determines if the Autocomplete input should be clearable.
	 *
	 * @default true
	 */
	clearable?: boolean;
	/**
	 * Allows for custom styles using ThemeUI's sx prop.
	 */
	sx?: ThemeUICSSObject;
}

export interface AutocompleteProps extends AutocompleteInputProps {
	/**
	 * An array of strings that will be used as suggestions.
	 *
	 * @default []
	 */
	suggestions?: string[];
	/**
	 * Callback function that will be called when a suggestion is selected.
	 *
	 * @default undefined
	 */
	onSuggestionSelect?: (selected: string) => void;
	/**
	 * Controls the input value. When provided, the Autocomplete is controlled.
	 *
	 * @default undefined
	 */
	value?: string;
	/**
	 * The starting input value when the Autocomplete is uncontrolled.
	 *
	 * @default ''
	 */
	defaultValue?: string | number | readonly string[];
	/**
	 * Callback function called when the input value changes.
	 *
	 * @default undefined
	 */
	onChange?: (value: string) => void;
}

const EMPTY_SUGGESTIONS: string[] = [];

/**
 * A text field that lists matching suggestions while the user types.
 * Arrow Down and Arrow Up move through the list (and reopen it when it is
 * closed), Enter picks the highlighted suggestion and Escape closes the
 * list. The ref and any extra props go to the native `input`. `className`
 * and `sx` go to the root wrapper.
 *
 * @example
 * <Autocomplete
 * 	suggestions={['Doom', 'Duke Nukem 3D', 'Quake']}
 * 	onSuggestionSelect={(game) => console.log(game)}
 * />
 */

export const Autocomplete = forwardRef<HTMLInputElement, AutocompleteProps>(
	(
		{
			suggestions = EMPTY_SUGGESTIONS,
			onSuggestionSelect,
			value,
			defaultValue,
			onChange,
			onBlur,
			onKeyDown,
			variant = 'filled',
			size = 'medium',
			color,
			noResultsMessage = 'No suggestions',
			clearable = true,
			className,
			sx,
			...rest
		},
		ref: ForwardedRef<HTMLInputElement>,
	) => {
		const suggestionsListRef = useRef<HTMLDivElement>(null);
		const suggestionsListId = `autocomplete-suggestions-${useId()}`;
		const isControlled = value !== undefined;
		const [internalValue, setInternalValue] = useState(
			defaultValue !== undefined ? String(defaultValue) : '',
		);
		const inputValue = isControlled ? value : internalValue;

		const setInputValue = (next: string) => {
			if (!isControlled) {
				setInternalValue(next);
			}
			onChange?.(next);
		};
		const [isInteractingWithList, setIsInteractingWithList] = useState(false);
		const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1);
		// Only opened by typing, so a pre-filled or controlled value does not
		// pop the list open on mount.
		const [isOpen, setIsOpen] = useState(false);
		const showSuggestions = isOpen && Boolean(inputValue);

		const filteredSuggestions = useMemo(() => {
			const query = inputValue.toLowerCase();
			return suggestions.filter((suggestion) =>
				suggestion.toLowerCase().includes(query),
			);
		}, [inputValue, suggestions]);

		// A new list invalidates the highlighted position.
		useEffect(() => {
			setActiveSuggestionIndex(-1);
		}, [suggestions]);

		useEffect(() => {
			if (suggestionsListRef.current) {
				const listItems = Array.from(suggestionsListRef.current.childNodes);
				const targetItem = listItems[activeSuggestionIndex] as HTMLElement;

				if (targetItem) {
					const listItemTop = targetItem.offsetTop;
					const listItemBottom = listItemTop + targetItem.clientHeight;
					const listVisibleTop = suggestionsListRef.current.scrollTop;
					const listVisibleBottom =
						listVisibleTop + suggestionsListRef.current.clientHeight;

					if (listItemBottom > listVisibleBottom) {
						suggestionsListRef.current.scrollTop =
							listItemBottom - suggestionsListRef.current.clientHeight;
					} else if (listItemTop < listVisibleTop) {
						suggestionsListRef.current.scrollTop = listItemTop;
					}
				}
			}
		}, [activeSuggestionIndex]);

		const close = () => {
			setIsOpen(false);
			setActiveSuggestionIndex(-1);
		};

		const selectSuggestion = (suggestion: string) => {
			setInputValue(suggestion);
			close();
			onSuggestionSelect?.(suggestion);
		};

		const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
			setInputValue(e.target.value);
			setIsOpen(true);
			setActiveSuggestionIndex(-1);
		};

		const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
			onKeyDown?.(e);
			if (e.defaultPrevented) return;

			const count = filteredSuggestions.length;
			if (
				(e.key === 'ArrowDown' || e.key === 'ArrowUp') &&
				!isOpen &&
				inputValue
			) {
				// Reopens a list that was closed with Escape or by a selection.
				e.preventDefault();
				setIsOpen(true);
			} else if (e.key === 'ArrowDown') {
				e.preventDefault();
				if (showSuggestions && count > 0) {
					setActiveSuggestionIndex((activeSuggestionIndex + 1) % count);
				}
			} else if (e.key === 'ArrowUp') {
				e.preventDefault();
				if (showSuggestions && count > 0) {
					setActiveSuggestionIndex(
						activeSuggestionIndex > 0 ? activeSuggestionIndex - 1 : count - 1,
					);
				}
			} else if (e.key === 'Enter') {
				const active = showSuggestions
					? filteredSuggestions[activeSuggestionIndex]
					: undefined;
				// Without an active suggestion, let Enter submit the form.
				if (active !== undefined) {
					e.preventDefault();
					selectSuggestion(active);
				}
			} else if (e.key === 'Escape') {
				close();
			}
		};

		const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
			onBlur?.(e);
			if (e.defaultPrevented) return;
			if (!isInteractingWithList) {
				close();
			}
		};

		const handleListMouseDown = () => {
			setIsInteractingWithList(true);
		};

		const handleListMouseUp = () => {
			setIsInteractingWithList(false);
		};

		const optionId = (index: number) => `${suggestionsListId}-option-${index}`;
		const activeOptionId =
			showSuggestions &&
			activeSuggestionIndex >= 0 &&
			filteredSuggestions[activeSuggestionIndex]
				? optionId(activeSuggestionIndex)
				: undefined;

		return (
			<AutocompleteWrapper
				className={classNames('autocomplete-root', className, commonClassNames)}
				sx={sx}
			>
				<AutocompleteInput
					$variant={variant}
					$size={size}
					$color={color}
					ref={ref}
					className="autocomplete-input"
					{...rest}
					value={inputValue}
					onBlur={handleBlur}
					onChange={handleChange}
					onKeyDown={handleKeyDown}
					role="combobox"
					aria-expanded={showSuggestions}
					aria-controls={showSuggestions ? suggestionsListId : undefined}
					aria-autocomplete="list"
					aria-activedescendant={activeOptionId}
				/>
				{showSuggestions && (
					<SuggestionsList
						ref={suggestionsListRef}
						id={suggestionsListId}
						role="listbox"
						onMouseDown={handleListMouseDown}
						onMouseUp={handleListMouseUp}
						className="autocomplete-suggestions"
					>
						{filteredSuggestions.length > 0 ? (
							filteredSuggestions.map((suggestion, index) => (
								<SuggestionItem
									key={suggestion}
									id={optionId(index)}
									role="option"
									aria-selected={index === activeSuggestionIndex}
									$highlighted={index === activeSuggestionIndex}
									onClick={() => selectSuggestion(suggestion)}
									onMouseEnter={() => setActiveSuggestionIndex(index)}
									className={
										index === activeSuggestionIndex
											? 'active-suggestion'
											: undefined
									}
								>
									{suggestion}
								</SuggestionItem>
							))
						) : (
							<AutocompleteStatus role="status" aria-live="polite">
								{noResultsMessage}
							</AutocompleteStatus>
						)}
					</SuggestionsList>
				)}
				{clearable && inputValue && !rest.disabled && (
					<ClearButton
						type="button"
						className="autocomplete-clear-button"
						onClick={() => setInputValue('')}
						aria-label="Clear input"
					>
						×
					</ClearButton>
				)}
			</AutocompleteWrapper>
		);
	},
);

Autocomplete.displayName = 'Autocomplete';
