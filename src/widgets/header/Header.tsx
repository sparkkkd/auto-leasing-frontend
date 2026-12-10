import { useState } from 'react'

import { USER_ROLE_MAP, type UserRole } from '@/entities/user'
import { useAuth } from '@/features/auth/useAuth'
import { cn } from '@/shared/utils'

import arrowDown from '@/assets/arrow-down.svg'
import calendarIcon from '@/assets/calendar.svg'
import nextIcon from '@/assets/nexti-icon.svg'
import { Badge, BurgerButton } from '@/components/ui'
import { useBreadcrumbsStore } from '@/store/breadcrumbsStore'
import { MobileMenu } from '@/widgets/navigation'
import { Link } from 'react-router-dom'

interface headerProps {
	className?: string
}

export const Header = ({ className }: headerProps) => {
	const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false)

	const { breadcrumbs } = useBreadcrumbsStore()

	const { user } = useAuth()

	const userName = user?.name || 'Пользователь'
	const userRole = user?.role || (USER_ROLE_MAP.VIEWER.label as UserRole)

	const formattedDate = new Intl.DateTimeFormat('ru-RU', {
		weekday: 'long',
		day: 'numeric',
		month: 'long',
		year: 'numeric',
	})
		.format(new Date())
		.replace(/^./, (str) => str.toUpperCase())

	return (
		<header className={cn('lg:pl-[206px]')}>
			<BurgerButton
				className='fixed right-2 top-2 z-40'
				onClick={() => setIsMenuOpen(true)}
				isMenuOpen={isMenuOpen}
			/>
			<MobileMenu
				isOpen={isMenuOpen}
				onClose={() => setIsMenuOpen(false)}
				userName={userName}
				userRole={userRole}
			/>

			<div
				className={cn(
					'hidden py-[10px] px-7 lg:flex items-center bg-white',
					className,
				)}
			>
				{/* Breadcrumbs */}
				<nav className='flex gap-x-2 items-center text-sm'>
					{breadcrumbs.map((crumb, index) => {
						const isLast = index === breadcrumbs.length - 1

						return (
							<span key={index} className='flex items-center gap-x-2'>
								{index > 0 && (
									<img src={nextIcon} alt='>' className='w-4 h-4 opacity-60' />
								)}

								{!isLast && crumb.path ? (
									<Link
										to={crumb.path}
										className='text-muted hover:text-ink transition-colors'
									>
										{crumb.label}
									</Link>
								) : (
									<span className='text-ink font-medium'>{crumb.label}</span>
								)}
							</span>
						)
					})}
				</nav>

				<div className='ml-auto flex items-center gap-x-5 relative'>
					{/* Calendar */}
					<div className='flex items-center gap-x-2'>
						<div>
							<img src={calendarIcon} alt='calendar' />
						</div>
						<div className='text-muted text-xs font-medium'>
							{formattedDate}
						</div>
					</div>

					<div className='h-[25px] w-[1px] bg-edge' />

					<div className='flex items-center gap-x-2'>
						<div className='w-[40px] h-[40px] flex items-center justify-center bg-[#E8EDE2] rounded-full font-semibold'>
							{userName[0].toUpperCase()}
						</div>
						<div className='flex flex-col items-start gap-y-[2px]'>
							<div className='text-[12px] font-bold'>{userName}</div>
							<Badge variant={USER_ROLE_MAP[userRole].variant}>
								{USER_ROLE_MAP[userRole].label}
							</Badge>
						</div>

						<div>
							<img src={arrowDown} alt='down' />
						</div>
					</div>
				</div>
			</div>
		</header>
	)
}
