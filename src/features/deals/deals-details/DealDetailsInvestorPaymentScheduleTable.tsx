import type {
	InvestorDealPaymentSchedule,
	InvestorPaymentScheduleItem,
} from '@/entities/investor/types'
import { SCHEDULE_STATUS_CONFIG } from '@/shared/constants/configs'
import { cn, formatCurrency, formatDate } from '@/shared/utils'

import { Badge } from '@/components/ui'

interface DealDetailsInvestorPaymentScheduleTableProps {
	className?: string
	schedule: InvestorDealPaymentSchedule
	visiblePayments: InvestorPaymentScheduleItem[]
	onPaymentClick?: (payment: InvestorPaymentScheduleItem) => void
}

export const DealDetailsInvestorPaymentScheduleTable = ({
	className,
	schedule,
	visiblePayments,
	onPaymentClick,
}: DealDetailsInvestorPaymentScheduleTableProps) => {
	return (
		<table className={cn('w-full text-sm', className)}>
			<thead>
				<tr className='bg-wash'>
					<th className='text-left py-3 px-4 font-medium text-muted w-1/6'>
						Месяц
					</th>
					<th className='text-left py-3 px-4 font-medium text-muted w-1/4'>
						Дата платежа
					</th>
					<th className='text-left py-3 px-4 font-medium text-muted w-1/4'>
						Сумма
					</th>
					<th className='text-left py-3 px-4 font-medium text-muted w-1/4'>
						Статус
					</th>
				</tr>
			</thead>
			<tbody>
				{visiblePayments.map((payment) => (
					<PaymentRow
						key={`${schedule.dealId}-${payment.month}`}
						payment={payment}
						monthlyPayment={schedule.monthlyPayment}
						onPaymentClick={onPaymentClick}
					/>
				))}
			</tbody>
		</table>
	)
}

interface PaymentRowProps {
	payment: InvestorPaymentScheduleItem
	monthlyPayment: number
	onPaymentClick?: (payment: InvestorPaymentScheduleItem) => void
}

const PaymentRow = ({
	payment,
	monthlyPayment,
	onPaymentClick,
}: PaymentRowProps) => {
	const config = SCHEDULE_STATUS_CONFIG[payment.status]
	return (
		<tr
			className='border-b border-edge/50 cursor-pointer transition-colors duration-200 hover:bg-wash/50 last:border-b-0'
			onClick={() => onPaymentClick?.(payment)}
		>
			<td className='py-3 px-4'>{payment.month - 1}</td>
			<td className='py-3 px-4'>{formatDate(payment.dueDate)}</td>
			<td className='py-3 px-4 font-medium'>
				{payment.amount
					? formatCurrency(payment.amount)
					: formatCurrency(monthlyPayment)}
			</td>
			<td className='py-3 px-4'>
				<Badge variant={config.variant}>{config.label}</Badge>
			</td>
		</tr>
	)
}
