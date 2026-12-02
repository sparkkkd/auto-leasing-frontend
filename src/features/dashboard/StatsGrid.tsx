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
			title: 'Машины в наличии',
			value: stats.carsInStock,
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
		<div className={cn('mt-4 grid grid-cols-4 gap-x-2.5', className)}>
			{statCards.map((stat) => (
				<Card
					key={stat.title}
					className='py-3 px-4 border border-edge'
					linkSrc={stat.link}
				>
					<div className='flex flex-col gap-y-2'>
						<div className='flex items-center gap-x-2'>
							<div className='p-1 inline-block bg-panel rounded-lg'>
								<img src={stat.icon} alt='deals' />
							</div>
							<div className='text-[17px] font-medium text-muted'>
								{stat.title}
							</div>
						</div>
						<div className='text-[38px] font-bold'>{stat.value}</div>
					</div>
				</Card>
			))}
		</div>
	)
}
