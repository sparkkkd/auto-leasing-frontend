import { Link } from 'react-router-dom'

import { Badge, Card } from '@/components/ui'
import type { ClientDeal } from '@/entities/client/types'
import { DEAL_STATUS_MAP } from '@/entities/deal'
import { formatCurrency, formatDateTime } from '@/shared/utils'

interface ClientDetailsDealsProps {
	deals: ClientDeal[]
}

export const ClientDetailsDeals = ({ deals }: ClientDetailsDealsProps) => {
	return (
		<Card className='p-4 md:p-6'>
			<h2 className='text-lg font-semibold mb-2 md:mb-4'>Сделки</h2>

			<div className='space-y-3'>
				{deals.map((deal) => (
					<div
						key={deal.id}
						className='p-4 border border-edge rounded-lg hover:bg-wash/50 transition-colors'
					>
						<div className='flex items-start justify-between gap-4'>
							<div className='flex-1'>
								<div className='flex items-center gap-2 mb-2'>
									<Link
										to={`/deals/${deal.id}`}
										className='text-sm font-semibold text-accent hover:underline'
									>
										{deal.contractNumber}
									</Link>
									<Badge variant={DEAL_STATUS_MAP[deal.status].variant}>
										{DEAL_STATUS_MAP[deal.status].label}
									</Badge>
								</div>

								<div className='space-y-1 text-sm text-muted'>
									<div>
										<span className='font-medium text-ink'>Период:</span>{' '}
										{formatDateTime(deal.startDate)} —{' '}
										{formatDateTime(deal.endDate)}
									</div>
									<div>
										<span className='font-medium text-ink'>Срок:</span>{' '}
										{deal.term} мес.
									</div>
									<div>
										<span className='font-medium text-ink'>
											Ежемесячный платеж:
										</span>{' '}
										{formatCurrency(deal.monthlyPayment)}
									</div>
								</div>
							</div>
						</div>

						{deal.car && (
							<div className='mt-3 pt-3 border-t border-edge'>
								<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
									Автомобиль
								</div>
								<Link
									to={`/cars/${deal.car.id}`}
									className='text-sm text-accent hover:underline'
								>
									{deal.car.make} {deal.car.model} {deal.car.year}
									{deal.car.color && ` · ${deal.car.color}`}
									{deal.car.licensePlate && ` · ${deal.car.licensePlate}`}
								</Link>
							</div>
						)}
					</div>
				))}
			</div>
		</Card>
	)
}
