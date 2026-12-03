import arrowDown from '@/assets/arrow-down.svg'
import calendarIcon from '@/assets/calendar.svg'
import nextIcon from '@/assets/nexti-icon.svg'
import { Badge } from '@/components/ui'
import { BurgerButton } from '@/components/ui/BurgerButton'
import { USER_ROLE_MAP, type UserRole } from '@/entities/user'
import { useAuth } from '@/features/auth/useAuth'

import { cn } from '@/shared/utils'
import { MobileMenu } from '@/widgets/navigation'
import { useState } from 'react'

interface headerProps {
	className?: string
}

export const Header = ({ className }: headerProps) => {
	const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false)

	const { user } = useAuth()

	const userName = user?.name || 'Пользователь'
	const userRole = user?.role || (USER_ROLE_MAP.VIEWER.label as UserRole)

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
				<div className='flex gap-x-2 items-center'>
					<span>Рабочее пространство</span>
					<img src={nextIcon} alt='>' />
					<span>Дашборд</span>
				</div>
				<div className='ml-auto flex items-center gap-x-5 relative'>
					{/* Calendar */}
					<div className='flex items-center gap-x-2'>
						<div>
							<img src={calendarIcon} alt='calendar' />
						</div>
						<div className='text-muted text-xs font-medium'>
							Суббота, 28 ноября 2026
						</div>
					</div>

					{/* Divider */}
					<div className='h-[25px] w-[1px] bg-edge' />

					{/* User */}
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
