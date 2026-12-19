import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'

import { useDeletePayment } from '@/entities/payment'
import { getApiErrorMessage } from '@/shared/api/api-error'
import { DIRECTION_MAP } from '@/shared/constants/configs'
import { useConfirmDialog } from '@/shared/hooks'
import { useCan } from '@/shared/hooks/useCan'
import { routes } from '@/shared/routes'
import { formatCurrency, formatDate } from '@/shared/utils'

import { Badge, Button, Card, ConfirmDialog } from '@/components/ui'
import { PaymentFormModal } from '@/features/payments/modal/PaymentFormModal'

import type { PaymentDetails } from '@/entities/payment/types'

interface PaymentDetailsHeaderProps {
	payment: PaymentDetails
	navigate: () => void
}

export const PaymentDetailsHeader = ({
	payment,
	navigate,
}: PaymentDetailsHeaderProps) => {
	const [isEditOpen, setIsEditOpen] = useState(false)

	const dirConfig = DIRECTION_MAP[payment.direction]

	const deleteMutation = useDeletePayment()

	const confirmDialog = useConfirmDialog()

	const { can } = useCan()
	const isEmployee = can(['MANAGER', 'ADMIN'])
	const isAdmin = can(['ADMIN'])

	const handleDelete = () => {
		confirmDialog.open(async () => {
			try {
				await deleteMutation.mutateAsync(payment.id)
				toast.success('Платеж удален')
				navigate()
			} catch (error) {
				toast.error(getApiErrorMessage(error) || 'Ошибка удаления')
				throw error
			}
		})
	}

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

					<div className='mt-3 text-xs text-muted/70'>
						<div>Дата создания: {formatDate(payment.paymentDate)}</div>
						<div>
							Последний раз редактировали: {formatDate(payment.updatedAt)}
						</div>
					</div>
				</div>
				<div className='flex gap-2 shrink-0'>
					{isEmployee && (
						<Button
							variant='outline'
							size='sm'
							onClick={() => setIsEditOpen(true)}
						>
							Редактировать
						</Button>
					)}

					{isAdmin && (
						<Button
							variant='danger'
							size='sm'
							onClick={handleDelete}
							disabled={deleteMutation.isPending}
						>
							Удалить
						</Button>
					)}
				</div>
			</div>

			{isEmployee && (
				<PaymentFormModal
					isOpen={isEditOpen}
					onClose={() => setIsEditOpen(false)}
					payment={payment}
				/>
			)}

			{isAdmin && (
				<ConfirmDialog
					isOpen={confirmDialog.isOpen}
					onClose={confirmDialog.close}
					onConfirm={confirmDialog.handleConfirm}
					title='Удалить платеж?'
					message={`Платеж ${DIRECTION_MAP[payment.direction].label.toLowerCase()} «${formatCurrency(payment.amount)}» будет удален. Это действие нельзя отменить.`}
					confirmText='Удалить'
					variant='danger'
					isLoading={confirmDialog.isLoading}
				/>
			)}
		</Card>
	)
}
