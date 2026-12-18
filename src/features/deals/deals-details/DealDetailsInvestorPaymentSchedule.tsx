import { motion } from 'framer-motion'
import { useState } from 'react'

import { formatCurrency, formatDate } from '@/shared/utils'

import { Button, Card } from '@/components/ui'
import { useDealInvestorSchedules } from '@/entities/investor'
import { ArrowIcon } from '@/shared/icons/ArrowIcon'
import { DealDetailsInvestorPaymentScheduleCards } from './DealDetailsInvestorPaymentScheduleCards'
import { DealDetailsInvestorPaymentScheduleTable } from './DealDetailsInvestorPaymentScheduleTable'

import type { DealInvestorDetails } from '@/entities/deal/types'
import type { InvestorPaymentScheduleItem } from '@/entities/investor/types'

interface DealDetailsInvestorPaymentScheduleProps {
	dealId: string
	dealInvestors: DealInvestorDetails[]
	onPaymentClick?: (
		payment: InvestorPaymentScheduleItem,
		investorId: string,
	) => void
	onAddPayment?: (direction: 'COMPANY_TO_INVESTOR', investorId: string) => void
	canAdd?: boolean
}

const INITIAL_VISIBLE_MONTHS = 12

export const DealDetailsInvestorPaymentSchedule = ({
	dealId,
	dealInvestors,
	onPaymentClick,
	onAddPayment,
	canAdd,
}: DealDetailsInvestorPaymentScheduleProps) => {
	const { data: schedulesData, isLoading } = useDealInvestorSchedules(dealId)
	const [expandedInvestors, setExpandedInvestors] = useState<Set<string>>(
		new Set(),
	)
	const [showAllMonths, setShowAllMonths] = useState<Set<string>>(new Set())

	console.log(dealInvestors)

	if (isLoading) {
		return (
			<Card>
				<h2 className='text-lg font-semibold mb-4'>
					Графики платежей инвесторам
				</h2>
				<div className='text-sm text-muted'>Загрузка...</div>
			</Card>
		)
	}

	if (!schedulesData || schedulesData.length === 0) {
		return null
	}

	const toggleInvestor = (investorId: string) => {
		setExpandedInvestors((prev) => {
			const newSet = new Set(prev)
			if (newSet.has(investorId)) {
				newSet.delete(investorId)
			} else {
				newSet.add(investorId)
			}
			return newSet
		})
	}

	const toggleShowAll = (investorId: string) => {
		setShowAllMonths((prev) => {
			const newSet = new Set(prev)
			if (newSet.has(investorId)) {
				newSet.delete(investorId)
			} else {
				newSet.add(investorId)
			}
			return newSet
		})
	}

	return (
		<Card padding='none'>
			<div className='p-4 border-b border-edge'>
				<h2 className='text-lg font-semibold'>Графики платежей инвесторам</h2>
			</div>

			<div className='divide-y divide-edge'>
				{schedulesData.map((investorSchedule) => {
					const isExpanded = expandedInvestors.has(investorSchedule.investorId)
					const showAll = showAllMonths.has(investorSchedule.investorId)
					const schedule = investorSchedule.schedules[0]

					if (!schedule) return null

					const visiblePayments = showAll
						? schedule.payments
						: schedule.payments.slice(0, INITIAL_VISIBLE_MONTHS)

					const hasMorePayments =
						schedule.payments.length > INITIAL_VISIBLE_MONTHS

					return (
						<div key={investorSchedule.investorId}>
							<button
								onClick={() => toggleInvestor(investorSchedule.investorId)}
								className='w-full p-4 flex items-center justify-between hover:bg-wash/50 transition-colors text-left'
							>
								<div className='flex items-center gap-3'>
									<motion.div
										animate={{
											rotateZ: isExpanded ? 90 : 0,
											transition: {
												duration: 0.15,
											},
										}}
									>
										<ArrowIcon className='w-5 h-5 text-muted' />
									</motion.div>
									<div>
										<div className='text-sm font-semibold text-accent'>
											{investorSchedule.investorName}
										</div>
										<div className='text-xs text-muted mt-0.5'>
											Ежемесячный платеж:{' '}
											{formatCurrency(schedule.monthlyPayment)} · Срок:{' '}
											{schedule.term} мес. · Период:{' '}
											{formatDate(schedule.startDate)} —{' '}
											{formatDate(schedule.endDate)}
										</div>
									</div>
								</div>
								{canAdd && (
									<Button
										className='hidden sm:flex'
										variant='outline'
										size='sm'
										onClick={(e) => {
											e.stopPropagation()
											onAddPayment?.(
												'COMPANY_TO_INVESTOR',
												investorSchedule.investorId,
											)
										}}
									>
										Добавить платеж
									</Button>
								)}
							</button>

							{/* Содержимое графика */}
							{isExpanded && (
								<div>
									<DealDetailsInvestorPaymentScheduleTable
										className='hidden md:table'
										schedule={schedule}
										visiblePayments={visiblePayments}
										onPaymentClick={(payment) =>
											onPaymentClick?.(payment, investorSchedule.investorId)
										}
									/>

									<DealDetailsInvestorPaymentScheduleCards
										className='md:hidden'
										schedule={schedule}
										visiblePayments={visiblePayments}
										onPaymentClick={(payment) =>
											onPaymentClick?.(payment, investorSchedule.investorId)
										}
									/>

									{hasMorePayments && (
										<div className='p-4 border-t border-edge/50'>
											<Button
												variant='outline'
												size='sm'
												onClick={() =>
													toggleShowAll(investorSchedule.investorId)
												}
											>
												{!showAll
													? `Показать все ${schedule.payments.length} месяцев`
													: 'Скрыть'}
											</Button>
										</div>
									)}
								</div>
							)}
						</div>
					)
				})}
			</div>
		</Card>
	)
}
