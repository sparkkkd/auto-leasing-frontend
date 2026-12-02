import {
	ActivityFeed,
	RecentDealsTable,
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

			<div className='mt-4 grid grid-cols-[2fr_1fr] gap-4 items-start'>
				<RecentDealsTable />
				<ActivityFeed />
			</div>
		</div>
	)
}
