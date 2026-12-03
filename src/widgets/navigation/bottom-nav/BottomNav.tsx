import { NavLink } from 'react-router-dom'

import { cn } from '@/shared/utils'
import { bottomNavItems } from './'

interface BottomNavProps {
	className?: string
}

export const BottomNav = ({ className }: BottomNavProps) => {
	return (
		<nav
			className={cn(
				'fixed bottom-[10px] left-[8px] right-[8px] z-40 lg:hidden',
				'border-white/20 border-t border-b bg-[#1C1C1C]/30 backdrop-blur-[3px]',
				'rounded-2xl',
				'pb-[env(safe-area-inset-bottom)]',
				className,
			)}
		>
			<ul className='flex items-center'>
				{bottomNavItems.map((item) => (
					<li key={item.to} className='flex-1 items-center py-2'>
						<NavLink
							to={item.to}
							end={item.end}
							className={cn('flex items-center justify-center')}
						>
							{({ isActive }) => (
								<span
									className={cn(
										'flex items-center justify-center rounded-full transition-colors text-white',
										isActive &&
											'py-2 px-3 bg-[#1C1C1C]/5  backdrop-blur-sm text-white',
									)}
								>
									{item.icon}
								</span>
							)}
						</NavLink>
					</li>
				))}
			</ul>
		</nav>
	)
}
