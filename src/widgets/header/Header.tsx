import arrowDown from '@/assets/arrow-down.svg'
import calendarIcon from '@/assets/calendar.svg'
import nextIcon from '@/assets/nexti-icon.svg'
import { Badge } from '@/components/ui'

import { cn } from '@/shared/utils'

interface headerProps {
	className?: string
}

export const Header = ({ className }: headerProps) => {
	return (
		<header
			className={cn('py-[10px] px-7 flex items-center bg-white', className)}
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
					<div className='p-[8.5px] bg-[#E8EDE2] rounded-full font-semibold'>
						ИИ
					</div>
					<div className='flex flex-col items-start gap-y-[2px]'>
						<div className='text-[12px] font-bold'>Иван Иванов</div>
						<Badge variant='danger'>Admin</Badge>
					</div>

					<div>
						<img src={arrowDown} alt='down' />
					</div>
				</div>
			</div>
		</header>
	)
}
