import { Badge, Spinner } from '@/components/ui'
import type { RecentDeal } from '@/entities/dashboard'
import { routes } from '@/shared/routes'
import { cn, formatCurrency, formatDate } from '@/shared/utils'
import { useNavigate } from 'react-router-dom'

interface RecentDealsTableProps {
	className?: string
	isLoading: boolean
	deals: RecentDeal[] | undefined
}

export const RecentDealsTable = ({
	className,
	isLoading,
	deals,
}: RecentDealsTableProps) => {
	return (
		<div className={cn('w-full relative', className)}>
			{isLoading && (
				<>
					<Spinner className='absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2' />
				</>
			)}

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
					{deals?.length &&
						!isLoading &&
						deals.map((deal) => <DealRow key={deal.id} deal={deal} />)}
				</tbody>
			</table>
		</div>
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
