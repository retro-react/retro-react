import { render } from '@testing-library/react';
import { createRef } from 'react';
import {
	FlexibleLayout,
	LayoutFooter,
	LayoutHeader,
	LayoutMain,
	LayoutSidebarLeft,
	LayoutSidebarRight,
} from '../FlexibleLayout';

describe('FlexibleLayout', () => {
	it('forwards refs to every layout part', () => {
		const refs = {
			header: createRef<HTMLDivElement>(),
			footer: createRef<HTMLDivElement>(),
			left: createRef<HTMLDivElement>(),
			right: createRef<HTMLDivElement>(),
			main: createRef<HTMLDivElement>(),
		};
		render(
			<FlexibleLayout>
				<LayoutHeader ref={refs.header}>header</LayoutHeader>
				<LayoutSidebarLeft ref={refs.left}>left</LayoutSidebarLeft>
				<LayoutMain ref={refs.main}>main</LayoutMain>
				<LayoutSidebarRight ref={refs.right}>right</LayoutSidebarRight>
				<LayoutFooter ref={refs.footer}>footer</LayoutFooter>
			</FlexibleLayout>,
		);
		expect(refs.header.current).toHaveClass('flexible-layout-header');
		expect(refs.footer.current).toHaveClass('flexible-layout-footer');
		expect(refs.left.current).toHaveClass('flexible-layout-sidebar-left');
		expect(refs.right.current).toHaveClass('flexible-layout-sidebar-right');
		expect(refs.main.current).toHaveClass('flexible-layout-main-content');
	});
});
