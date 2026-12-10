import { useNavigate, useParams } from 'react-router-dom'

import { Spinner } from '@/components/ui'
import { BackButton } from '@/components/ui/BackButton'
import { usePaymentById } from '@/entities/payment/hooks'
import { DocumentsSection } from '@/features/documents/DocumentsSection'
import { PaymentDetailsDeal } from '@/features/payments/payment-details/PaymentDetailsDeal'
import { PaymentDetailsHeader } from '@/features/payments/payment-details/PaymentDetailsHeader'
import { PaymentDetailsInfo } from '@/features/payments/payment-details/PaymentDetailsInfo'
import { useBreadcrumbs } from '@/shared/hooks'
import { routes } from '@/shared/routes'

export const PaymentDetailsPage = () => {
	const navigate = useNavigate()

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
				/>
			)}
		</div>
	)
}
