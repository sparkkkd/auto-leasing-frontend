import { cn } from '@/shared/utils'
import { Outlet } from 'react-router-dom'

import { Header } from '@/widgets/header/Header'
import { Sidebar } from '@/widgets/Sidebar'

interface MainLayoutProps {
	className?: string
}

export const MainLayout = ({ className }: MainLayoutProps) => {
	return (
		<div className={cn('flex min-h-screen bg-wash', className)}>
			<Sidebar />

			<div className='flex-1 flex flex-col min-w-0'>
				<Header />

				<main className='py-6 px-6'>
					<Outlet />
				</main>
			</div>
		</div>
	)
}
