import { useNavigate, useParams } from 'react-router-dom'

import {
	useClientById,
	useClientPaymentSchedule,
} from '@/entities/client/hooks'
import { routes } from '@/shared/routes'

import { Spinner } from '@/components/ui'
import { BackButton } from '@/components/ui/BackButton'
import { ClientDetailsCars } from '@/features/clients/client-details/ClientDetailsCars'
import { ClientDetailsDeals } from '@/features/clients/client-details/ClientDetailsDeals'
import { ClientDetailsHeader } from '@/features/clients/client-details/ClientDetailsHeader'
import { ClientDetailsInfo } from '@/features/clients/client-details/ClientDetailsInfo'
import { ClientDetailsPaymentSchedule } from '@/features/clients/client-details/ClientDetailsPaymentSchedule'
import { DocumentsSection } from '@/features/documents/DocumentsSection'
import { useBreadcrumbs } from '@/shared/hooks'

export const ClientDetailsPage = () => {
	const navigate = useNavigate()

	const { id } = useParams<{ id: string }>()

	const { data: client, isLoading: isLoadingClient } = useClientById(id || '')
	const { data: scheduleData, isLoading: isLoadingSchedule } =
		useClientPaymentSchedule(id || '')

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
				/>
			)}

			{client.deals.length > 0 && <ClientDetailsDeals deals={client.deals} />}

			{client.cars.length > 0 && <ClientDetailsCars cars={client.cars} />}

			{scheduleData && scheduleData.schedules.length > 0 && (
				<ClientDetailsPaymentSchedule
					schedules={scheduleData.schedules}
					isLoading={isLoadingSchedule}
				/>
			)}
		</div>
	)
}
