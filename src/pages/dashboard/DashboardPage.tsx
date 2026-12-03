import {
	ActivityFeed,
	RecentDeals,
	StatsGrid,
	WelcomeBanner,
} from '@/features/dashboard'
import { cn } from '@/shared/utils'

interface DashboardProps {
	className?: string
}

export const DashboardPage = ({ className }: DashboardProps) => {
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
				<RecentDeals />
				<ActivityFeed />
			</div>
		</div>
	)
}
