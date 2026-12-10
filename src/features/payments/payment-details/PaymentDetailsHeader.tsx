import { Badge, Button, Card } from '@/components/ui'
import type { PaymentDetails } from '@/entities/payment/types'
import { PaymentFormModal } from '@/features/payments/modal/PaymentFormModal'
import { routes } from '@/shared/routes'
import { formatCurrency, formatDate } from '@/shared/utils'
import { useState } from 'react'
import { Link } from 'react-router-dom'

interface PaymentDetailsHeaderProps {
	payment: PaymentDetails
}

const DIRECTION_MAP = {
	CLIENT_TO_COMPANY: { label: 'От клиента', variant: 'success' as const },
	COMPANY_TO_INVESTOR: { label: 'Инвестору', variant: 'info' as const },
}

export const PaymentDetailsHeader = ({
	payment,
}: PaymentDetailsHeaderProps) => {
	const [isEditOpen, setIsEditOpen] = useState(false)

	const dirConfig = DIRECTION_MAP[payment.direction]

	return (
		<Card>
			<div className='flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4'>
				<div>
					<div className='flex items-center gap-3 flex-wrap'>
						<h1 className='text-2xl font-bold'>
							{formatCurrency(payment.amount)}
						</h1>
						<Badge variant={dirConfig.variant}>{dirConfig.label}</Badge>
					</div>
					<div className='mt-2 text-sm text-muted'>
						<span>Дата платежа: {formatDate(payment.paymentDate)} | </span>
						<span>Сделка: </span>
						<Link
							to={routes.deals.details(payment.deal.id)}
							className='text-muted font-medium hover:text-accent transition-colors duration-200'
						>
							{payment.deal.contractNumber}
						</Link>
					</div>
				</div>
				<div className='flex gap-2 shrink-0'>
					<Button
						variant='outline'
						size='sm'
						onClick={() => setIsEditOpen(true)}
					>
						Редактировать
					</Button>
					<Button variant='danger' size='sm'>
						Удалить
					</Button>
				</div>
			</div>

			<PaymentFormModal
				isOpen={isEditOpen}
				onClose={() => setIsEditOpen(false)}
				payment={payment}
			/>
		</Card>
	)
}
