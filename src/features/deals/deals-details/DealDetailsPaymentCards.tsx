import { DIRECTION_MAP } from '@/shared/constants/configs'
import { cn, formatCurrency, formatDate } from '@/shared/utils'

import { Badge, Card } from '@/components/ui'

import type { DealPayment } from '@/entities/deal'
import { routes } from '@/shared/routes'

interface PaymentCardsProps {
	className?: string
	payments: DealPayment[]
	onClick: (id: string) => void
}

export const DealDetailsPaymentCards = ({
	className,
	payments,
	onClick,
}: PaymentCardsProps) => {
	return (
		<div
			className={cn(
				'max-[500px]:grid-cols-1 grid grid-cols-2 gap-4',
				className,
			)}
		>
			{payments.map((payment) => (
				<Card
					key={payment.id}
					onClick={() => onClick(routes.payments.details(payment.id))}
					className={cn(
						'active:bg-wash border-edge/60 last:[&:nth-child(odd)]:col-span-2 max-[500px]:last:[&:nth-child(odd)]:col-span-1',
					)}
				>
					<div className='flex items-start justify-between gap-3 mb-2'>
						<div className='flex-1 min-w-0'>
							<div className='text-sm font-medium'>
								{formatCurrency(payment.amount)}
							</div>
							<div className='text-xs text-muted mt-0.5'>
								{formatDate(payment.paymentDate)}
							</div>
						</div>
						<Badge
							variant={DIRECTION_MAP[payment.direction].variant}
							className='text-xs'
						>
							{DIRECTION_MAP[payment.direction].label}
						</Badge>
					</div>

					{payment.comments && (
						<div className='text-sm text-muted pt-2 border-t border-edge'>
							{payment.comments}
						</div>
					)}
				</Card>
			))}
		</div>
	)
}
