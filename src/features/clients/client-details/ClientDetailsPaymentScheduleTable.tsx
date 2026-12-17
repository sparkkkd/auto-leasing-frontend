import { PAYMENTS_STATUS_MAP } from '@/entities/payment'
import { cn, formatCurrency, formatDate } from '@/shared/utils'

import { Badge } from '@/components/ui'

import type {
	DealPaymentSchedule,
	PaymentScheduleItem,
} from '@/entities/client'

interface ClientDetailsPaymentScheduleTableProps {
	className?: string
	schedule: DealPaymentSchedule
	visiblePayments: PaymentScheduleItem[]
	onPaymentClick?: (payment: PaymentScheduleItem) => void
}

export const ClientDetailsPaymentScheduleTable = ({
	className,
	schedule,
	visiblePayments,
	onPaymentClick,
}: ClientDetailsPaymentScheduleTableProps) => {
	return (
		<table className={cn('w-full text-sm rounded-2xl', className)}>
			<thead>
				<tr className='bg-wash rounded-2xl'>
					<th className='text-left py-3 px-4 font-medium text-muted'>Месяц</th>
					<th className='text-left py-3 px-4 font-medium text-muted'>
						Дата платежа
					</th>
					<th className='text-left py-3 px-4 font-medium text-muted'>Сумма</th>
					<th className='text-left py-3 px-4 font-medium text-muted'>Статус</th>
				</tr>
			</thead>
			<tbody>
				{visiblePayments.map((payment) => (
					<ScheduleRow
						key={`${schedule.dealId}-${payment.month}`}
						monthlyPayment={schedule.monthlyPayment}
						payment={payment}
						onPaymentClick={onPaymentClick}
					/>
				))}
			</tbody>
		</table>
	)
}

interface ScheduleRowProps {
	payment: PaymentScheduleItem
	monthlyPayment: number
	onPaymentClick?: (payment: PaymentScheduleItem) => void
}

const ScheduleRow = ({
	payment,
	monthlyPayment,
	onPaymentClick,
}: ScheduleRowProps) => {
	return (
		<tr
			className='border-b border-edge/50 last:border-b-0 cursor-pointer transition-colors duration-200 hover:bg-wash/50'
			onClick={() => onPaymentClick?.(payment)}
		>
			<td className='py-3 px-4'>{payment.month - 1}</td>
			<td className='py-3 px-4'>{formatDate(payment.dueDate)}</td>
			<td className='py-3 px-4'>
				{payment.amount
					? formatCurrency(payment.amount)
					: formatCurrency(monthlyPayment)}
			</td>
			<td className='py-3 px-4'>
				<Badge variant={PAYMENTS_STATUS_MAP[payment.status].variant}>
					{PAYMENTS_STATUS_MAP[payment.status].label}
				</Badge>
			</td>
		</tr>
	)
}
