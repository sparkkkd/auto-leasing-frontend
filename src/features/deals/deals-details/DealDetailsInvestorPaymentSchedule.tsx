import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

import { formatCurrency, formatDate } from '@/shared/utils'

import { Button, Card } from '@/components/ui'
import { useDealInvestorSchedules } from '@/entities/investor'
import { ArrowIcon } from '@/shared/icons/ArrowIcon'
import { DealDetailsInvestorPaymentScheduleCards } from './DealDetailsInvestorPaymentScheduleCards'
import { DealDetailsInvestorPaymentScheduleTable } from './DealDetailsInvestorPaymentScheduleTable'

import type { DealInvestorDetails } from '@/entities/deal/types'
import type {
	InvestorDealPaymentSchedule,
	InvestorPaymentScheduleItem,
} from '@/entities/investor/types'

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
	onPaymentClick,
	onAddPayment,
	canAdd,
}: DealDetailsInvestorPaymentScheduleProps) => {
	const { data: schedulesData, isLoading } = useDealInvestorSchedules(dealId)

	const [expandedInvestors, setExpandedInvestors] = useState<Set<string>>(
		new Set(),
	)
	const [showAllMonths, setShowAllMonths] = useState<Set<string>>(new Set())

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
						<InvestorAccordion
							key={investorSchedule.investorId}
							investorSchedule={investorSchedule}
							schedule={schedule}
							isExpanded={isExpanded}
							showAll={showAll}
							visiblePayments={visiblePayments}
							hasMorePayments={hasMorePayments}
							canAdd={canAdd}
							onToggle={() => toggleInvestor(investorSchedule.investorId)}
							onToggleShowAll={() => toggleShowAll(investorSchedule.investorId)}
							onPaymentClick={(payment) =>
								onPaymentClick?.(payment, investorSchedule.investorId)
							}
							onAddPayment={() =>
								onAddPayment?.(
									'COMPANY_TO_INVESTOR',
									investorSchedule.investorId,
								)
							}
						/>
					)
				})}
			</div>
		</Card>
	)
}

interface InvestorAccordionProps {
	investorSchedule: {
		investorId: string
		investorName: string
		schedules: InvestorDealPaymentSchedule[]
	}
	schedule: InvestorDealPaymentSchedule
	isExpanded: boolean
	showAll: boolean
	visiblePayments: InvestorPaymentScheduleItem[]
	hasMorePayments: boolean
	canAdd?: boolean
	onToggle: () => void
	onToggleShowAll: () => void
	onPaymentClick: (payment: InvestorPaymentScheduleItem) => void
	onAddPayment: () => void
}

const InvestorAccordion = ({
	investorSchedule,
	schedule,
	isExpanded,
	showAll,
	visiblePayments,
	hasMorePayments,
	canAdd,
	onToggle,
	onToggleShowAll,
	onPaymentClick,
	onAddPayment,
}: InvestorAccordionProps) => {
	const contentRef = useRef<HTMLDivElement>(null)

	useEffect(() => {
		if (isExpanded) {
			const timer = setTimeout(() => {
				if (contentRef.current) {
					const rect = contentRef.current.getBoundingClientRect()
					const currentScroll = window.scrollY || window.pageYOffset
					const targetPosition = currentScroll + rect.top - 70

					window.scrollTo({
						top: targetPosition,
						behavior: 'smooth',
					})
				}
			}, 300)

			return () => clearTimeout(timer)
		}
	}, [isExpanded])

	return (
		<div>
			<div
				onClick={onToggle}
				className='w-full p-4 flex items-center justify-between hover:bg-wash/50 transition-colors text-left cursor-pointer'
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
							Ежемесячный платеж: {formatCurrency(schedule.monthlyPayment)} ·
							Срок: {schedule.term} мес. · Период:{' '}
							{formatDate(schedule.startDate)} — {formatDate(schedule.endDate)}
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
							onAddPayment()
						}}
					>
						Добавить платеж
					</Button>
				)}
			</div>

			<AnimatePresence>
				{isExpanded && (
					<motion.div
						ref={contentRef}
						initial={{ height: 0, opacity: 0 }}
						animate={{ height: 'auto', opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						transition={{ duration: 0.3, ease: 'easeInOut' }}
						style={{ overflow: 'hidden' }}
					>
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
								<Button variant='outline' size='sm' onClick={onToggleShowAll}>
									{!showAll
										? `Показать все ${schedule.payments.length} месяцев`
										: 'Скрыть'}
								</Button>
							</div>
						)}
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	)
}
