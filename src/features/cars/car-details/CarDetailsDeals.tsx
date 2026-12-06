import { Link } from 'react-router-dom'

import { Badge, Card } from '@/components/ui'
import type { CarDealDetails } from '@/entities/car/types'
import { DEAL_STATUS_MAP } from '@/entities/deal'
import { routes } from '@/shared/routes'
import { formatCurrency, formatDate } from '@/shared/utils'

interface CarDetailsDealsProps {
	deals: CarDealDetails[]
}

export const CarDetailsDeals = ({ deals }: CarDetailsDealsProps) => {
	return (
		<Card className='p-4 md:p-6'>
			<h2 className='text-lg font-semibold mb-4'>Сделки с этим автомобилем</h2>
			<div className='space-y-3'>
				{deals.map((deal) => (
					<Link
						key={deal.id}
						to={routes.deals.details(deal.id)}
						className='block p-4 border border-edge rounded-lg hover:bg-wash/50 transition-colors'
					>
						<div className='flex items-center justify-between gap-2 mb-2'>
							<span className='text-sm font-semibold text-accent hover:underline'>
								{deal.contractNumber}
							</span>
							<Badge
								variant={DEAL_STATUS_MAP[deal.status]?.variant || 'default'}
							>
								{DEAL_STATUS_MAP[deal.status]?.label || deal.status}
							</Badge>
						</div>

						<div className='grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-muted'>
							<div>
								<span className='font-medium'>Период:</span>{' '}
								{formatDate(deal.startDate)} — {formatDate(deal.endDate)}
							</div>
							<div>
								<span className='font-medium'>Ежемесячно:</span>{' '}
								{formatCurrency(deal.monthlyPayment)}
							</div>
							<div>
								<span className='font-medium'>Итого клиент:</span>{' '}
								{formatCurrency(deal.clientTotalAmount)}
							</div>
						</div>
					</Link>
				))}
			</div>
		</Card>
	)
}
