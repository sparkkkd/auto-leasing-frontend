import { useNavigate, useParams } from 'react-router-dom'

import { useCarById } from '@/entities/car/hooks'
import { useBreadcrumbs } from '@/shared/hooks'
import { routes } from '@/shared/routes'

import { Spinner } from '@/components/ui'
import { BackButton } from '@/components/ui/BackButton'
import { CarDetailsClient } from '@/features/cars/car-details/CarDetailsClient'
import { CarDetailsDeals } from '@/features/cars/car-details/CarDetailsDeals'
import { CarDetailsExpenses } from '@/features/cars/car-details/CarDetailsExpenses'
import { CarDetailsHeader } from '@/features/cars/car-details/CarDetailsHeader'
import { CarDetailsInfo } from '@/features/cars/car-details/CarDetailsInfo'
import { DocumentsSection } from '@/features/documents/DocumentsSection'

export const CarDetailsPage = () => {
	const navigate = useNavigate()

	const { id } = useParams<{ id: string }>()
	const { data: car, isLoading } = useCarById(id || '')

	useBreadcrumbs([
		'Рабочее пространство',
		'Автомобили',
		car ? `${car.make} ${car.model} ${car.year}` : '',
	])

	if (isLoading || !car) {
		return (
			<div className='flex items-center justify-center min-h-[400px]'>
				<Spinner />
			</div>
		)
	}

	return (
		<div className='space-y-6'>
			<BackButton onClick={() => navigate(routes.cars.list)} />

			<CarDetailsHeader car={car} navigate={() => navigate(routes.cars.list)} />
			<CarDetailsInfo car={car} />

			{car.documents && (
				<DocumentsSection
					documents={car.documents}
					title='Документы автомобиля'
					showExpiryStatus={true}
				/>
			)}

			{car.clientId && car.client && <CarDetailsClient client={car.client} />}

			{car.deals.length > 0 && <CarDetailsDeals deals={car.deals} />}

			{car.expenses.length > 0 && (
				<CarDetailsExpenses expenses={car.expenses} />
			)}
		</div>
	)
}
