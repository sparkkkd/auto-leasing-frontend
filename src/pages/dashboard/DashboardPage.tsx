import { cn } from '@/shared/utils'
import { useNavigate } from 'react-router-dom'

import {
	ActivityFeed,
	InsuranceExpiryWidget,
	OverdueWidget,
	RecentDeals,
	StatsGrid,
	WelcomeBanner,
} from '@/features/dashboard'
import { OverdueInvestorWidget } from '@/features/dashboard/OverdueInvestorWidget'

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
					'mt-4 flex flex-col items-start gap-y-4',
					'xl:grid xl:grid-cols-[2fr_1fr] xl:gap-x-4',
				)}
			>
				<div className='flex flex-col gap-y-4 w-full'>
					<RecentDeals />
					<OverdueWidget onClick={navigate} />
					<OverdueInvestorWidget onClick={navigate} />
				</div>
				<div className='w-full flex flex-col gap-y-4'>
					<InsuranceExpiryWidget onClick={navigate} />
					<ActivityFeed />
				</div>
			</div>
		</div>
	)
}
