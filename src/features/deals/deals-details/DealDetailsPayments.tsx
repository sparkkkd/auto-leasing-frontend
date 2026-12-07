import { Badge, Card } from '@/components/ui'
import type { DealPayment } from '@/entities/deal/types'
import { formatCurrency, formatDate } from '@/shared/utils'

interface DealDetailsPaymentsProps {
	payments: DealPayment[]
}

const DIRECTION_MAP = {
	CLIENT_TO_COMPANY: { label: 'От клиента', variant: 'success' as const },
	COMPANY_TO_INVESTOR: { label: 'Инвестору', variant: 'info' as const },
}

export const DealDetailsPayments = ({ payments }: DealDetailsPaymentsProps) => {
	if (payments.length === 0) {
		return (
			<Card className='p-4 md:p-6'>
				<h2 className='text-lg font-semibold text-ink mb-4'>
					История платежей
				</h2>
				<div className='text-sm text-muted'>Платежи пока не поступали</div>
			</Card>
		)
	}

	return (
		<Card padding='none'>
			<div className='p-4'>
				<h2 className='text-lg font-semibold'>История платежей</h2>
			</div>
			<div className='overflow-x-auto'>
				<table className='w-full text-sm'>
					<thead>
						<tr className='bg-wash '>
							<th className='text-left py-3 px-4 font-medium text-muted'>
								Дата
							</th>
							<th className='text-left py-3 px-4 font-medium text-muted'>
								Направление
							</th>
							<th className='text-left py-3 px-4 font-medium text-muted'>
								Сумма
							</th>
							<th className='text-left py-3 px-4 font-medium text-muted'>
								Комментарий
							</th>
						</tr>
					</thead>
					<tbody>
						{payments.map((payment) => (
							<tr
								key={payment.id}
								className='border-b border-edge last:border-b-0'
							>
								<td className='py-3 px-4 text-ink'>
									{formatDate(payment.paymentDate)}
								</td>
								<td className='py-3 px-4'>
									<Badge variant={DIRECTION_MAP[payment.direction].variant}>
										{DIRECTION_MAP[payment.direction].label}
									</Badge>
								</td>
								<td className='py-3 px-4 font-medium text-ink'>
									{formatCurrency(payment.amount)}
								</td>
								<td className='py-3 px-4 text-muted'>
									{payment.comments || '—'}
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</Card>
	)
}
