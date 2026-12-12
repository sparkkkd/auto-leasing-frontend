import { useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import {
	useClientPaymentSchedule,
	type PaymentScheduleItem,
} from '@/entities/client'
import { useDealById } from '@/entities/deal/hooks'
import { useBreadcrumbs } from '@/shared/hooks'
import { useCan } from '@/shared/hooks/useCan'
import { queryKeys } from '@/shared/lib/queryKeys'
import { routes } from '@/shared/routes'

import { Spinner } from '@/components/ui'
import { BackButton } from '@/components/ui/BackButton'
import { DealDetailsContractScans } from '@/features/deals/deals-details/DealDetailsContractScans'
import { DealDetailsFinance } from '@/features/deals/deals-details/DealDetailsFinance'
import { DealDetailsHeader } from '@/features/deals/deals-details/DealDetailsHeader'
import { DealDetailsParties } from '@/features/deals/deals-details/DealDetailsParties'
import { DealDetailsPayments } from '@/features/deals/deals-details/DealDetailsPayments'
import { DealDetailsPaymentSchedule } from '@/features/deals/deals-details/DealDetailsPaymentSchedule'
import { DocumentsSection } from '@/features/documents/DocumentsSection'
import { PaymentFormModal } from '@/features/payments/modal/PaymentFormModal'

export const DealDetailsPage = () => {
	const navigate = useNavigate()

	const queryClient = useQueryClient()

	const { can } = useCan()
	const isEmployee = can(['MANAGER', 'ADMIN'])

	const { id } = useParams<{ id: string }>()
	const { data: deal, isLoading } = useDealById(id || '')

	const { data: scheduleData, isLoading: isLoadingSchedule } =
		useClientPaymentSchedule(deal?.client.id || '')

	const dealSchedule = scheduleData?.schedules.find(
		(s) => s.dealId === deal!.id,
	)

	const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false)
	const [initialPaymentValues, setInitialPaymentValues] = useState<{
		paymentDate: string
		amount: string
	} | null>(null)

	const handlePaymentClick = (payment: PaymentScheduleItem) => {
		if (!payment.paymentId && payment.status !== 'paid' && isEmployee) {
			setInitialPaymentValues({
				paymentDate: payment.dueDate,
				amount: payment.amount?.toString() || deal!.monthlyPayment.toString(),
			})
			setIsPaymentModalOpen(true)
		} else if (payment.paymentId && payment.status == 'paid') {
			navigate(routes.payments.details(payment.paymentId))
		} else {
			return
		}
	}

	const handlePaymentSuccess = () => {
		if (deal?.client.id) {
			queryClient.invalidateQueries({
				queryKey: queryKeys.clients.paymentSchedule(deal.client.id),
			})
		}
	}

	useBreadcrumbs([
		'Рабочее пространство',
		'Сделки',
		deal ? `${deal.contractNumber}` : '',
	])

	if (isLoading || !deal) {
		return (
			<div className='flex items-center justify-center min-h-[400px]'>
				<Spinner />
			</div>
		)
	}

	return (
		<div className='space-y-6'>
			<BackButton onClick={() => navigate(routes.deals.list)} />
			<DealDetailsHeader
				deal={deal}
				navigate={() => navigate(routes.deals.list)}
			/>
			<DealDetailsFinance deal={deal} />
			<DealDetailsParties deal={deal} />

			<DealDetailsContractScans deal={deal} />

			{deal.documents && deal.documents.length > 0 && (
				<DocumentsSection
					documents={deal.documents}
					title='Дополнительные документы'
				/>
			)}

			<DealDetailsPayments payments={deal.payments} />

			{dealSchedule && (
				<DealDetailsPaymentSchedule
					schedule={dealSchedule}
					isLoading={isLoadingSchedule}
					onPaymentClick={handlePaymentClick}
				/>
			)}

			<PaymentFormModal
				isOpen={isPaymentModalOpen}
				onClose={() => {
					setIsPaymentModalOpen(false)
					setInitialPaymentValues(null)
				}}
				dealId={deal.id}
				initialValues={initialPaymentValues}
				dealContractNumber={deal.contractNumber}
				onSuccess={handlePaymentSuccess}
			/>
		</div>
	)
}
