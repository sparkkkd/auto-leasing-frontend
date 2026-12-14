import { DIRECTION_MAP } from '@/shared/constants/configs'
import { routes } from '@/shared/routes'
import { cn, formatCurrency, formatDate } from '@/shared/utils'

import { Badge } from '@/components/ui'

import type { DealPayment } from '@/entities/deal'

interface DealDetailsPaymentTableProps {
	className?: string
	payments: DealPayment[]
	onClick: (id: string) => void
}

export const DealDetailsPaymentTable = ({
	className,
	payments,
	onClick,
}: DealDetailsPaymentTableProps) => {
	return (
		<table className={cn('w-full text-sm', className)}>
			<thead>
				<tr className='bg-wash '>
					<th className='text-left py-3 px-4 font-medium text-muted'>
						Дата создания
					</th>
					<th className='text-left py-3 px-4 font-medium text-muted'>
						Дата платежа
					</th>
					<th className='text-left py-3 px-4 font-medium text-muted'>
						Направление
					</th>
					<th className='text-left py-3 px-4 font-medium text-muted'>Сумма</th>
					<th className='text-left py-3 px-4 font-medium text-muted'>
						Комментарий
					</th>
				</tr>
			</thead>
			<tbody>
				{payments.map((payment) => (
					<PaymentRow key={payment.id} payment={payment} onClick={onClick} />
				))}
			</tbody>
		</table>
	)
}

interface PaymentRowProps {
	payment: DealPayment
	onClick: (id: string) => void
}

const PaymentRow = ({ onClick, payment }: PaymentRowProps) => {
	return (
		<tr
			className='border-b border-edge/50 last:border-b-0 hover:bg-wash/50 cursor-pointer'
			onClick={() => onClick(routes.payments.details(payment.id))}
		>
			<td className='py-3 px-4'>{formatDate(payment.createdAt)}</td>
			<td className='py-3 px-4'>{formatDate(payment.paymentDate)}</td>
			<td className='py-3 px-4'>
				<Badge variant={DIRECTION_MAP[payment.direction].variant}>
					{DIRECTION_MAP[payment.direction].label}
				</Badge>
			</td>
			<td className='py-3 px-4 font-medium'>
				{formatCurrency(payment.amount)}
			</td>
			<td className='py-3 px-4 text-muted'>{payment.comments || '—'}</td>
		</tr>
	)
}
