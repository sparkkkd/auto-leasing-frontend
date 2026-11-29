import { Button, Input, Modal } from '@/components/ui'
import { CAR_STATUS_OPTIONS, CAR_STATUS_VALUES } from '@/entities/car/constants'
import { useCreateCar } from '@/entities/car/hooks'
import { getApiErrorMessage } from '@/shared/api/api-error'
import {
	licensePlateSchema,
	notesSchema,
	optionalString,
	requiredString,
	vinSchema,
} from '@/shared/utils/validation/schemas'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { z } from 'zod'

const createCarSchema = z.object({
	make: requiredString('Укажите марку'),
	model: requiredString('Укажите модел'),
	year: z
		.number({ error: 'Должно быть числом' })
		.min(1900, { error: 'Минимальный год: 1900' })
		.max(new Date().getFullYear() + 1, { error: 'Некорректный год' }),
	vin: vinSchema,
	licensePlate: licensePlateSchema,
	color: optionalString(),
	equipment: optionalString(),
	showroom: optionalString(),
	purchasePrice: z
		.number({ error: 'Должно быть числом' })
		.min(0, { error: 'Цена не может быть отрицательной' }),
	sellingPrice: z
		.number({ error: 'Должно быть числом' })
		.min(0, { error: 'Цена не может быть отрицательной' }),
	status: z.enum(CAR_STATUS_VALUES),
	comments: optionalString(),
	notes: notesSchema,
})

type CreateCarFormValues = z.infer<typeof createCarSchema>

interface CreateCarModalProps {
	isOpen: boolean
	onClose: () => void
}

export const CreateCarModal = ({ isOpen, onClose }: CreateCarModalProps) => {
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors, isSubmitting },
	} = useForm<CreateCarFormValues>({
		resolver: zodResolver(createCarSchema),
		defaultValues: {
			make: '',
			model: '',
			year: new Date().getFullYear(),
			vin: '',
			licensePlate: '',
			color: '',
			equipment: '',
			showroom: '',
			purchasePrice: 0,
			sellingPrice: 0,
			status: 'IN_STOCK',
			comments: '',
			notes: [],
		},
	})

	const { mutateAsync: createCar } = useCreateCar()

	const onSubmit = async (data: CreateCarFormValues) => {
		try {
			await createCar(data)
			toast.success('Машина успешна создана')
			reset()
			onClose()
		} catch (error) {
			console.log(error)
			toast.error(getApiErrorMessage(error))
		}
	}

	const handleClose = () => {
		reset()
		onClose()
	}

	return (
		<Modal
			isOpen={isOpen}
			onClose={handleClose}
			title='Добавить машину'
			size='xl'
		>
			<form className='space-y-4' onSubmit={handleSubmit(onSubmit)}>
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
						placeholder='В777'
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
		</Modal>
	)
}
