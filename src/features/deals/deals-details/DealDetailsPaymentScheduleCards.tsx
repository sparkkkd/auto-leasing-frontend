import type {
	DealPaymentSchedule,
	PaymentScheduleItem,
} from '@/entities/client'
import { SCHEDULE_STATUS_CONFIG } from '@/shared/constants/configs'
import { cn, formatCurrency, formatDate } from '@/shared/utils'

import { Badge, Card } from '@/components/ui'

interface DealDetailsPaymentScheduleCardsProps {
	className?: string
	schedule: DealPaymentSchedule
	visiblePayments: PaymentScheduleItem[]
	onPaymentClick?: (payment: PaymentScheduleItem) => void
}

export const DealDetailsPaymentScheduleCards = ({
	className,
	schedule,
	visiblePayments,
	onPaymentClick,
}: DealDetailsPaymentScheduleCardsProps) => {
	return (
		<div className={cn('p-4 pt-0 grid grid-cols-1 gap-2', className)}>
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
							variant={SCHEDULE_STATUS_CONFIG[payment.status].variant}
							className='text-xs shrink-0'
						>
							{SCHEDULE_STATUS_CONFIG[payment.status].label}
						</Badge>
					</div>
				</Card>
			))}
		</div>
	)
}
