import { AnimatePresence, motion } from 'framer-motion'
import { useRef, useState } from 'react'

import { cn, formatCurrency, formatDate } from '@/shared/utils'

import { Badge, Button, Card } from '@/components/ui'
import { InvestorDetailsPaymentScheduleCards } from './InvestorDetailsPaymentScheduleCards'
import { InvestorDetailsPaymentScheduleTable } from './InvestorDetailsPaymentScheduleTable'

import { DEAL_STATUS_MAP } from '@/entities/deal'
import type {
	InvestorDealPaymentSchedule,
	InvestorPaymentScheduleItem,
} from '@/entities/investor/types'

interface InvestorDetailsPaymentScheduleProps {
	schedules: InvestorDealPaymentSchedule[]
	isLoading: boolean
	onPaymentClick?: (
		payment: InvestorPaymentScheduleItem,
		dealId: string,
	) => void
}

const INITIAL_VISIBLE_MONTHS = 12

export const InvestorDetailsPaymentSchedule = ({
	schedules,
	isLoading,
	onPaymentClick,
}: InvestorDetailsPaymentScheduleProps) => {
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
				<h2 className='text-lg font-semibold mb-4'>
					График платежей инвестору
				</h2>
				<div className='text-sm text-muted'>Загрузка...</div>
			</Card>
		)
	}

	return (
		<div>
			<h2 className='pt-6 text-lg font-semibold mb-2'>
				График платежей инвестору
			</h2>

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
									<div className='flex items-center gap-2 text-sm font-semibold'>
										<div>Сделка: {schedule.dealContractNumber}</div>
										<Badge
											className='-translate-y-[1px]'
											variant={DEAL_STATUS_MAP[schedule.dealStatus].variant}
										>
											{DEAL_STATUS_MAP[schedule.dealStatus].label}
										</Badge>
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
											<InvestorDetailsPaymentScheduleTable
												className='hidden md:table'
												schedule={schedule}
												visiblePayments={visiblePayments}
												onPaymentClick={(payment) =>
													onPaymentClick?.(payment, schedule.dealId)
												}
											/>

											<InvestorDetailsPaymentScheduleCards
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
