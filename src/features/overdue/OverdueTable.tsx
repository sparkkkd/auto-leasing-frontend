import { OVERDUE_STATUS_CONFIG } from '@/shared/constants/finance-configs'
import { cn, formatCurrency, formatDate, formatPhone } from '@/shared/utils'

import { Badge } from '@/components/ui'

import type { OverduePayment } from '@/entities/deal/types'
import { routes } from '@/shared/routes'

interface OverdueTableProps {
	className?: string
	payments: OverduePayment[]
	onClick: (dealId: string) => void
}

export const OverdueTable = ({
	className,
	payments,
	onClick,
}: OverdueTableProps) => {
	return (
		<table className={cn('w-full rounded-xl overflow-hidden', className)}>
			<thead>
				<tr className='bg-wash'>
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
	const config = OVERDUE_STATUS_CONFIG[payment.status]

	return (
		<tr
			key={payment.dealId}
			className='border-b border-edge/50 last:border-b-0 hover:bg-wash/50 transition-colors cursor-pointer'
			onClick={() => onClick(routes.deals.details(payment.dealId))}
		>
			<td className='py-3 px-4 flex flex-col gap-y-1'>
				<div className='text-sm font-medium'>{payment.clientName}</div>
				<div className='text-sm text-muted'>
					{formatPhone(payment.clientPhone)}
				</div>
			</td>
			<td className='py-3 px-4'>
				<div className='text-sm text-accent hover:underline'>
					{payment.dealContractNumber}
				</div>
			</td>
			<td className='py-3 px-4 text-sm'>{payment.currentMonth} месяц</td>
			<td className='py-3 px-4 text-sm font-medium'>
				{formatCurrency(payment.monthlyPayment)}
			</td>
			<td className='py-3 px-4 text-sm'>
				{formatDate(payment.nextPaymentDate)}
			</td>
			<td className='py-3 px-4 min-w-[145px]'>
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
