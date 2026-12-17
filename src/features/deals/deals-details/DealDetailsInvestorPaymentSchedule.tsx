import { formatCurrency, formatDate } from '@/shared/utils'
import { useState } from 'react'

import type {
	InvestorDealPaymentSchedule,
	InvestorPaymentScheduleItem,
} from '@/entities/investor/types'

import { Button, Card } from '@/components/ui'
import { DealDetailsInvestorPaymentScheduleCards } from './DealDetailsInvestorPaymentScheduleCards'
import { DealDetailsInvestorPaymentScheduleTable } from './DealDetailsInvestorPaymentScheduleTable'

interface DealDetailsInvestorPaymentScheduleProps {
	schedule: InvestorDealPaymentSchedule
	isLoading: boolean
	onPaymentClick?: (payment: InvestorPaymentScheduleItem) => void
}

const INITIAL_VISIBLE_MONTHS = 12

export const DealDetailsInvestorPaymentSchedule = ({
	schedule,
	isLoading,
	onPaymentClick,
}: DealDetailsInvestorPaymentScheduleProps) => {
	const [showAll, setShowAll] = useState(false)

	const visiblePayments = showAll
		? schedule.payments
		: schedule.payments.slice(0, INITIAL_VISIBLE_MONTHS)

	const hasMorePayments = schedule.payments.length > INITIAL_VISIBLE_MONTHS

	if (isLoading) {
		return (
			<Card>
				<h2 className='text-lg font-semibold mb-4'>
					График платежей инвестору
				</h2>
				<div className='text-sm text-muted'>Загрузка...</div>
			</Card>
		)
	}

	return (
		<Card padding='none'>
			<div className='p-4'>
				<h2 className='text-lg font-semibold mb-2'>
					График платежей инвестору
				</h2>
				<div className='text-xs text-muted'>
					Ежемесячный платеж: {formatCurrency(schedule.monthlyPayment)} · Срок:{' '}
					{schedule.term} мес. · Период: {formatDate(schedule.startDate)} —{' '}
					{formatDate(schedule.endDate)}
				</div>
			</div>

			<DealDetailsInvestorPaymentScheduleTable
				className='hidden md:table'
				schedule={schedule}
				visiblePayments={visiblePayments}
				onPaymentClick={onPaymentClick}
			/>

			<DealDetailsInvestorPaymentScheduleCards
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
