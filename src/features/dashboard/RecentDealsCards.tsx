import { Badge, Card } from '@/components/ui'
import { BaseSkeleton } from '@/components/ui/BaseSkeleton'
import type { RecentDeal } from '@/entities/dashboard'
import { routes } from '@/shared/routes'
import { cn, formatCurrency, formatDate } from '@/shared/utils'
import { useNavigate } from 'react-router-dom'

interface RecentDealsCardsProps {
	className?: string
	isLoading: boolean
	deals: RecentDeal[] | undefined
}

export const RecentDealsCards = ({
	className,
	deals,
	isLoading,
}: RecentDealsCardsProps) => {
	return (
		<div className={cn(className)}>
			<div className='flex flex-col gap-y-2'>
				{isLoading
					? Array.from({ length: 3 }).map((_, i) => (
							<Card key={i}>
								<div className='flex justify-between items-start'>
									<BaseSkeleton className='w-28 h-4' />
									<BaseSkeleton className='w-16 h-5 rounded-full' />
								</div>
								<BaseSkeleton className='w-32 h-4 mt-3' />
								<BaseSkeleton className='w-40 h-3 mt-2' />
								<div className='mt-4 pt-3 border-t border-edge flex justify-between'>
									<BaseSkeleton className='w-20 h-8' />
									<BaseSkeleton className='w-20 h-8' />
								</div>
							</Card>
						))
					: deals?.map((deal) => <DealCard key={deal.id} deal={deal} />)}
			</div>
		</div>
	)
}

const DealCard = ({ deal }: { deal: RecentDeal }) => {
	const navigate = useNavigate()

	return (
		<Card
			className='p-4 border-b border-edge last:border-b-0 hover:bg-wash/50 active:bg-wash transition-colors cursor-pointer'
			onClick={() => navigate(routes.deals.details(deal.id))}
		>
			<div className='flex items-start justify-between'>
				<div className='text-sm font-semibold text-ink'>
					{deal.contractNumber}
				</div>
				<Badge isDot variant='success'>
					Активна
				</Badge>
			</div>

			<div className='mt-2 text-sm font-medium text-ink'>{deal.clientName}</div>

			<div className='mt-1 text-xs text-muted'>
				{deal.carMake} {deal.carModel}, {deal.carYear}
			</div>

			<div className='mt-3 pt-3 border-t border-edge flex items-center justify-between'>
				<div>
					<div className='text-[11px] text-muted mb-0.5'>Сумма</div>
					<div className='text-sm font-semibold text-ink'>
						{formatCurrency(deal.amount)}
					</div>
				</div>
				<div className='text-right'>
					<div className='text-[11px] text-muted mb-0.5'>Остаток</div>
					<div className='text-sm font-semibold text-ink'>
						{formatCurrency(deal.remainder)}
					</div>
				</div>
			</div>

			<div className='mt-3 flex items-center justify-between text-[11px] text-muted'>
				<span>{formatDate(deal.contractDate)}</span>
				<svg
					width='16'
					height='16'
					viewBox='0 0 16 16'
					fill='none'
					xmlns='http://www.w3.org/2000/svg'
				>
					<path
						d='M6 3L11 8L6 13'
						stroke='currentColor'
						strokeWidth='1.5'
						strokeLinecap='round'
						strokeLinejoin='round'
					/>
				</svg>
			</div>
		</Card>
	)
}
