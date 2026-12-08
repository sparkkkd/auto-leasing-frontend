import { Badge, Card } from '@/components/ui'
import type {
	DealPaymentSchedule,
	PaymentScheduleItem,
} from '@/entities/client/types'
import { SCHEDULE_STATUS_CONFIG } from '@/shared/constants/finance-configs'
import { formatCurrency, formatDate } from '@/shared/utils'

interface DealDetailsPaymentScheduleProps {
	schedule: DealPaymentSchedule
	isLoading: boolean
}

export const DealDetailsPaymentSchedule = ({
	schedule,
	isLoading,
}: DealDetailsPaymentScheduleProps) => {
	if (isLoading) {
		return (
			<Card>
				<h2 className='text-lg font-semibold mb-4'>График платежей</h2>
				<div className='text-sm text-muted'>Загрузка...</div>
			</Card>
		)
	}

	return (
		<Card padding='none'>
			<div className='p-4'>
				<h2 className='text-lg font-semibold mb-2'>График платежей</h2>
				<div className='text-xs text-muted'>
					Ежемесячный платеж: {formatCurrency(schedule.monthlyPayment)} · Срок:{' '}
					{schedule.term} мес. · Период: {formatDate(schedule.startDate)} —{' '}
					{formatDate(schedule.endDate)}
				</div>
			</div>

			<div className='overflow-x-auto'>
				<table className='w-full text-sm'>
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
						{schedule.payments.map((payment) => (
							<PaymentRow
								key={`${schedule.dealId}-${payment.month}`}
								payment={payment}
								monthlyPayment={schedule.monthlyPayment}
							/>
						))}
					</tbody>
				</table>
			</div>
		</Card>
	)
}

interface PaymentRowProps {
	payment: PaymentScheduleItem
	monthlyPayment: number
}

const PaymentRow = ({ payment, monthlyPayment }: PaymentRowProps) => {
	const config = SCHEDULE_STATUS_CONFIG[payment.status]
	return (
		<tr className='border-b border-edge last:border-b-0'>
			<td className='py-3 px-4'>{payment.month}</td>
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
