import { LiquidGlass } from 'liquid-glass-react'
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
				// 'pb-[env(safe-area-inset-bottom)]',
				className,
			)}
		>
			<LiquidGlass
				className='w-[90%] mx-auto left-1/2 -translate-x-1/2 border-t-[0.5px] border-b-[0.5px] border-black/20 dark:border-[#fff]/20 before:border-none! after:border-none!'
				mode='polar'
				blurAmount={10}
				glassTintColor='#1c1c1c'
				glassTintOpacity={0.02}
				aberrationIntensity={1}
				boxShadow='none'
			>
				<ul className='py-1 min-h-[46px] w-full flex items-center'>
					{bottomNavItems.map((item) => (
						<li key={item.to} className='flex-1 items-center'>
							<NavLink
								to={item.to}
								end={item.end}
								className={cn('flex items-center justify-center')}
							>
								{({ isActive }) => (
									<span
										className={cn(
											'flex items-center justify-center rounded-full transition-colors text-muted',
											isActive &&
												'py-2 px-3 bg-edge/20 dark:bg-edge  backdrop-blur-sm ',
										)}
									>
										{item.icon}
									</span>
								)}
							</NavLink>
						</li>
					))}
				</ul>
			</LiquidGlass>
		</nav>
	)
}
