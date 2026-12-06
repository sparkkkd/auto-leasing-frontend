import { Link } from 'react-router-dom'

import { Card } from '@/components/ui'
import type { ClientCar } from '@/entities/client/types'

interface ClientDetailsCarsProps {
	cars: ClientCar[]
}

export const ClientDetailsCars = ({ cars }: ClientDetailsCarsProps) => {
	return (
		<Card className='p-4 md:p-6'>
			<h2 className='mb-2 md:mb-4 text-lg font-semibold'>Автомобили</h2>

			<div className='space-y-3'>
				{cars.map((car) => (
					<Link
						key={car.id}
						to={`/cars/${car.id}`}
						className='block p-4 border border-edge rounded-lg hover:bg-wash/50 transition-colors'
					>
						<div className='text-sm font-semibold text-accent mb-2'>
							{car.make} {car.model} {car.year}
						</div>

						<div className='space-y-1 text-sm text-muted'>
							{car.color && (
								<div>
									<span className='font-medium text-ink'>Цвет:</span>{' '}
									{car.color}
								</div>
							)}
							{car.licensePlate && (
								<div>
									<span className='font-medium text-ink'>Гос. номер:</span>{' '}
									{car.licensePlate}
								</div>
							)}
							{car.vin && (
								<div>
									<span className='font-medium text-ink'>VIN:</span> {car.vin}
								</div>
							)}
							{car.equipment && (
								<div>
									<span className='font-medium text-ink'>Комплектация:</span>{' '}
									{car.equipment}
								</div>
							)}
						</div>
					</Link>
				))}
			</div>
		</Card>
	)
}
