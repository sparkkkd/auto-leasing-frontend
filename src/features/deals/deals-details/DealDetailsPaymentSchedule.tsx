import { formatCurrency, formatDate } from '@/shared/utils'
import { useState } from 'react'

import type {
	DealPaymentSchedule,
	PaymentScheduleItem,
} from '@/entities/client/types'

import { Button, Card } from '@/components/ui'
import { DealDetailsPaymentScheduleCards } from './DealDetailsPaymentScheduleCards'
import { DealDetailsPaymentScheduleTable } from './DealDetailsPaymentScheduleTable'

interface DealDetailsPaymentScheduleProps {
	schedule: DealPaymentSchedule
	isLoading: boolean
	onPaymentClick?: (payment: PaymentScheduleItem) => void
}

const INITIAL_VISIBLE_MONTHS = 12

export const DealDetailsPaymentSchedule = ({
	schedule,
	isLoading,
	onPaymentClick,
}: DealDetailsPaymentScheduleProps) => {
	const [showAll, setShowAll] = useState(false)

	const visiblePayments = showAll
		? schedule.payments
		: schedule.payments.slice(0, INITIAL_VISIBLE_MONTHS)

	const hasMorePayments = schedule.payments.length > INITIAL_VISIBLE_MONTHS

	if (isLoading) {
		return (
			<Card>
				<h2 className='text-lg font-semibold mb-4'>График платежей клиента</h2>
				<div className='text-sm text-muted'>Загрузка...</div>
			</Card>
		)
	}

	return (
		<Card padding='none'>
			<div className='p-4'>
				<h2 className='text-lg font-semibold mb-2'>График платежей клиента</h2>

				<div className='text-xs text-muted'>
					Ежемесячный платеж: {formatCurrency(schedule.monthlyPayment)}
				</div>

				<div className='flex gap-x-1 text-xs text-muted'>
					<span>Срок: {schedule.term} мес.</span>
					<span>
						Период: {formatDate(schedule.startDate)} —{' '}
						{formatDate(schedule.endDate)}
					</span>
				</div>
			</div>

			<DealDetailsPaymentScheduleTable
				className='hidden md:table'
				schedule={schedule}
				visiblePayments={visiblePayments}
				onPaymentClick={onPaymentClick}
			/>

			<DealDetailsPaymentScheduleCards
				className='md:hidden'
				schedule={schedule}
				visiblePayments={visiblePayments}
				onPaymentClick={onPaymentClick}
			/>

			{hasMorePayments && (
				<div className='p-4 border-t border-edge/50'>
					<Button
						variant='outline'
						size='sm'
						onClick={() => setShowAll((prev) => !prev)}
					>
						{!showAll
							? `Показать все ${schedule.payments.length} месяцев`
							: 'Скрыть'}
					</Button>
				</div>
			)}
		</Card>
	)
}
