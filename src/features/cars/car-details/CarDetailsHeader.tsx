import { useState } from 'react'
import toast from 'react-hot-toast'

import { CAR_STATUS_MAP, useDeleteCar } from '@/entities/car'
import { getApiErrorMessage } from '@/shared/api/api-error'
import { useConfirmDialog } from '@/shared/hooks'
import { useCan } from '@/shared/hooks/useCan'

import { Badge, Button, Card, ConfirmDialog } from '@/components/ui'
import { CarFormModal } from '@/features/cars/modal/CarFormModal'

import type { CarDetails } from '@/entities/car/types'
import { formatDate } from '@/shared/utils'

interface CarDetailsHeaderProps {
	car: CarDetails
	navigate: () => void
}

export const CarDetailsHeader = ({ car, navigate }: CarDetailsHeaderProps) => {
	const [isEditOpen, setIsEditOpen] = useState(false)

	const deleteMutation = useDeleteCar()

	const confirmDialog = useConfirmDialog()

	const { can } = useCan()
	const isEmployee = can(['MANAGER', 'ADMIN'])
	const isAdmin = can(['ADMIN'])

	const handleDelete = () => {
		confirmDialog.open(async () => {
			try {
				await deleteMutation.mutateAsync(car.id)
				toast.success('Машина удалена')
				navigate()
			} catch (error) {
				toast.error(getApiErrorMessage(error) || 'Ошибка удаления')
				throw error
			}
		})
	}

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

					<div className='mt-3 text-xs text-muted/70'>
						<div>Дата создания: {formatDate(car.createdAt)}</div>
						<div>Последний раз редактировали: {formatDate(car.updatedAt)}</div>
					</div>
				</div>

				<div className='flex gap-2 shrink-0'>
					{isEmployee && (
						<Button
							variant='outline'
							size='sm'
							onClick={() => setIsEditOpen(true)}
						>
							Редактировать
						</Button>
					)}
					{isAdmin && (
						<Button
							variant='danger'
							size='sm'
							onClick={handleDelete}
							disabled={deleteMutation.isPending}
						>
							Удалить
						</Button>
					)}
				</div>
			</div>

			{isEmployee && (
				<CarFormModal
					isOpen={isEditOpen}
					onClose={() => setIsEditOpen(false)}
					car={car}
				/>
			)}

			{isAdmin && (
				<ConfirmDialog
					isOpen={confirmDialog.isOpen}
					onClose={confirmDialog.close}
					onConfirm={confirmDialog.handleConfirm}
					title='Удалить машину?'
					message={`Машина «${car.make} ${car.model} ${car.year}» будет удалена. Это действие нельзя отменить.`}
					confirmText='Удалить'
					variant='danger'
					isLoading={confirmDialog.isLoading}
				/>
			)}
		</Card>
	)
}
