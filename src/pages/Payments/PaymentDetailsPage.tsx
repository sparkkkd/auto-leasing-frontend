import { useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import { PAYMENT_DIRECTION_MAP } from '@/entities/payment'
import { usePaymentById } from '@/entities/payment/hooks'
import { useBreadcrumbs } from '@/shared/hooks'
import { useCan } from '@/shared/hooks/useCan'
import { queryKeys } from '@/shared/lib/queryKeys'
import { routes } from '@/shared/routes'
import { formatCurrency } from '@/shared/utils'

import { Spinner } from '@/components/ui'
import { BackButton } from '@/components/ui/BackButton'
import { DocumentsSection } from '@/features/documents/DocumentsSection'
import { DocumentFormModal } from '@/features/documents/modal/DocumentFormModal'
import { PaymentDetailsDeal } from '@/features/payments/payment-details/PaymentDetailsDeal'
import { PaymentDetailsHeader } from '@/features/payments/payment-details/PaymentDetailsHeader'
import { PaymentDetailsInfo } from '@/features/payments/payment-details/PaymentDetailsInfo'

export const PaymentDetailsPage = () => {
	const navigate = useNavigate()

	const queryClient = useQueryClient()

	const { can } = useCan()
	const isEmployee = can(['MANAGER', 'ADMIN'])

	const [isDocModalOpen, setIsDocModalOpen] = useState(false)

	const { id } = useParams<{ id: string }>()
	const { data: payment, isLoading } = usePaymentById(id || '')

	useBreadcrumbs(['Рабочее пространство', 'Платежи', `Детали платежа`])

	if (isLoading || !payment) {
		return (
			<div className='flex items-center justify-center min-h-[400px]'>
				<Spinner />
			</div>
		)
	}

	const handleDocumentSuccess = () => {
		if (payment.id) {
			queryClient.invalidateQueries({
				queryKey: queryKeys.payments.detail(payment.id),
			})
			queryClient.invalidateQueries({ queryKey: queryKeys.documents.lists() })
		}
	}

	const paymentDisplayName = `${formatCurrency(payment.amount)} ${PAYMENT_DIRECTION_MAP[payment.direction].label}`

	return (
		<div className='space-y-6'>
			<BackButton onClick={() => navigate(routes.payments.list)} />

			<PaymentDetailsHeader
				payment={payment}
				navigate={() => navigate(routes.payments.list)}
			/>
			<PaymentDetailsDeal payment={payment} />
			<PaymentDetailsInfo payment={payment} />

			{payment.documents && (
				<DocumentsSection
					documents={payment.documents}
					title='Прикреплённые документы'
					emptyMessage='К платежу не прикреплены документы'
					canAdd={isEmployee}
					onAddDocument={() => setIsDocModalOpen(true)}
				/>
			)}

			{isEmployee && (
				<DocumentFormModal
					isOpen={isDocModalOpen}
					onClose={() => setIsDocModalOpen(false)}
					preselectedEntity={{
						type: 'payment',
						id: payment.id,
						displayName: paymentDisplayName,
					}}
					onSuccess={handleDocumentSuccess}
				/>
			)}
		</div>
	)
}
