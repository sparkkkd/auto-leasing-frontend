import { DEAL_STATUS_MAP } from '@/entities/deal'
import { routes } from '@/shared/routes'
import { cn, formatCurrency } from '@/shared/utils'

import { Badge, BaseSkeleton } from '@/components/ui'

import type { DealListItem } from '@/entities/deal/types'

interface DealsTableProps {
	className?: string
	deals: DealListItem[]
	isLoading: boolean
	isFetching: boolean
	onClick: (id: string) => void
}

export const DealsTable = ({
	className,
	deals,
	isLoading,
	isFetching,
	onClick,
}: DealsTableProps) => {
	if (!isLoading && deals.length === 0) {
		return (
			<div className='p-8 text-center text-muted hidden md:flex'>
				Сделки не найдены
			</div>
		)
	}

	return (
		<table className={cn('w-full rounded-xl overflow-hidden', className)}>
			<thead>
				<tr className='bg-wash'>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Договор
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/5'>
						Клиент
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/5'>
						Автомобиль
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Сумма сделки
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Статус
					</th>
				</tr>
			</thead>
			<tbody>
				{isLoading
					? Array.from({ length: 5 }).map((_, i) => (
							<tr key={i} className='border-b border-edge'>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-24 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-32 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-28 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-24 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-20 h-4' />
								</td>
							</tr>
						))
					: deals.map((deal) => (
							<DealRow
								key={deal.id}
								deal={deal}
								isFetching={isFetching}
								onClick={onClick}
							/>
						))}
			</tbody>
		</table>
	)
}

interface DealRowProps {
	deal: DealListItem
	isFetching: boolean
	onClick: (id: string) => void
}

const DealRow = ({ deal, isFetching, onClick }: DealRowProps) => {
	return (
		<tr
			key={deal.id}
			className={cn(
				'border-b border-edge/50 last:border-b-0 hover:bg-wash/50 transition-colors cursor-pointer',
				isFetching && 'opacity-50 pointer-events-none',
			)}
			onClick={() => onClick(routes.deals.details(deal.id))}
		>
			<td className='py-3 px-4'>
				<div className='text-sm font-medium text-accent'>
					{deal.contractNumber}
				</div>
				<div className='text-xs text-muted'>
					{deal._count.payments} платежей
				</div>
			</td>
			<td className='py-3 px-4 text-sm'>
				{deal.client.lastName} {deal.client.firstName}
			</td>
			<td className='py-3 px-4 text-sm'>
				{deal.car.make} {deal.car.model}
				<div className='text-xs text-muted font-mono'>
					{deal.car.licensePlate || 'Без номера'}
				</div>
				<div className='text-xs text-muted font-mono'>
					{deal.car.vin || 'Без VIN'}
				</div>
			</td>
			<td className='py-3 px-4 text-sm font-medium'>
				{formatCurrency(deal.clientTotalAmount)}
			</td>
			<td className='py-3 px-4'>
				<Badge variant={DEAL_STATUS_MAP[deal.status]?.variant || 'default'}>
					{DEAL_STATUS_MAP[deal.status]?.label || deal.status}
				</Badge>
			</td>
		</tr>
	)
}
