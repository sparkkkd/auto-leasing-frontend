import { useNavigate } from 'react-router-dom'

import { Badge, Card, Spinner } from '@/components/ui'
import { useInvestorOverduePayments } from '@/entities/deal'
import type { OverdueInvestorPayment } from '@/entities/investor'
import { OVERDUE_STATUS_CONFIG } from '@/shared/constants/configs'
import { useMediaQuery } from '@/shared/hooks'
import { routes } from '@/shared/routes'
import { cn, formatCurrency, formatDate } from '@/shared/utils'

const WIDGET_LIMIT = 5

interface OverdueInvestorWidgetProps {
	className?: string
	onClick?: (id: string) => void
}

export const OverdueInvestorWidget = ({
	onClick,
	className,
}: OverdueInvestorWidgetProps) => {
	const isMobile = useMediaQuery('(max-width: 768px)')

	const navigate = useNavigate()
	const { data: overduePayments, isLoading } = useInvestorOverduePayments()

	if (isLoading) {
		return (
			<Card padding='sm'>
				<div className='flex items-center justify-between'>
					<h2 className='text-lg font-semibold'>
						Контроль платежей инвесторам
					</h2>
					<Spinner className='w-4 h-4' />
				</div>
			</Card>
		)
	}

	if (!overduePayments || overduePayments.length === 0) {
		return (
			<Card>
				<h2 className='text-lg font-semibold mb-3'>
					Контроль платежей инвесторам
				</h2>
				<div className='text-center'>
					<div className='text-3xl mb-2'>🎉</div>
					<p className='text-sm text-muted'>
						Просрочек инвесторам нет. Отличная работа!
					</p>
				</div>
			</Card>
		)
	}

	const sortedPayments = [...overduePayments].sort((a, b) => {
		const priorityA = OVERDUE_STATUS_CONFIG[a.status].priority
		const priorityB = OVERDUE_STATUS_CONFIG[b.status].priority
		return priorityA - priorityB
	})

	const displayedPayments = sortedPayments.slice(0, WIDGET_LIMIT)
	const hasMore = overduePayments.length > WIDGET_LIMIT
	const remainingCount = overduePayments.length - WIDGET_LIMIT

	return (
		<Card padding='none' className={cn(className, 'w-full')} isClean={isMobile}>
			<div className='p-4'>
				<div className='flex items-center justify-between'>
					<h2 className='text-lg font-semibold'>
						Контроль платежей инвесторам
					</h2>
					<Badge variant='danger' className='pb-[6px] leading-none'>
						{overduePayments.length}
					</Badge>
				</div>
			</div>

			<div className='divide-y divide-edge flex flex-col gap-4 md:gap-0'>
				{displayedPayments.map((payment) => (
					<OverdueInvestorWidgetItem
						key={`${payment.dealId}-${payment.currentMonth}`}
						payment={payment}
						onClick={onClick}
						isMobile={isMobile}
					/>
				))}
			</div>

			{hasMore && (
				<div className='p-3 border-t border-edge bg-wash/30'>
					<button
						onClick={() => navigate('/overdue-investors')}
						className='w-full text-sm text-accent hover:underline cursor-pointer text-center'
					>
						Показать все ({remainingCount} ещё) →
					</button>
				</div>
			)}
		</Card>
	)
}

interface OverdueInvestorWidgetItemProps {
	payment: OverdueInvestorPayment
	onClick?: (id: string) => void
	isMobile: boolean
}

const OverdueInvestorWidgetItem = ({
	payment,
	onClick,
	isMobile,
}: OverdueInvestorWidgetItemProps) => {
	const config = OVERDUE_STATUS_CONFIG[payment.status]

	const handleClick = () => {
		if (onClick) {
			onClick(routes.deals.details(payment.dealId))
		} else {
			window.location.href = routes.investors.details(payment.investorId)
		}
	}

	return (
		<Card
			className='p-4 hover:bg-wash/50 transition-colors cursor-pointer md:rounded-none shadow-none! active:bg-wash/50'
			onClick={handleClick}
			isClean={!isMobile}
		>
			<div className='flex items-start justify-between gap-3 mb-2'>
				<div className='min-w-0 flex-1'>
					<div className='text-sm font-medium truncate'>
						{payment.investorName}
					</div>
					<div className='text-sm font-medium truncate'>
						{payment.dealContractNumber}
					</div>
					<div className='text-xs text-muted mt-0.5'>
						{payment.currentMonth}-й платеж ·{' '}
						{formatDate(payment.nextPaymentDate)}
					</div>
					{payment.investorContactPerson && (
						<div className='text-xs text-muted mt-0.5'>
							Контакт: {payment.investorContactPerson}
						</div>
					)}
				</div>
				<Badge variant={config.variant} className='shrink-0 text-[10px]'>
					{config.label}
				</Badge>
			</div>
			<div className='flex items-center justify-between gap-y-2'>
				<div className='text-sm font-medium'>
					{formatCurrency(payment.monthlyPayment)}
				</div>
				<span className='text-sm text-muted'>
					{config.desc(payment.daysUntilDue)}
				</span>
			</div>
		</Card>
	)
}
