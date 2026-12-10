import { Badge, Button, Card } from '@/components/ui'
import { CAR_STATUS_MAP } from '@/entities/car'
import type { CarDetails } from '@/entities/car/types'
import { CarFormModal } from '@/features/cars/modal/CarFormModal'
import { useState } from 'react'

interface CarDetailsHeaderProps {
	car: CarDetails
}

export const CarDetailsHeader = ({ car }: CarDetailsHeaderProps) => {
	const [isEditOpen, setIsEditOpen] = useState(false)

	return (
		<Card className='p-4 md:p-6'>
			<div className='flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4'>
				<div>
					<div className='flex items-center gap-3 flex-wrap'>
						<h1 className='text-2xl font-bold'>
							{car.make} {car.model} {car.year}
						</h1>
						<Badge variant={CAR_STATUS_MAP[car.status]?.variant || 'default'}>
							{CAR_STATUS_MAP[car.status]?.label || car.status}
						</Badge>
					</div>

					<div className='mt-3 space-y-1 text-sm text-muted'>
						{car.licensePlate && (
							<div>
								<span className='font-medium'>Гос. номер:</span>{' '}
								<span className='font-mono'>{car.licensePlate || 'Нет'}</span>
							</div>
						)}
						{car.vin && (
							<div>
								<span className='font-medium'>VIN:</span>{' '}
								<span className='font-mono'>{car.vin || 'Нет'}</span>
							</div>
						)}
						{car.color && (
							<div>
								<span className='font-medium'>Цвет:</span> {car.color}
							</div>
						)}
						{car.equipment && (
							<div>
								<span className='font-medium'>Комплектация:</span>{' '}
								{car.equipment}
							</div>
						)}
					</div>
				</div>

				<div className='flex gap-2 shrink-0'>
					<Button
						variant='outline'
						size='sm'
						onClick={() => setIsEditOpen(true)}
					>
						Редактировать
					</Button>
					<Button variant='danger' size='sm'>
						Удалить
					</Button>
				</div>
			</div>

			<CarFormModal
				isOpen={isEditOpen}
				onClose={() => setIsEditOpen(false)}
				car={car}
			/>
		</Card>
	)
}
