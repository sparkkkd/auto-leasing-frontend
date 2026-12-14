import { useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import {
	useClientById,
	useClientPaymentSchedule,
} from '@/entities/client/hooks'
import { useBreadcrumbs } from '@/shared/hooks'
import { useCan } from '@/shared/hooks/useCan'
import { queryKeys } from '@/shared/lib/queryKeys'
import { routes } from '@/shared/routes'

import { Spinner } from '@/components/ui'
import { BackButton } from '@/components/ui/BackButton'
import { ClientDetailsCars } from '@/features/clients/client-details/ClientDetailsCars'
import { ClientDetailsDeals } from '@/features/clients/client-details/ClientDetailsDeals'
import { ClientDetailsHeader } from '@/features/clients/client-details/ClientDetailsHeader'
import { ClientDetailsInfo } from '@/features/clients/client-details/ClientDetailsInfo'
import { ClientDetailsPaymentSchedule } from '@/features/clients/client-details/ClientDetailsPaymentSchedule'
import { DocumentsSection } from '@/features/documents/DocumentsSection'
import { PaymentFormModal } from '@/features/payments/modal/PaymentFormModal'

import type { PaymentScheduleItem } from '@/entities/client'
import { DocumentFormModal } from '@/features/documents/modal/DocumentFormModal'
import { formatFullName } from '@/shared/utils'

export const ClientDetailsPage = () => {
	const navigate = useNavigate()

	const queryClient = useQueryClient()

	const { can } = useCan()
	const isEmployee = can(['MANAGER', 'ADMIN'])

	const [isDocModalOpen, setIsDocModalOpen] = useState(false)

	const { id } = useParams<{ id: string }>()

	const { data: client, isLoading: isLoadingClient } = useClientById(id || '')
	const { data: scheduleData, isLoading: isLoadingSchedule } =
		useClientPaymentSchedule(id || '')

	const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false)
	const [initialPaymentValues, setInitialPaymentValues] = useState<{
		paymentDate: string
		amount: string
	} | null>(null)
	const [selectedDealId, setSelectedDealId] = useState<string | null>(null)

	const handlePaymentClick = (payment: PaymentScheduleItem, dealId: string) => {
		if (!payment.paymentId && payment.status !== 'paid' && isEmployee) {
			setSelectedDealId(dealId)
			setInitialPaymentValues({
				paymentDate: payment.dueDate,
				amount: payment.amount?.toString() || '',
			})
			setIsPaymentModalOpen(true)
		} else if (payment.paymentId && payment.status === 'paid') {
			navigate(routes.payments.details(payment.paymentId))
		}
	}

	const handlePaymentSuccess = () => {
		if (id) {
			queryClient.invalidateQueries({
				queryKey: queryKeys.clients.paymentSchedule(id),
			})
		}
	}

	const handleDocumentSuccess = () => {
		if (client?.id) {
			queryClient.invalidateQueries({
				queryKey: queryKeys.clients.detail(client.id),
			})
			queryClient.invalidateQueries({ queryKey: queryKeys.documents.lists() })
		}
	}

	useBreadcrumbs([
		'Рабочее пространство',
		'Клиенты',
		client ? `${client.lastName} ${client.firstName}` : '',
	])

	if (isLoadingClient || !client) {
		return (
			<div className='flex items-center justify-center min-h-[400px]'>
				<Spinner />
			</div>
		)
	}

	const clientDisplayName = formatFullName(
		client.lastName,
		client.firstName,
		client.middleName,
	)

	return (
		<div className='space-y-6'>
			<BackButton onClick={() => navigate(routes.clients.list)} />

			<ClientDetailsHeader
				client={client}
				navigate={() => navigate(routes.clients.list)}
			/>

			<ClientDetailsInfo client={client} />

			{client.documents && (
				<DocumentsSection
					documents={client.documents}
					title='Документы клиента'
					showExpiryStatus
					canAdd={isEmployee}
					onAddDocument={() => setIsDocModalOpen(true)}
				/>
			)}

			{client.deals.length > 0 && <ClientDetailsDeals deals={client.deals} />}

			{client.cars.length > 0 && <ClientDetailsCars cars={client.cars} />}

			{scheduleData && scheduleData.schedules.length > 0 && (
				<ClientDetailsPaymentSchedule
					schedules={scheduleData.schedules}
					isLoading={isLoadingSchedule}
					onPaymentClick={handlePaymentClick}
				/>
			)}

			{isEmployee && (
				<PaymentFormModal
					isOpen={isPaymentModalOpen && !!selectedDealId}
					onClose={() => {
						setIsPaymentModalOpen(false)
						setInitialPaymentValues(null)
						setSelectedDealId(null)
					}}
					dealId={selectedDealId}
					initialValues={initialPaymentValues}
					onSuccess={handlePaymentSuccess}
				/>
			)}

			{isEmployee && (
				<DocumentFormModal
					isOpen={isDocModalOpen}
					onClose={() => setIsDocModalOpen(false)}
					preselectedEntity={{
						type: 'client',
						id: client.id,
						displayName: clientDisplayName,
					}}
					onSuccess={handleDocumentSuccess}
				/>
			)}
		</div>
	)
}
