import { useParams } from 'react-router-dom'

import { Spinner } from '@/components/ui'
import {
	useClientById,
	useClientPaymentSchedule,
} from '@/entities/client/hooks'
import { ClientDetailsCars } from '@/features/clients/client-details/ClientDetailsCars'
import { ClientDetailsDeals } from '@/features/clients/client-details/ClientDetailsDeals'
import { ClientDetailsHeader } from '@/features/clients/client-details/ClientDetailsHeader'
import { ClientDetailsInfo } from '@/features/clients/client-details/ClientDetailsInfo'
import { ClientDetailsPaymentSchedule } from '@/features/clients/client-details/ClientDetailsPaymentSchedule'

export const ClientDetailsPage = () => {
	const { id } = useParams<{ id: string }>()

	const { data: client, isLoading: isLoadingClient } = useClientById(id || '')
	const { data: scheduleData, isLoading: isLoadingSchedule } =
		useClientPaymentSchedule(id || '')

	if (isLoadingClient || !client) {
		return (
			<div className='flex items-center justify-center min-h-[400px]'>
				<Spinner />
			</div>
		)
	}

	return (
		<div className='space-y-6'>
			<ClientDetailsHeader client={client} />

			<ClientDetailsInfo client={client} />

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
