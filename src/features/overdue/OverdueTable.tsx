import { Badge } from '@/components/ui'
import type { OverduePayment } from '@/entities/deal/types'
import { cn, formatCurrency, formatDate } from '@/shared/utils'

interface OverdueTableProps {
	className?: string
	payments: OverduePayment[]
	onClick: (dealId: string) => void
}

const STATUS_CONFIG = {
	overdue: {
		label: 'Просрочено',
		variant: 'danger' as const,
		desc: (days: number) => `на ${Math.abs(days)} дн.`,
	},
	critical: {
		label: 'Критично',
		variant: 'warning' as const,
		desc: () => 'остался 1 день',
	},
	warning: {
		label: 'Внимание',
		variant: 'default' as const,
		desc: (days: number) => `осталось ${days} дн.`,
	},
}

export const OverdueTable = ({
	className,
	payments,
	onClick,
}: OverdueTableProps) => {
	return (
		<table
			className={cn(
				'w-full border-separate border-spacing-0 border border-edge rounded-lg overflow-hidden',
				className,
			)}
		>
			<thead>
				<tr className='bg-wash border-b border-edge'>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/4'>
						Клиент
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/5'>
						Сделка
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Платеж
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Сумма
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Дата
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Статус
					</th>
				</tr>
			</thead>
			<tbody>
				{payments.map((payment) => (
					<OverdueRow
						key={`${payment.dealId}-${payment.currentMonth}`}
						payment={payment}
						onClick={onClick}
					/>
				))}
			</tbody>
		</table>
	)
}

interface OverdueRowProps {
	payment: OverduePayment
	onClick: (id: string) => void
}

const OverdueRow = ({ onClick, payment }: OverdueRowProps) => {
	const config = STATUS_CONFIG[payment.status]

	return (
		<tr
			key={payment.dealId}
			className='border-b border-edge last:border-b-0 hover:bg-wash/50 transition-colors cursor-pointer'
			onClick={() => onClick(payment.dealId)}
		>
			<td className='py-3 px-4'>
				<div className='text-sm font-medium text-ink'>{payment.clientName}</div>
			</td>
			<td className='py-3 px-4'>
				<div className='text-sm text-accent hover:underline'>
					{payment.dealContractNumber}
				</div>
			</td>
			<td className='py-3 px-4 text-sm text-ink'>
				{payment.currentMonth} месяц
			</td>
			<td className='py-3 px-4 text-sm font-medium text-ink'>
				{formatCurrency(payment.monthlyPayment)}
			</td>
			<td className='py-3 px-4 text-sm text-ink'>
				{formatDate(payment.nextPaymentDate)}
			</td>
			<td className='py-3 px-4'>
				<div className='flex flex-col items-start gap-1'>
					<Badge variant={config.variant}>{config.label}</Badge>
					<span className='text-[10px] text-muted'>
						{config.desc(payment.daysUntilDue)}
					</span>
				</div>
			</td>
		</tr>
	)
}
