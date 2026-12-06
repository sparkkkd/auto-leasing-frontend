import { Badge, Button, Card } from '@/components/ui'
import { CAR_STATUS_MAP } from '@/entities/car'
import type { CarDetails } from '@/entities/car/types'

interface CarDetailsHeaderProps {
	car: CarDetails
}

export const CarDetailsHeader = ({ car }: CarDetailsHeaderProps) => {
	return (
		<Card className='p-4 md:p-6'>
			<div className='flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4'>
				<div>
					<div className='flex items-center gap-3 flex-wrap'>
						<h1 className='text-2xl font-bold text-ink'>
							{car.make} {car.model} {car.year}
						</h1>
						<Badge variant={CAR_STATUS_MAP[car.status]?.variant || 'default'}>
							{CAR_STATUS_MAP[car.status]?.label || car.status}
						</Badge>
					</div>

					<div className='mt-3 space-y-1 text-sm text-muted'>
						{car.licensePlate && (
							<div>
								<span className='font-medium text-ink'>Гос. номер:</span>{' '}
								<span className='font-mono'>{car.licensePlate}</span>
							</div>
						)}
						{car.vin && (
							<div>
								<span className='font-medium text-ink'>VIN:</span>{' '}
								<span className='font-mono'>{car.vin}</span>
							</div>
						)}
						{car.color && (
							<div>
								<span className='font-medium text-ink'>Цвет:</span> {car.color}
							</div>
						)}
						{car.equipment && (
							<div>
								<span className='font-medium text-ink'>Комплектация:</span>{' '}
								{car.equipment}
							</div>
						)}
					</div>
				</div>

				<div className='flex gap-2 shrink-0'>
					<Button variant='outline' size='sm'>
						Редактировать
					</Button>
					<Button variant='danger' size='sm'>
						Удалить
					</Button>
				</div>
			</div>
		</Card>
	)
}
