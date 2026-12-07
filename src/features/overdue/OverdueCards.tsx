import { Badge, Card, type BadgeVariant } from '@/components/ui'
import type { OverduePayment } from '@/entities/deal/types'
import { cn, formatCurrency, formatDate } from '@/shared/utils'

interface OverdueCardsProps {
	className?: string
	payments: OverduePayment[]
	onClick: (dealId: string) => void
}

type OverdueVariant = 'warning' | 'critical' | 'overdue'

interface StatusConfigMeta {
	label: 'Внимание' | 'Критично' | 'Просрочено'
	variant: BadgeVariant
	desc: (days: number) => string
}

const STATUS_CONFIG: Record<OverdueVariant, StatusConfigMeta> = {
	overdue: {
		label: 'Просрочено',
		variant: 'danger',
		desc: (days: number) => `Просрочка: ${Math.abs(days)} дн.`,
	},
	critical: {
		label: 'Критично',
		variant: 'warning',
		desc: () => 'Оплата сегодня/завтра',
	},
	warning: {
		label: 'Внимание',
		variant: 'default',
		desc: (days: number) => `Оплата через ${days} дн.`,
	},
}

export const OverdueCards = ({
	className,
	payments,
	onClick,
}: OverdueCardsProps) => {
	return (
		<div className={cn('md:hidden divide-y divide-edge space-y-4', className)}>
			{payments.map((payment) => (
				<OverdueCard
					key={`${payment.dealId}-${payment.currentMonth}`}
					payment={payment}
					onClick={onClick}
				/>
			))}
		</div>
	)
}

interface OverdueCardProps {
	payment: OverduePayment
	onClick: (id: string) => void
}

const OverdueCard = ({ onClick, payment }: OverdueCardProps) => {
	const config = STATUS_CONFIG[payment.status]

	return (
		<Card
			key={payment.dealId}
			className='p-4 hover:bg-wash/50 active:bg-wash transition-colors cursor-pointer'
			onClick={() => onClick(payment.dealId)}
		>
			<div className='flex items-start justify-between gap-x-3 mb-3'>
				<div className='min-w-0 flex-1'>
					<div className='text-base font-semibold text-ink truncate'>
						{payment.clientName}
					</div>
					<div className='text-sm font-semibold text-accent truncate'>
						{payment.dealContractNumber}
					</div>
					<div className='text-xs text-muted mt-1'>
						{payment.currentMonth}-й платеж по сделке
					</div>
				</div>
				<Badge variant={config.variant} className='shrink-0'>
					{config.label}
				</Badge>
			</div>

			<div className='space-y-2 text-sm'>
				<div className='flex justify-between'>
					<span className='text-muted'>Сумма:</span>
					<span className='font-medium text-ink'>
						{formatCurrency(payment.monthlyPayment)}
					</span>
				</div>
				<div className='flex justify-between'>
					<span className='text-muted'>Дата платежа:</span>
					<span>{formatDate(payment.nextPaymentDate)}</span>
				</div>
				<div className='flex justify-between pt-2 border-t border-edge'>
					<span className='text-red font-medium'>
						{config.desc(payment.daysUntilDue)}
					</span>
					<span className='text-accent text-xs flex items-center'>
						Открыть сделку →
					</span>
				</div>
			</div>
		</Card>
	)
}
