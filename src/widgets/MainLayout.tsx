import { cn } from '@/shared/utils'

import { useBreadcrumbs } from '@/shared/hooks'

import { AnimatedOutlet } from '@/shared/components/AnimatedOutlet'
import { BottomNav, Sidebar } from '@/widgets/navigation'
import { Header } from './header'

interface MainLayoutProps {
	className?: string
}

export const MainLayout = ({ className }: MainLayoutProps) => {
	useBreadcrumbs()

	return (
		<div
			className={cn('min-h-screen flex ', className)}
			style={{
				paddingTop: 'env(safe-area-inset-top)',
				paddingBottom: 'env(safe-area-inset-bottom)',
				paddingLeft: 'env(safe-area-inset-left)',
				paddingRight: 'env(safe-area-inset-right)',
			}}
		>
			<Sidebar className='hidden lg:flex fixed top-0 left-0' />

			<div className='flex-1 flex flex-col min-w-0'>
				<Header className='hidden lg:flex' />

				<main
					className={cn('px-2 pt-4 pb-[80px]', 'lg:py-6 lg:px-6 lg:pl-[242px]')}
				>
					<AnimatedOutlet />
				</main>
			</div>

			<BottomNav />
		</div>
	)
}
