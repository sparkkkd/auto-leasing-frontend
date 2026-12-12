import { PAYMENTS_STATUS_MAP } from '@/entities/payment'
import { cn, formatCurrency, formatDate } from '@/shared/utils'

import { Badge, Card } from '@/components/ui'

import type {
	DealPaymentSchedule,
	PaymentScheduleItem,
} from '@/entities/client'

interface ClientDetailsPaymentScheduleCardsProps {
	className?: string
	schedule: DealPaymentSchedule
	visiblePayments: PaymentScheduleItem[]
	onPaymentClick?: (payment: PaymentScheduleItem) => void
}

export const ClientDetailsPaymentScheduleCards = ({
	className,
	schedule,
	visiblePayments,
	onPaymentClick,
}: ClientDetailsPaymentScheduleCardsProps) => {
	return (
		<div className={cn('p-4 flex flex-col gap-y-2', className)}>
			{visiblePayments.map((payment) => (
				<Card
					key={`${schedule.dealId}-${payment.month}`}
					className='p-4 hover:bg-wash/50'
					onClick={() => onPaymentClick?.(payment)}
				>
					<div className='flex items-start justify-between gap-3'>
						<div className='flex-1 min-w-0'>
							<div className='text-sm font-medium'>
								{payment.amount
									? formatCurrency(payment.amount)
									: formatCurrency(schedule.monthlyPayment)}
							</div>
							<div className='text-xs text-muted mt-0.5'>
								{payment.month - 1}-й месяц · {formatDate(payment.dueDate)}
							</div>
						</div>
						<Badge
							variant={PAYMENTS_STATUS_MAP[payment.status].variant}
							className='text-xs shrink-0'
						>
							{PAYMENTS_STATUS_MAP[payment.status].label}
						</Badge>
					</div>
				</Card>
			))}
		</div>
	)
}
