import { Button, Input, Modal, Spinner } from '@/components/ui'
import { CAR_STATUS_OPTIONS } from '@/entities/car/constants'
import { useCarById, useUpdateCar } from '@/entities/car/hooks'
import type { UpdateCarInput } from '@/entities/car/types'
import {
	type CarFormValues,
	carFormSchema,
	mapCarToFormValues,
} from '@/features/cars/lib/car-schemas'
import { getApiErrorMessage } from '@/shared/api/api-error'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

interface UpdateCarModalProps {
	isOpen: boolean
	onClose: () => void
	carId: string
}

export const UpdateCarModal = ({
	carId,
	isOpen,
	onClose,
}: UpdateCarModalProps) => {
	const { data: car, isLoading } = useCarById(isOpen ? carId : '')
	const { mutateAsync: updateCar } = useUpdateCar()

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors, isSubmitting },
	} = useForm<CarFormValues>({
		resolver: zodResolver(carFormSchema),
		values: car ? mapCarToFormValues(car) : undefined,
	})

	const onSubmit = async (data: CarFormValues) => {
		try {
			const updateData: UpdateCarInput = {
				make: data.make,
				model: data.model,
				year: data.year,
				vin: data.vin || null,
				licensePlate: data.licensePlate || null,
				color: data.color || null,
				equipment: data.equipment || null,
				showroom: data.showroom || null,
				purchasePrice: data.purchasePrice,
				sellingPrice: data.sellingPrice,
				status: data.status,
				comments: data.comments || null,
				notes: data.notes,
			}

			await updateCar({ id: carId, data: updateData })
			toast.success('Машина успешно обновлена')
			onClose()
		} catch (error) {
			toast.error(getApiErrorMessage(error))
		}
	}

	const handleClose = () => {
		onClose()
		reset()
	}

	return (
		<Modal
			isOpen={isOpen}
			onClose={handleClose}
			title='Редактировать машину'
			size='xl'
		>
			{isLoading ? (
				<div className='flex justify-center py-10'>
					<Spinner size='lg' />
				</div>
			) : (
				<form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
					<div className='grid grid-cols-2 gap-4'>
						<Input
							label='Марка'
							placeholder='Toyota'
							{...register('make')}
							error={errors.make?.message}
						/>
						<Input
							label='Модель'
							placeholder='Camry'
							{...register('model')}
							error={errors.model?.message}
						/>
					</div>

					<div className='grid grid-cols-2 gap-4'>
						<Input
							label='Год выпуска'
							type='number'
							placeholder='2022'
							{...register('year', { valueAsNumber: true })}
							error={errors.year?.message}
						/>
						<Input
							label='VIN'
							placeholder='JTDBE32K120123456'
							{...register('vin')}
							error={errors.vin?.message}
						/>
					</div>

					<div className='grid grid-cols-2 gap-4'>
						<Input
							label='Гос. номер'
							placeholder='А777АА05'
							{...register('licensePlate')}
							error={errors.licensePlate?.message}
						/>
						<Input
							label='Цвет'
							placeholder='Черный'
							{...register('color')}
							error={errors.color?.message}
						/>
					</div>

					<div className='grid grid-cols-2 gap-4'>
						<Input
							label='Комплектация'
							placeholder='Престиж'
							{...register('equipment')}
							error={errors.equipment?.message}
						/>
						<Input
							label='Автосалон'
							placeholder='Тойота Центр Москва'
							{...register('showroom')}
							error={errors.showroom?.message}
						/>
					</div>

					<div className='grid grid-cols-2 gap-4'>
						<Input
							label='Цена покупки (₽)'
							type='number'
							placeholder='2500000'
							{...register('purchasePrice', { valueAsNumber: true })}
							error={errors.purchasePrice?.message}
						/>
						<Input
							label='Цена продажи (₽)'
							type='number'
							placeholder='2800000'
							{...register('sellingPrice', { valueAsNumber: true })}
							error={errors.sellingPrice?.message}
						/>
					</div>

					<div>
						<label className='block text-sm font-medium text-white mb-1'>
							Статус
						</label>
						<select
							{...register('status')}
							className='w-full px-4 py-2 bg-dark text-white border border-gray-700 rounded-lg focus:outline-none focus:border-accent transition-colors duration-200'
						>
							{CAR_STATUS_OPTIONS.map((option) => (
								<option key={option.value} value={option.value}>
									{option.label}
								</option>
							))}
						</select>
						{errors.status && (
							<p className='mt-1 text-sm text-error'>{errors.status.message}</p>
						)}
					</div>

					<div>
						<label className='block text-sm font-medium text-white mb-1'>
							Комментарии
						</label>
						<textarea
							{...register('comments')}
							placeholder='Дополнительная информация о машине'
							rows={3}
							className='w-full px-4 py-2 bg-dark text-white border border-gray-700 rounded-lg focus:outline-none focus:border-accent transition-colors duration-200 placeholder:text-gray-500'
						/>
					</div>

					<div className='flex justify-end gap-3 pt-4'>
						<Button type='button' variant='secondary' onClick={handleClose}>
							Отмена
						</Button>
						<Button type='submit' isLoading={isSubmitting}>
							Сохранить
						</Button>
					</div>
				</form>
			)}
		</Modal>
	)
}
