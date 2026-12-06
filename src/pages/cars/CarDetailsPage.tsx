import { useNavigate, useParams } from 'react-router-dom'

import { Spinner } from '@/components/ui'
import { BackButton } from '@/components/ui/BackButton'
import { useCarById, useCarInsurance } from '@/entities/car/hooks'
import { CarDetailsClient } from '@/features/cars/car-details/CarDetailsClient'
import { CarDetailsDeals } from '@/features/cars/car-details/CarDetailsDeals'
import { CarDetailsHeader } from '@/features/cars/car-details/CarDetailsHeader'
import { CarDetailsInfo } from '@/features/cars/car-details/CarDetailsInfo'
import { CarDetailsInsurance } from '@/features/cars/car-details/CarDetailsInsurance'
import { routes } from '@/shared/routes'

export const CarDetailsPage = () => {
	const navigate = useNavigate()

	const { id } = useParams<{ id: string }>()
	const { data: car, isLoading } = useCarById(id || '')
	const { data: insurance } = useCarInsurance(id || '')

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

			<CarDetailsHeader car={car} />
			<CarDetailsInfo car={car} />

			{car.clientId && car.client && <CarDetailsClient client={car.client} />}

			{car.deals.length > 0 && <CarDetailsDeals deals={car.deals} />}

			<CarDetailsInsurance insurance={insurance} carId={id || ''} />
		</div>
	)
}
