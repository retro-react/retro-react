/** @jsxImportSource theme-ui */
import {
	ForwardedRef,
	forwardRef,
	useEffect,
	useId,
	useRef,
	useState,
} from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import { usePrefersReducedMotion } from '../../utils/usePrefersReducedMotion';
import * as Sc from './DocumentUpload.styled';

const mergeRefs =
	<T,>(...refs: Array<ForwardedRef<T> | undefined>) =>
	(node: T | null) => {
		refs.forEach((ref) => {
			if (!ref) return;
			if (typeof ref === 'function') {
				ref(node);
			} else {
				ref.current = node;
			}
		});
	};

export type UploadColor =
	| 'primary'
	| 'secondary'
	| 'success'
	| 'error'
	| 'warn'
	| 'greyscale'
	| 'greyscale-dark';

export interface DocumentUploadProps extends Omit<
	React.InputHTMLAttributes<HTMLInputElement>,
	'onChange'
> {
	/**
	 * The color of the dotted rectangle shown while a file is dragged over
	 * the well. The default draws it black.
	 * @default 'primary'
	 */
	color?: UploadColor;
	/**
	 * The file types that the DocumentUpload accepts.
	 * @example '.jpg,.png,.doc,.pdf'
	 */
	accept?: string;
	/**
	 * Theme-ui styling properties, applied to the root drop zone.
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
	/**
	 * Called with the file when one is picked or dropped, and with `null`
	 * when it is removed.
	 *
	 * @default undefined
	 */
	onChange?: (file: File | null) => void;
	/**
	 * Shows an indeterminate progress bar in place of the prompt or the file.
	 *
	 * @default false
	 */
	isUploading?: boolean;
}

// A plain document sheet with a folded corner.
const FileIcon = () => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="32"
		height="32"
		viewBox="0 0 32 32"
		aria-hidden="true"
	>
		<path d="M6 2h14l6 6v22H6z" fill="#000" />
		<path d="M7 3h12.6L25 8.4V29H7z" fill="#fff" />
		<path d="M19 3h1v6h6v1h-7z" fill="#000" />
		<path
			d="M10 13h12v1H10zM10 16h12v1H10zM10 19h12v1H10zM10 22h8v1h-8z"
			fill="#808080"
		/>
	</svg>
);

const formatBytes = (bytes: number, decimals = 2) => {
	if (bytes === 0) return '0 bytes';
	const k = 1024;
	const sizes = ['bytes', 'KB', 'MB', 'GB'];
	// Anything past the last unit is still shown in that unit.
	const i = Math.min(
		sizes.length - 1,
		Math.floor(Math.log(bytes) / Math.log(k)),
	);
	return `${parseFloat((bytes / Math.pow(k, i)).toFixed(Math.max(0, decimals)))} ${sizes[i]}`;
};

const getFileExtension = (filename: string) =>
	filename.split('.').pop()?.toUpperCase() || 'FILE';

const BAR_LENGTH = 20;
const SEGMENT_LENGTH = 5;

// The component is never told how far an upload is, so the bar is
// indeterminate: a segment that sweeps across, with no percentage.
const ProgressBar = () => {
	const reducedMotion = usePrefersReducedMotion();
	const [tick, setTick] = useState(0);

	useEffect(() => {
		if (reducedMotion) return;
		const interval = setInterval(() => setTick((prev) => prev + 1), 200);
		return () => clearInterval(interval);
	}, [reducedMotion]);

	const start = tick % (BAR_LENGTH - SEGMENT_LENGTH + 1);

	return (
		<Sc.ProgressWrapper>
			<Sc.ProgressText>
				Uploading{reducedMotion ? '...' : '.'.repeat(tick % 4)}
			</Sc.ProgressText>
			<Sc.ProgressBar role="progressbar" aria-label="Uploading">
				{Array.from({ length: BAR_LENGTH }, (_, i) => (
					<Sc.ProgressBlock
						key={i}
						$filled={
							reducedMotion || (i >= start && i < start + SEGMENT_LENGTH)
						}
					/>
				))}
			</Sc.ProgressBar>
		</Sc.ProgressWrapper>
	);
};

/**
 * A file upload field for a single file. Pick a file or drop one on it.
 * It shows the selected file with a remove button, and calls `onChange`
 * with the file (or `null` when it is removed). The ref and any extra props
 * go to the native file input. `className` and `sx` go to the drop zone.
 *
 * @example
 * <DocumentUpload accept=".pdf,.doc" onChange={(file) => setFile(file)} />
 */
export const DocumentUpload = forwardRef<HTMLInputElement, DocumentUploadProps>(
	(
		{
			sx,
			className,
			color = 'primary',
			onChange,
			isUploading = false,
			...rest
		},
		ref,
	) => {
		const [file, setFile] = useState<File | null>(null);
		const [isDragOver, setIsDragOver] = useState(false);
		const [isPressed, setIsPressed] = useState(false);
		const inputRef = useRef<HTMLInputElement>(null);
		const generatedId = useId();
		const fieldId = rest.id || generatedId;
		const disabled = !!rest.disabled;

		const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
			const selectedFile = event.target.files?.[0] || null;
			setFile(selectedFile);
			if (onChange) onChange(selectedFile);
		};

		const handleDragOver = (e: React.DragEvent) => {
			e.preventDefault();
			e.stopPropagation();
			if (disabled) return;
			setIsDragOver(true);
		};

		const handleDragLeave = (e: React.DragEvent) => {
			e.preventDefault();
			e.stopPropagation();
			setIsDragOver(false);
		};

		const handleDrop = (e: React.DragEvent) => {
			e.preventDefault();
			e.stopPropagation();
			setIsDragOver(false);
			if (disabled) return;

			const droppedFile = e.dataTransfer.files[0];
			if (droppedFile && inputRef.current) {
				const dt = new DataTransfer();
				dt.items.add(droppedFile);
				inputRef.current.files = dt.files;

				setFile(droppedFile);
				if (onChange) onChange(droppedFile);
			}
		};

		const removeFile = (e: React.MouseEvent<HTMLButtonElement>) => {
			e.stopPropagation();
			e.preventDefault();

			if (inputRef.current) {
				inputRef.current.value = '';
				// The button is about to unmount; keep focus inside the field.
				inputRef.current.focus();
			}
			setFile(null);
			if (onChange) onChange(null);
		};

		return (
			<Sc.DropzoneWrapper
				as="label"
				htmlFor={fieldId}
				sx={sx}
				$hasFile={!!file}
				$isDragOver={isDragOver}
				$isPressed={isPressed}
				$isUploading={isUploading}
				$disabled={disabled}
				$color={color}
				className={classNames(
					'document-upload-root',
					className,
					commonClassNames,
				)}
				onDragOver={handleDragOver}
				onDragLeave={handleDragLeave}
				onDrop={handleDrop}
				onMouseDown={() => setIsPressed(!disabled)}
				onMouseUp={() => setIsPressed(false)}
				onMouseLeave={() => setIsPressed(false)}
			>
				<Sc.HiddenInput
					type="file"
					ref={mergeRefs(inputRef, ref)}
					onChange={handleFileChange}
					{...rest}
					id={fieldId}
				/>
				<Sc.FocusRing aria-hidden="true" />

				{isUploading ? (
					<ProgressBar />
				) : !file ? (
					<Sc.UploadPrompt>
						<Sc.UploadText>
							{isDragOver ? 'Drop file here' : 'Click to browse'}
						</Sc.UploadText>
						<Sc.SubText>or drag and drop</Sc.SubText>
					</Sc.UploadPrompt>
				) : (
					<Sc.FileSelectedWrapper>
						<FileIcon />
						<Sc.FileInfo>
							<Sc.FileHeader>
								<Sc.FileType $color={color}>
									[{getFileExtension(file.name)}]
								</Sc.FileType>
								<Sc.FileStatus>Ready</Sc.FileStatus>
							</Sc.FileHeader>
							<Sc.FileName title={file.name}>{file.name}</Sc.FileName>
							<Sc.FileSize>{formatBytes(file.size)}</Sc.FileSize>
							<Sc.FileDate>
								{new Date(file.lastModified).toLocaleDateString('en-US', {
									year: '2-digit',
									month: '2-digit',
									day: '2-digit',
								})}
							</Sc.FileDate>
						</Sc.FileInfo>
						<Sc.RemoveButton
							type="button"
							onClick={removeFile}
							onMouseDown={(e) => e.stopPropagation()}
							disabled={disabled}
							title="Remove file"
							aria-label="Remove file"
							$color={color}
						>
							<Sc.ButtonLabel>Remove</Sc.ButtonLabel>
						</Sc.RemoveButton>
					</Sc.FileSelectedWrapper>
				)}
			</Sc.DropzoneWrapper>
		);
	},
);

DocumentUpload.displayName = 'DocumentUpload';
