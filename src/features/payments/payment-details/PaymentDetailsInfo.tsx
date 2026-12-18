import { Card } from '@/components/ui'
import type { PaymentDetails } from '@/entities/payment/types'
import { formatDate } from '@/shared/utils'

interface PaymentDetailsInfoProps {
	payment: PaymentDetails
}

export const PaymentDetailsInfo = ({ payment }: PaymentDetailsInfoProps) => {
	return (
		<Card>
			<h2 className='text-lg font-semibold mb-4'>Информация о платеже</h2>

			<div className='space-y-4'>
				<div>
					<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
						Дата создания
					</div>
					<div className='text-sm'>{formatDate(payment.createdAt)}</div>
				</div>

				{payment.comments && (
					<div>
						<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
							Комментарий
						</div>
						<div className='text-sm whitespace-pre-wrap'>
							{payment.comments}
						</div>
					</div>
				)}

				{payment.notes.length > 0 && (
					<div>
						<div className='text-xs font-medium text-muted uppercase tracking-wider mb-2'>
							Заметки
						</div>
						<ul className='space-y-2'>
							{payment.notes.map((note, index) => (
								<li
									key={index}
									className='text-sm bg-wash/50 p-2 rounded border border-edge'
								>
									<span className='text-muted'>{index + 1}.</span> {note}
								</li>
							))}
						</ul>
					</div>
				)}

				{!payment.comments && payment.notes.length === 0 && (
					<div className='text-sm text-muted'>
						Комментарии и заметки не добавлены
					</div>
				)}
			</div>
		</Card>
	)
}
