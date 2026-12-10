/** @jsxImportSource theme-ui */
import styled from '@emotion/styled';
import { forwardRef, type ReactNode } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import { TaskbarButton } from '../taskbar/Taskbar';
import { useWindowManager } from './WindowManager';
import type { ManagedWindowState } from './windowManagerState';

export interface TaskbarWindowListProps<
	TData = unknown,
> extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The label of a window's button.
	 *
	 * @default the window's `title`, else its id
	 */
	getLabel?: (win: ManagedWindowState<TData>) => ReactNode;
	/**
	 * The 16px icon of a window's button.
	 *
	 * @default undefined
	 */
	getIcon?: (win: ManagedWindowState<TData>) => ReactNode;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

const List = styled.div`
	display: flex;
	flex: 1;
	align-items: center;
	gap: 3px;
	min-width: 0;
`;

/**
 * One `TaskbarButton` per window of the nearest `WindowManager`, in the
 * order the windows were opened. The active window's button is pressed in.
 * Clicking it minimizes the window; clicking any other button restores that
 * window and brings it to the front. Put it inside a `Taskbar`, after the
 * `StartMenu`.
 *
 * @example
 * <Taskbar>
 * 	<StartMenu>...</StartMenu>
 * 	<TaskbarWindowList getIcon={(win) => <AppIcon />} />
 * </Taskbar>
 */
export const TaskbarWindowList = forwardRef<
	HTMLDivElement,
	TaskbarWindowListProps<any>
>(({ className, getLabel, getIcon, sx, ...rest }, ref) => {
	const { state, activeId, activate, minimize } = useWindowManager();

	return (
		<List
			ref={ref}
			role="group"
			aria-label="Open windows"
			sx={sx}
			className={classNames(
				'taskbarwindowlist-root',
				className,
				commonClassNames,
			)}
			{...rest}
		>
			{state.windows.map((win) => {
				const active = win.id === activeId;
				return (
					<TaskbarButton
						key={win.id}
						active={active}
						icon={getIcon?.(win)}
						className="taskbarwindowlist-button"
						data-window-id={win.id}
						onClick={() => (active ? minimize(win.id) : activate(win.id))}
					>
						{getLabel ? getLabel(win) : (win.title ?? win.id)}
					</TaskbarButton>
				);
			})}
		</List>
	);
}) as (<TData = unknown>(
	props: TaskbarWindowListProps<TData> & React.RefAttributes<HTMLDivElement>,
) => React.ReactElement) & { displayName?: string };

TaskbarWindowList.displayName = 'TaskbarWindowList';
