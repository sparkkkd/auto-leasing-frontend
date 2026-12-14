import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useMemo } from 'react'
import { Controller, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { useCreateCar, useUpdateCar } from '@/entities/car/hooks'
import { carFormSchema, type CarFormValues } from '@/entities/car/schemas'
import { useClients } from '@/entities/client/hooks'
import { getApiErrorMessage } from '@/shared/api/api-error'
import { cn, formInputClass } from '@/shared/utils'

import { CAR_STATUS_OPTIONS } from '@/entities/car'

import { Button, FormField, Modal } from '@/components/ui'

import { Select } from '@/components/ui/Select'
import type { CarDetails } from '@/entities/car/types'
import { useMediaQuery } from '@/shared/hooks'

interface CarFormModalProps {
	isOpen: boolean
	onClose: () => void
	car?: CarDetails | null
}

export const CarFormModal = ({ isOpen, onClose, car }: CarFormModalProps) => {
	const isEdit = !!car
	const title = isEdit ? 'Редактировать машину' : 'Новая машина'

	const isMobile = useMediaQuery('(max-width: 768px)')

	const createMutation = useCreateCar()
	const updateMutation = useUpdateCar()

	const { data: clientsData } = useClients({ limit: 1000 })

	const clientOptions = useMemo(
		() =>
			(clientsData?.data ?? []).map((c) => ({
				value: c.id,
				label: `${c.lastName} ${c.firstName} ${c.middleName || ''}`.trim(),
			})),
		[clientsData],
	)

	const form = useForm<CarFormValues>({
		resolver: zodResolver(carFormSchema),
		defaultValues: {
			make: '',
			model: '',
			year: '',
			vin: '',
			licensePlate: '',
			color: '',
			equipment: '',
			showroom: '',
			comments: '',
			notes: '',
			clientId: '',
			status: 'IN_STOCK',
			purchasePrice: '',
			sellingPrice: '',
		},
	})

	useEffect(() => {
		if (!isOpen) return

		if (car) {
			form.reset({
				make: car.make,
				model: car.model,
				year: String(car.year),
				vin: car.vin || '',
				licensePlate: car.licensePlate || '',
				color: car.color || '',
				equipment: car.equipment || '',
				showroom: car.showroom || '',
				comments: car.comments || '',
				notes: (car.notes || []).join('\n'),
				clientId: car.clientId || '',
				status: car.status || 'IN_STOCK',
				purchasePrice: String(car.purchasePrice),
				sellingPrice: String(car.sellingPrice),
			})
		} else {
			form.reset({
				make: '',
				model: '',
				year: '',
				vin: '',
				licensePlate: '',
				color: '',
				equipment: '',
				showroom: '',
				comments: '',
				notes: '',
				clientId: '',
				status: 'IN_STOCK',
				purchasePrice: '',
				sellingPrice: '',
			})
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isOpen, car])

	const isSubmitting = createMutation.isPending || updateMutation.isPending

	const onSubmit = async (values: CarFormValues) => {
		const promise =
			isEdit && car
				? updateMutation.mutateAsync({ id: car.id, values })
				: createMutation.mutateAsync(values)

		toast.promise(
			promise,
			{
				loading: 'Сохранение...',
				success: isEdit ? 'Машина обновлена' : 'Машина создана',
				error: (err) => getApiErrorMessage(err) || 'Ошибка сохранения',
			},
			{ position: 'top-center' },
		)

		promise.then(() => onClose()).catch(() => {})
	}

	return (
		<Modal isOpen={isOpen} onClose={onClose} title={title} size='3xl'>
			<form
				onSubmit={form.handleSubmit(onSubmit)}
				noValidate
				className='space-y-4'
			>
				<div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
					<FormField
						label='Марка'
						required
						error={form.formState.errors.make?.message}
					>
						<input
							type='text'
							{...form.register('make')}
							className={formInputClass(!!form.formState.errors.make)}
							placeholder='Toyota'
						/>
					</FormField>

					<FormField
						label='Модель'
						required
						error={form.formState.errors.model?.message}
					>
						<input
							type='text'
							{...form.register('model')}
							className={formInputClass(!!form.formState.errors.model)}
							placeholder='Camry'
						/>
					</FormField>

					<FormField
						label='Год выпуска'
						required
						error={form.formState.errors.year?.message}
					>
						<input
							type='number'
							{...form.register('year')}
							className={formInputClass(!!form.formState.errors.year)}
							placeholder='2024'
							min={1900}
							max={2100}
						/>
					</FormField>
				</div>

				<div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
					<FormField label='VIN' error={form.formState.errors.vin?.message}>
						<input
							type='text'
							{...form.register('vin')}
							className={formInputClass(!!form.formState.errors.vin)}
							placeholder='JTDBE32K120123456'
							maxLength={17}
						/>
					</FormField>

					<FormField
						label='Госномер'
						error={form.formState.errors.licensePlate?.message}
					>
						<input
							type='text'
							{...form.register('licensePlate')}
							className={formInputClass(!!form.formState.errors.licensePlate)}
							placeholder='А111АА05'
						/>
					</FormField>

					<FormField label='Цвет' error={form.formState.errors.color?.message}>
						<input
							type='text'
							{...form.register('color')}
							className={formInputClass(!!form.formState.errors.color)}
							placeholder='Черный'
						/>
					</FormField>
				</div>

				<div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
					<FormField
						label='Комплектация'
						error={form.formState.errors.equipment?.message}
					>
						<input
							type='text'
							{...form.register('equipment')}
							className={formInputClass(!!form.formState.errors.equipment)}
							placeholder='Престиж'
						/>
					</FormField>

					<FormField
						label='Автосалон'
						error={form.formState.errors.showroom?.message}
					>
						<input
							type='text'
							{...form.register('showroom')}
							className={formInputClass(!!form.formState.errors.showroom)}
							placeholder='Тойота Центр Москва'
						/>
					</FormField>

					<FormField
						label='Статус'
						error={form.formState.errors.status?.message}
					>
						{!isMobile ? (
							<Controller
								name='status'
								control={form.control}
								render={({ field }) => (
									<Select
										options={CAR_STATUS_OPTIONS}
										value={field.value}
										onChange={field.onChange}
										isError={!!form.formState.errors.status?.message}
										placeholder='Статус'
										isClearable
										isSearchable={false}
									/>
								)}
							/>
						) : (
							<select
								{...form.register('status')}
								className={formInputClass(!!form.formState.errors.status)}
							>
								{CAR_STATUS_OPTIONS.map(({ value, label }) => (
									<option key={value} value={value}>
										{label}
									</option>
								))}
							</select>
						)}
					</FormField>
				</div>

				<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
					<FormField
						label='Цена покупки'
						required
						error={form.formState.errors.purchasePrice?.message}
					>
						<input
							type='number'
							{...form.register('purchasePrice')}
							className={formInputClass(!!form.formState.errors.purchasePrice)}
							placeholder='2500000'
							min={0}
							step={1000}
						/>
					</FormField>

					<FormField
						label='Цена продажи'
						required
						error={form.formState.errors.sellingPrice?.message}
					>
						<input
							type='number'
							{...form.register('sellingPrice')}
							className={formInputClass(!!form.formState.errors.sellingPrice)}
							placeholder='2800000'
							min={0}
							step={1000}
						/>
					</FormField>
				</div>

				<FormField
					label='Клиент'
					error={form.formState.errors.clientId?.message}
				>
					<Controller
						name='clientId'
						control={form.control}
						render={({ field }) => (
							<Select
								options={clientOptions}
								value={field.value}
								onChange={field.onChange}
								isError={!!form.formState.errors.clientId?.message}
								placeholder='Выберите клиента...'
								isClearable
								isSearchable
								isMobile={isMobile}
							/>
						)}
					/>
				</FormField>

				<FormField
					label='Комментарий'
					error={form.formState.errors.comments?.message}
				>
					<textarea
						{...form.register('comments')}
						rows={3}
						className={cn(
							formInputClass(!!form.formState.errors.comments),
							'resize-none',
						)}
						placeholder='Дополнительная информация'
					/>
				</FormField>

				<FormField
					label='Заметки'
					hint='Каждая строка — отдельная заметка'
					error={form.formState.errors.notes?.message}
				>
					<textarea
						{...form.register('notes')}
						rows={4}
						className={cn(
							formInputClass(!!form.formState.errors.notes),
							'resize-none font-mono',
						)}
						placeholder='Заметка 1&#10;Заметка 2'
					/>
				</FormField>

				<div className='flex items-center justify-end gap-2 pt-4 border-t border-edge'>
					<Button
						className='text-sm'
						type='button'
						variant='outline'
						onClick={onClose}
						disabled={isSubmitting}
					>
						Отмена
					</Button>
					<Button
						className='text-sm text-wash'
						type='submit'
						disabled={isSubmitting}
					>
						{isSubmitting
							? 'Сохранение...'
							: isEdit
								? 'Сохранить изменения'
								: 'Создать машину'}
					</Button>
				</div>
			</form>
		</Modal>
	)
}
