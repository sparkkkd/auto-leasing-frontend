import { Badge, Card, Spinner } from '@/components/ui'
import { BaseSkeleton } from '@/components/ui/BaseSkeleton'
import { useRecentDeals, type RecentDeal } from '@/entities/dashboard'
import { routes } from '@/shared/routes'
import { cn, formatCurrency, formatDate } from '@/shared/utils'
import { Link, useNavigate } from 'react-router-dom'

interface RecentDealsTableProps {
	className?: string
}

export const RecentDealsTable = ({ className }: RecentDealsTableProps) => {
	const { data: deals, isLoading } = useRecentDeals()
	const visibleDeals = deals?.length ?? 0

	return (
		<Card
			className={cn('bg-white border border-edge', className)}
			padding='none'
		>
			{/* Header */}
			<div className='py-4.5 px-4 flex items-center justify-between'>
				<div className='flex items-center gap-x-2'>
					<h3 className='text-[17px] leading-[135%] font-semibold text-ink'>
						Последние активные сделки
					</h3>

					{isLoading ? (
						<BaseSkeleton className='w-[47px] h-[22px] bg-wash rounded-full translate-y-[1px]' />
					) : (
						<Badge
							variant='default'
							className='py-0.5 px-2 border border-edge translate-y-[1px]'
						>
							{visibleDeals} из {visibleDeals}
						</Badge>
					)}
				</div>
				<Link
					to={routes.deals.list}
					className='flex items-center gap-x-1.5 text-sm leading-[142%] font-semibold text-ink hover:text-accent transition-colors'
				>
					Смотреть все
					<svg
						className='translate-y-[1px]'
						width='16'
						height='16'
						viewBox='0 0 16 16'
						fill='none'
						xmlns='http://www.w3.org/2000/svg'
					>
						<path
							d='M3.33337 8H12.6667'
							strokeWidth='1.13333'
							strokeLinecap='round'
							strokeLinejoin='round'
							stroke='currentColor'
						/>
						<path
							d='M8 3.33334L12.6667 8.00001L8 12.6667'
							strokeWidth='1.13333'
							strokeLinecap='round'
							strokeLinejoin='round'
							stroke='currentColor'
						/>
					</svg>
				</Link>
			</div>

			{/* Table */}
			<table className='w-full'>
				<thead>
					<tr className='bg-wash'>
						<th className='text-left py-3 px-2 text-sm font-medium text-muted'>
							№ договора
						</th>
						<th className='text-left py-3 px-2 text-sm font-medium text-muted'>
							Клиент
						</th>
						<th className='text-left py-3 px-2 text-sm font-medium text-muted'>
							Машина
						</th>
						<th className='text-right py-3 px-2 text-sm font-medium text-muted'>
							Сумма
						</th>
						<th className='text-right py-3 px-2 text-sm font-medium text-muted'>
							Остаток
						</th>
						<th className='text-center py-3 px-2 text-sm font-medium text-muted'>
							Статус
						</th>
					</tr>
				</thead>
				<tbody className='relative'>
					{isLoading && (
						<>
							<Spinner className='absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2' />
							<div className='opacity-0 p-4'>1</div>
						</>
					)}
					{deals?.length &&
						!isLoading &&
						deals.map((deal) => <DealRow key={deal.id} deal={deal} />)}
				</tbody>
			</table>
		</Card>
	)
}

interface DealRowProps {
	deal: RecentDeal
}

const DealRow = ({ deal }: DealRowProps) => {
	const navigate = useNavigate()

	return (
		<tr
			className='border-b border-edge last:border-b-0 hover:bg-wash/50 transition-colors cursor-pointer'
			onClick={() => navigate(routes.deals.details(deal.id))}
		>
			<td className='py-3 px-4'>
				<div className='text-sm font-semibold text-ink'>
					{deal.contractNumber}
				</div>
				<div className='text-[11px] text-muted mt-0.5'>
					{formatDate(deal.contractDate)}
				</div>
			</td>
			<td className='py-3.5 px-2 text-sm font-medium text-ink'>
				{deal.clientName}
			</td>
			<td className='py-3.5 px-2'>
				<div className='text-sm font-medium text-ink'>
					{deal.carMake} {deal.carModel}
				</div>
				<div className='text-xs text-muted mt-0.5'>{deal.carYear}</div>
			</td>
			<td className='py-3.5 px-2 text-sm font-semibold text-ink text-right'>
				{formatCurrency(deal.amount)}
			</td>
			<td className='py-3.5 px-2 text-sm font-semibold text-ink text-right'>
				{formatCurrency(deal.remainder)}
			</td>
			<td className='py-3.5 px-2 text-center'>
				<Badge isDot variant='success'>
					Активна
				</Badge>
			</td>
		</tr>
	)
}
