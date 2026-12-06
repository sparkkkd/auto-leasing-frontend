import { Badge, Card, type BadgeVariant } from '@/components/ui'
import type {
	DealPaymentSchedule,
	PaymentScheduleItem,
} from '@/entities/client/types'
import { cn, formatCurrency, formatDate } from '@/shared/utils'
import { AnimatePresence, motion } from 'framer-motion'
import { useRef, useState } from 'react'

interface ClientDetailsPaymentScheduleProps {
	schedules: DealPaymentSchedule[]
	isLoading: boolean
}

type PaymentStatus = 'paid' | 'pending' | 'overdue'
interface PaymentMeta {
	label: string
	variant: BadgeVariant
}

const PAYMENTS_STATUS_MAP: Record<PaymentStatus, PaymentMeta> = {
	paid: { label: 'Оплачено', variant: 'success' },
	pending: { label: 'Ожидается', variant: 'default' },
	overdue: { label: 'Просрочено', variant: 'danger' },
}

export const ClientDetailsPaymentSchedule = ({
	schedules,
	isLoading,
}: ClientDetailsPaymentScheduleProps) => {
	const [showDealId, setShowDealId] = useState('')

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

	if (isLoading) {
		return (
			<Card>
				<h2 className='text-lg font-semibold text-ink mb-4'>График платежей</h2>
				<div className='text-sm text-muted'>Загрузка...</div>
			</Card>
		)
	}

	return (
		<div>
			<h2 className='pt-6 text-lg font-semibold mb-2'>График платежей</h2>

			<div className='space-y-6'>
				{schedules.map((schedule) => (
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
									'border-b border-edge rounded-b-none',
							)}
							onClick={() => handleShowDealId(schedule.dealId)}
						>
							<div className='text-sm font-semibold'>
								Сделка: {schedule.dealContractNumber}
							</div>
							<div className='text-xs text-muted mt-1'>
								Ежемесячный платеж: {formatCurrency(schedule.monthlyPayment)} ·{' '}
								Срок: {schedule.term} мес. · Начало:{' '}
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
									<table className='w-full text-sm rounded-2xl'>
										<thead>
											<tr className='bg-edge/50 rounded-2xl'>
												<th className='text-left py-2 px-3 font-medium text-muted'>
													Месяц
												</th>
												<th className='text-left py-2 px-3 font-medium text-muted'>
													Дата платежа
												</th>
												<th className='text-left py-2 px-3 font-medium text-muted'>
													Сумма
												</th>
												<th className='text-left py-2 px-3 font-medium text-muted'>
													Статус
												</th>
											</tr>
										</thead>
										<tbody>
											{schedule.payments.map((payment) => (
												<ShcheduleRow
													key={payment.id}
													monthlyPayment={schedule.monthlyPayment}
													payment={payment}
												/>
											))}
										</tbody>
									</table>
								</motion.div>
							)}
						</AnimatePresence>
					</Card>
				))}
			</div>
		</div>
	)
}

interface ShcheduleRowProps {
	payment: PaymentScheduleItem
	monthlyPayment: number
}

const ShcheduleRow = ({ payment, monthlyPayment }: ShcheduleRowProps) => {
	return (
		<tr className='border-b border-edge last:border-b-0'>
			<td className='py-2 px-3'>{payment.month}</td>
			<td className='py-2 px-3'>{formatDate(payment.dueDate)}</td>
			<td className='py-2 px-3'>
				{payment.amount
					? formatCurrency(payment.amount)
					: formatCurrency(monthlyPayment)}
			</td>
			<td className='py-2 px-3'>
				<Badge variant={PAYMENTS_STATUS_MAP[payment.status].variant}>
					{PAYMENTS_STATUS_MAP[payment.status].label}
				</Badge>
			</td>
		</tr>
	)
}
