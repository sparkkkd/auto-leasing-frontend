import welcomeCarImage from '@/assets/welcome-car.svg'
import { cn } from '@/shared/utils'
import { useAuthStore } from '@/store/authStore'

interface WelcomeBannerProps {
	className?: string
}

export const WelcomeBanner = ({ className }: WelcomeBannerProps) => {
	const { user } = useAuthStore()

	return (
		<div
			className={cn(
				'py-4 px-3 relative w-full flex flex-col gap-y-1 bg-white overflow-hidden rounded-lg shadow-soft',
				'lg:py-8 lg:px-7 lg:gap-y-1.5 lg:rounded-xl',
				className,
			)}
		>
			<span className={cn('text-xl font-bold', 'lg:text-[36px]')}>
				Добрый день, {user?.name}
			</span>
			<span className={cn('text-sm', 'lg:text-[20px]')}>
				Вот сводка по системе на сегодня
			</span>
			<img
				className={cn(
					'absolute',
					'w-[150px] h-[50px] bottom-[-8px] right-[-25px]',
					'lg:top-0 lg:right-0 lg:w-[354px] lg:h-[186px]',
					'xl:w-[518px]',
				)}
				src={welcomeCarImage}
				alt=''
			/>
		</div>
	)
}
