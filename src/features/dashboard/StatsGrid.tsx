import carIcon from '@/assets/car-icon.svg'
import clientIcon from '@/assets/client-icon.svg'
import dealIcon from '@/assets/deal-icon.svg'
import paymentIcon from '@/assets/payment-icon.svg'
import { Card } from '@/components/ui'
import { useDashboardStats } from '@/entities/dashboard'
import { StatsGridSkeleton } from '@/features/dashboard/StatsGridSkeleton'
import { routes } from '@/shared/routes'
import { cn, formatCurrency } from '@/shared/utils'

interface StatsGridProps {
	className?: string
}

export const StatsGrid = ({ className }: StatsGridProps) => {
	const { data: stats, isLoading } = useDashboardStats()

	if (isLoading || !stats) {
		return <StatsGridSkeleton />
	}

	const statCards = [
		{
			id: 'stat-card-1',
			title: 'Активные сделки',
			value: stats.activeDeals,
			icon: dealIcon,
			link: routes.deals.list,
		},
		{
			id: 'stat-card-1',
			title: 'Машины в работе',
			value: stats.carsInWork,
			icon: carIcon,
			link: routes.cars.list,
		},
		{
			id: 'stat-card-1',
			title: 'Всего клиентов',
			value: stats.totalClients,
			icon: clientIcon,
			link: routes.clients.list,
		},
		{
			id: 'stat-card-1',
			title: 'Платежей за месяц',
			value: formatCurrency(stats.monthlyPayments),
			icon: paymentIcon,
			link: routes.payments.list,
		},
	]

	return (
		<div
			className={cn(
				'mt-4 grid grid-cols-2 gap-1',
				'md:grid-cols-4 md:gap-x-2',
				'lg:gap-x-2.5',
				className,
			)}
		>
			{statCards.map((stat) => (
				<Card
					key={stat.title}
					className={cn(
						'py-2 px-3',
						'lg:py-3 lg:px-2.5',
						'xl:px-4',
						'transition-colors duration-200 hover:bg-wash',
					)}
					linkSrc={stat.link}
				>
					<div className={cn('flex flex-col gap-y-1', 'lg:gap-y-2')}>
						<div
							className={cn(
								'flex flex-col items-start gap-y-1 ',
								'xl:flex-row xl:items-center xl:gap-x-2',
							)}
						>
							<div className='p-1 inline-block bg-panel rounded-lg'>
								<img src={stat.icon} alt='deals' />
							</div>
							<div
								className={cn('text-sm font-medium text-muted', 'lg:text-base')}
							>
								{stat.title}
							</div>
						</div>
						<div
							className={cn(
								'lg:text-lg font-bold leading-none',
								'xl:text-[38px]',
							)}
						>
							{stat.value}
						</div>
					</div>
				</Card>
			))}
		</div>
	)
}
