import { routes } from '@/shared/routes'
import { cn, formatCurrency, formatDate } from '@/shared/utils'

import { Badge, BaseSkeleton, Card } from '@/components/ui'

import type { PaymentListItem } from '@/entities/payment/types'
import { DIRECTION_MAP } from '@/shared/constants/finance-configs'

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
						<div key={i} className='p-4 space-y-3'>
							<BaseSkeleton className='w-1/2 h-5' />
							<BaseSkeleton className='w-3/4 h-4' />
							<div className='flex gap-2'>
								<BaseSkeleton className='w-16 h-5' />
								<BaseSkeleton className='w-20 h-5' />
							</div>
						</div>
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
						<span>{payment.deal.car.licensePlate || 'Нет номера'} </span>
						<span>{payment.deal.car.vin || 'Нет VIN'}</span>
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
