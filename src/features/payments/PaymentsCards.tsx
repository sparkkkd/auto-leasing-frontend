import { DIRECTION_MAP } from '@/shared/constants/configs'
import { routes } from '@/shared/routes'
import { cn, formatCurrency, formatDate } from '@/shared/utils'

import { Badge, Card } from '@/components/ui'
import { PaymentCardSkeleton } from './PaymentCardSkeleton'

import type { PaymentListItem } from '@/entities/payment/types'

interface PaymentsCardsProps {
	className?: string
	payments: PaymentListItem[]
	isLoading: boolean
	isFetching: boolean
	isPlaceholderData?: boolean
	onClick: (id: string) => void
}

export const PaymentsCards = ({
	className,
	payments,
	isLoading,
	isFetching,
	isPlaceholderData,
	onClick,
}: PaymentsCardsProps) => {
	if (!isLoading && payments.length === 0) {
		return (
			<div className='md:hidden p-8 text-center text-muted'>
				Платежи не найдены
			</div>
		)
	}

	return (
		<div
			className={cn(
				'flex flex-col gap-y-4',
				isPlaceholderData && 'opacity-50 pointer-events-none',
				className,
			)}
		>
			{isLoading
				? Array.from({ length: 5 }).map((_, i) => (
						<PaymentCardSkeleton key={i} />
					))
				: payments.map((payment) => {
						return (
							<PaymentCard
								key={payment.id}
								payment={payment}
								isFetching={isFetching}
								onClick={onClick}
							/>
						)
					})}
		</div>
	)
}

interface PaymentCardProps {
	payment: PaymentListItem
	isFetching: boolean
	onClick: (id: string) => void
}

const PaymentCard = ({ isFetching, onClick, payment }: PaymentCardProps) => {
	const dirConfig = DIRECTION_MAP[payment.direction]

	return (
		<Card
			className={cn(
				'p-4 hover:bg-wash/50 active:bg-wash transition-colors cursor-pointer',
				isFetching && 'opacity-50 pointer-events-none',
			)}
			onClick={() => onClick(routes.payments.details(payment.id))}
		>
			<div className='flex items-start justify-between gap-x-3 mb-3'>
				<div className='min-w-0 flex-1'>
					<div className='text-sm font-medium text-accent truncate'>
						{payment.deal.contractNumber}
					</div>
					<div className='text-xs text-muted mt-0.5'>
						{formatDate(payment.paymentDate)}
					</div>
				</div>
				<Badge variant={dirConfig.variant} className='shrink-0'>
					{dirConfig.label}
				</Badge>
			</div>

			<div className='space-y-2 text-sm'>
				<div className='flex justify-between'>
					<span className='text-muted'>Клиент:</span>
					<span className='truncate max-w-[60%]'>
						{payment.deal.client.lastName} {payment.deal.client.firstName}
					</span>
				</div>
				<div className='flex justify-between'>
					<span className='text-muted'>Авто:</span>
					<div className='flex flex-col items-end'>
						<span>
							{payment.deal.car.make} {payment.deal.car.model}{' '}
							{payment.deal.car.year}
						</span>
						<span className='text-xs'>
							{payment.deal.car.licensePlate || 'Нет номера'}{' '}
						</span>
						<span className='text-xs'>{payment.deal.car.vin || 'Нет VIN'}</span>
					</div>
				</div>
				<div className='flex justify-between pt-2 border-t border-edge'>
					<span className='text-muted font-medium'>Сумма:</span>
					<span className='text-base font-semibold'>
						{formatCurrency(payment.amount)}
					</span>
				</div>
			</div>
		</Card>
	)
}
