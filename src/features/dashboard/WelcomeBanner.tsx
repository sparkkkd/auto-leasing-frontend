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
				'py-8 px-7 relative w-full flex flex-col gap-y-1.5 bg-panel rounded-xl text-white overflow-hidden',
				className,
			)}
		>
			<span className='font-bold text-[36px]'>Добрый день, {user?.name}</span>
			<span className='text-[20px]'>Вот сводка по системе на сегодня</span>
			<img
				className='absolute right-0 top-0 w-[518px] h-[186px]'
				src={welcomeCarImage}
				alt=''
			/>
		</div>
	)
}
