import { DEAL_STATUS_MAP } from '@/entities/deal'
import { routes } from '@/shared/routes'
import { cn, formatCurrency } from '@/shared/utils'

import { Badge, Card } from '@/components/ui'
import { DealCardSkeleton } from './DealCardSkeleton'

import type { DealListItem } from '@/entities/deal/types'
interface DealsCardsProps {
	className?: string
	deals: DealListItem[]
	isLoading: boolean
	isFetching: boolean
	onClick: (id: string) => void
}

export const DealsCards = ({
	className,
	deals,
	isLoading,
	isFetching,
	onClick,
}: DealsCardsProps) => {
	if (!isLoading && deals.length === 0) {
		return (
			<div className='p-8 text-center text-muted md:hidden'>
				Сделки не найдены
			</div>
		)
	}

	return (
		<div
			className={cn(
				'divide-y divide-edge space-y-4',
				isFetching && 'opacity-50 pointer-events-none',
				className,
			)}
		>
			{isLoading
				? Array.from({ length: 5 }).map((_, i) => <DealCardSkeleton key={i} />)
				: deals.map((deal) => (
						<DealCard
							key={deal.id}
							deal={deal}
							isFetching={isFetching}
							onClick={onClick}
						/>
					))}
		</div>
	)
}

interface DealCardProps {
	deal: DealListItem
	isFetching: boolean
	onClick: (id: string) => void
}

const DealCard = ({ deal, isFetching, onClick }: DealCardProps) => {
	return (
		<Card
			key={deal.id}
			className={cn(
				'p-4 hover:bg-wash/50 active:bg-wash transition-colors cursor-pointer',
				isFetching && 'opacity-50 pointer-events-none',
			)}
			onClick={() => onClick(routes.deals.details(deal.id))}
		>
			<div className='flex items-start justify-between gap-x-3'>
				<div className='min-w-0 flex-1'>
					<div className='text-base font-semibold text-accent truncate'>
						{deal.contractNumber}
					</div>
					<div className='text-sm mt-1'>
						{deal.client.lastName} {deal.client.firstName}
					</div>
					<div className='text-xs text-muted font-mono mt-0.5'>
						{deal.car.make} {deal.car.model} · {deal.car.licensePlate || 'Б/Н'}
					</div>
				</div>
				<Badge variant={DEAL_STATUS_MAP[deal.status]?.variant || 'default'}>
					{DEAL_STATUS_MAP[deal.status]?.label || deal.status}
				</Badge>
			</div>

			<div className='mt-3 pt-3 border-t border-edge flex justify-between items-center'>
				<div className='text-xs text-muted'>
					Платежей: {deal._count.payments}
				</div>
				<div className='text-sm font-medium'>
					{formatCurrency(deal.clientTotalAmount)}
				</div>
			</div>
		</Card>
	)
}
