import {
	ActivityFeed,
	RecentDeals,
	StatsGrid,
	WelcomeBanner,
} from '@/features/dashboard'
import { OverdueWidget } from '@/features/dashboard/OverdueWidget'
import { cn } from '@/shared/utils'
import { useNavigate } from 'react-router-dom'

interface DashboardProps {
	className?: string
}

export const DashboardPage = ({ className }: DashboardProps) => {
	const navigate = useNavigate()

	return (
		<div className={cn(className)}>
			<WelcomeBanner />
			<StatsGrid />

			<div
				className={cn(
					'mt-4 flex flex-col items-start',
					'xl:grid xl:grid-cols-[2fr_1fr] xl:gap-4',
				)}
			>
				<div className='flex flex-col gap-y-4'>
					<RecentDeals />
					<OverdueWidget onClick={navigate} />
				</div>
				<ActivityFeed className='w-full' />
			</div>
		</div>
	)
}
