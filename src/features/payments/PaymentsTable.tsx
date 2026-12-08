import { routes } from '@/shared/routes'
import { cn, formatCurrency, formatDate } from '@/shared/utils'

import { Badge, BaseSkeleton } from '@/components/ui'

import type { PaymentListItem } from '@/entities/payment/types'
import { DIRECTION_MAP } from '@/shared/constants/finance-configs'

interface PaymentsTableProps {
	className?: string
	payments: PaymentListItem[]
	isLoading: boolean
	isFetching: boolean
	isPlaceholderData?: boolean
	onClick: (id: string) => void
}

export const PaymentsTable = ({
	className,
	payments,
	isLoading,
	isFetching,
	onClick,
}: PaymentsTableProps) => {
	if (!isLoading && payments.length === 0) {
		return (
			<div className='hidden md:block p-8 text-center text-muted'>
				Платежи не найдены
			</div>
		)
	}

	return (
		<table className={cn('w-full rounded-xl overflow-hidden', className)}>
			<thead>
				<tr className='bg-wash'>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Дата
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Направление
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/5'>
						Сделка
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/5'>
						Клиент
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/5'>
						Автомобиль
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Сумма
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
									<BaseSkeleton className='w-20 h-4' />
								</td>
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
							</tr>
						))
					: payments.map((payment) => {
							return (
								<PaymentRow
									key={payment.id}
									payment={payment}
									isFetching={isFetching}
									onClick={onClick}
								/>
							)
						})}
			</tbody>
		</table>
	)
}

interface PaymentRowProps {
	payment: PaymentListItem
	isFetching: boolean
	onClick: (id: string) => void
}

const PaymentRow = ({ isFetching, onClick, payment }: PaymentRowProps) => {
	const dirConfig = DIRECTION_MAP[payment.direction]

	return (
		<tr
			className={cn(
				'border-b border-edge/50 last:border-b-0 hover:bg-wash/50 transition-colors cursor-pointer',
				isFetching && 'opacity-50 pointer-events-none',
			)}
			onClick={() => onClick(routes.payments.details(payment.id))}
		>
			<td className='py-3 px-4 text-sm'>{formatDate(payment.paymentDate)}</td>
			<td className='py-3 px-4'>
				<Badge variant={dirConfig.variant}>{dirConfig.label}</Badge>
			</td>
			<td className='py-3 px-4 text-sm text-accent font-medium'>
				{payment.deal.contractNumber}
			</td>
			<td className='py-3 px-4 text-sm'>
				{payment.deal.client.lastName} {payment.deal.client.firstName}
			</td>
			<td className='py-3 px-4 text-sm'>
				{payment.deal.car.make} {payment.deal.car.model} {payment.deal.car.year}
				<div className='text-xs text-muted font-mono'>
					{payment.deal.car.licensePlate || 'Б/Н'}{' '}
					{payment.deal.car.vin || 'Без VIN'}
				</div>
			</td>
			<td className='py-3 px-4 text-sm font-medium'>
				{formatCurrency(payment.amount)}
			</td>
		</tr>
	)
}
