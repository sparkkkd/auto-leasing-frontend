import { AnimatePresence, motion } from 'framer-motion'
import { useRef, useState } from 'react'

import { cn, formatCurrency, formatDate } from '@/shared/utils'

import { Button, Card } from '@/components/ui'
import { ClientDetailsPaymentScheduleCards } from './ClientDetailsPaymentScheduleCards'
import { ClientDetailsPaymentScheduleTable } from './ClientDetailsPaymentScheduleTable'

import type {
	DealPaymentSchedule,
	PaymentScheduleItem,
} from '@/entities/client/types'
interface ClientDetailsPaymentScheduleProps {
	schedules: DealPaymentSchedule[]
	isLoading: boolean
	onPaymentClick?: (payment: PaymentScheduleItem, dealId: string) => void
}

const INITIAL_VISIBLE_MONTHS = 12

export const ClientDetailsPaymentSchedule = ({
	schedules,
	isLoading,
	onPaymentClick,
}: ClientDetailsPaymentScheduleProps) => {
	const [showDealId, setShowDealId] = useState('')
	const [showAll, setShowAll] = useState<Record<string, boolean>>({})

	const dealRefs = useRef<Record<string, HTMLDivElement | null>>({})

	const handleShowDealId = (dealId: string) => {
		const isExpanding = showDealId !== dealId

		if (isExpanding) {
			setShowDealId(dealId)

			setTimeout(() => {
				dealRefs.current[dealId]?.scrollIntoView({
					behavior: 'smooth',
					block: 'start',
				})
			}, 300)
		} else {
			setShowDealId('')
		}
	}

	const toggleShowAll = (dealId: string) => {
		setShowAll((prev) => ({ ...prev, [dealId]: !prev[dealId] }))
	}

	if (isLoading) {
		return (
			<Card>
				<h2 className='text-lg font-semibold mb-4'>График платежей</h2>
				<div className='text-sm text-muted'>Загрузка...</div>
			</Card>
		)
	}

	return (
		<div>
			<h2 className='pt-6 text-lg font-semibold mb-2'>График платежей</h2>

			<div className='space-y-6'>
				{schedules &&
					schedules.map((schedule) => {
						const isShowAll = showAll[schedule.dealId] || false
						const visiblePayments = isShowAll
							? schedule.payments
							: schedule.payments.slice(0, INITIAL_VISIBLE_MONTHS)
						const hasMorePayments =
							schedule.payments.length > INITIAL_VISIBLE_MONTHS

						return (
							<Card
								padding='none'
								key={schedule.dealId}
								ref={(el) => {
									dealRefs.current[schedule.dealId] = el
								}}
							>
								<div
									className={cn(
										'py-2 px-2 bg-edge/50 rounded-t-lg rounded-b-lg cursor-pointer hover:bg-edge/80 transition-colors duration-200',
										showDealId === schedule.dealId &&
											'border-b border-edge/50 rounded-b-none',
									)}
									onClick={() => handleShowDealId(schedule.dealId)}
								>
									<div className='text-sm font-semibold'>
										Сделка: {schedule.dealContractNumber}
									</div>
									<div className='text-xs text-muted mt-1'>
										Ежемесячный платеж:{' '}
										{formatCurrency(schedule.monthlyPayment)} · Срок:{' '}
										{schedule.term} мес. · Начало:{' '}
										{formatDate(schedule.startDate)} · Конец{' '}
										{formatDate(schedule.endDate)}
									</div>
								</div>

								<AnimatePresence>
									{showDealId === schedule.dealId && (
										<motion.div
											className='overflow-hidden'
											initial={{ height: 0 }}
											animate={{ height: 'auto' }}
											exit={{ height: 0 }}
											transition={{ duration: 0.3 }}
										>
											<ClientDetailsPaymentScheduleTable
												className='hidden md:table'
												schedule={schedule}
												visiblePayments={visiblePayments}
												onPaymentClick={(payment) =>
													onPaymentClick?.(payment, schedule.dealId)
												}
											/>

											<ClientDetailsPaymentScheduleCards
												className='md:hidden'
												schedule={schedule}
												visiblePayments={visiblePayments}
												onPaymentClick={(payment) =>
													onPaymentClick?.(payment, schedule.dealId)
												}
											/>

											{hasMorePayments && (
												<div className='p-4 border-t border-edge/50'>
													<Button
														variant='outline'
														size='sm'
														onClick={() => toggleShowAll(schedule.dealId)}
													>
														{!isShowAll
															? `Показать все ${schedule.payments.length} месяцев`
															: 'Скрыть'}
													</Button>
												</div>
											)}
										</motion.div>
									)}
								</AnimatePresence>
							</Card>
						)
					})}
			</div>
		</div>
	)
}
