import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useMemo } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import toast from 'react-hot-toast'

import { useCars } from '@/entities/car/hooks'
import { EXPENSE_TYPE_OPTIONS } from '@/entities/expense'
import { useCreateExpense, useUpdateExpense } from '@/entities/expense/hooks'
import {
	expenseFormSchema,
	type ExpenseFormValues,
} from '@/entities/expense/schemas'
import { getApiErrorMessage } from '@/shared/api/api-error'
import { cn, formInputClass } from '@/shared/utils'

import { Button, FormField, Modal } from '@/components/ui'

import { Select } from '@/components/ui/Select'
import type { ExpenseDetails } from '@/entities/expense/types'
import { useMediaQuery } from '@/shared/hooks'

interface ExpenseFormModalProps {
	isOpen: boolean
	onClose: () => void
	expense?: ExpenseDetails | null
	preselectedCarValues?: { id: string; carName: string }
	onSuccess?: () => void
}

export const ExpenseFormModal = ({
	isOpen,
	onClose,
	expense,
	onSuccess,
	preselectedCarValues,
}: ExpenseFormModalProps) => {
	const isEdit = !!expense
	const title = isEdit ? 'Редактировать расход' : 'Новый расход'

	const isMobile = useMediaQuery('(max-width: 768px)')

	const createMutation = useCreateExpense()
	const updateMutation = useUpdateExpense()

	const { data: carsData } = useCars({ limit: 1000 })

	const carsOptions = useMemo(
		() =>
			(carsData?.data ?? []).map((c) => ({
				value: c.id,
				label: `${c.make} ${c.model} ${c.licensePlate || ''}`.trim(),
			})),
		[carsData],
	)

	const form = useForm<ExpenseFormValues>({
		resolver: zodResolver(expenseFormSchema),
		defaultValues: {
			type: 'OTHER',
			amount: '',
			carId: '',
			comments: '',
			notes: '',
		},
	})

	const typeValue = useWatch({
		control: form.control,
		name: 'type',
	})

	useEffect(() => {
		if (!isOpen) return

		if (expense) {
			form.reset({
				type: expense.type,
				amount: String(expense.amount),
				carId: expense.car?.id || '',
				comments: expense.comments || '',
				notes: (expense.notes || []).join('\n'),
			})
		} else {
			form.reset({
				type: preselectedCarValues ? 'CAR' : 'OTHER',
				amount: '',
				carId: preselectedCarValues?.id || '',
				comments: '',
				notes: '',
			})
		}
	}, [isOpen, expense, preselectedCarValues, form])

	const isSubmitting = createMutation.isPending || updateMutation.isPending

	const onSubmit = async (values: ExpenseFormValues) => {
		const promise =
			isEdit && expense
				? updateMutation.mutateAsync({ id: expense.id, values })
				: createMutation.mutateAsync(values)

		toast.promise(
			promise,
			{
				loading: 'Сохранение...',
				success: isEdit ? 'Расход обновлён' : 'Расход создан',
				error: (err) => getApiErrorMessage(err) || 'Ошибка сохранения',
			},
			{ position: 'top-center' },
		)

		promise
			.then(() => {
				onSuccess?.()
				onClose()
			})
			.catch(() => {})
	}

	return (
		<Modal isOpen={isOpen} onClose={onClose} title={title} size='2xl'>
			<form
				onSubmit={form.handleSubmit(onSubmit)}
				noValidate
				className='space-y-4'
			>
				<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
					<FormField
						label='Тип расхода'
						required
						error={form.formState.errors.type?.message}
					>
						{!isMobile ? (
							<Controller
								name='type'
								control={form.control}
								render={({ field }) => (
									<Select
										options={EXPENSE_TYPE_OPTIONS}
										value={field.value}
										onChange={field.onChange}
										isError={!!form.formState.errors.type?.message}
										placeholder='Выберите тип расхода...'
										isClearable
										isSearchable={false}
										isDisabled={!!preselectedCarValues}
									/>
								)}
							/>
						) : (
							<select
								{...form.register('type')}
								className={formInputClass(!!form.formState.errors.type)}
								disabled={!!preselectedCarValues}
							>
								{EXPENSE_TYPE_OPTIONS.map(({ label, value }) => (
									<option key={value} value={value}>
										{label}
									</option>
								))}
							</select>
						)}
					</FormField>

					<FormField
						label='Сумма'
						required
						error={form.formState.errors.amount?.message}
					>
						<input
							type='number'
							{...form.register('amount')}
							className={formInputClass(!!form.formState.errors.amount)}
							placeholder='50000'
							min={0.01}
							step={0.01}
						/>
					</FormField>
				</div>

				{typeValue === 'CAR' && (
					<FormField
						label='Машина'
						required
						error={form.formState.errors.carId?.message}
					>
						<Controller
							name='carId'
							control={form.control}
							render={({ field }) => (
								<Select
									options={carsOptions}
									value={field.value}
									onChange={field.onChange}
									isError={!!form.formState.errors.carId?.message}
									placeholder='Выберите машину...'
									isClearable
									isSearchable
									isMobile={isMobile}
									isDisabled={!!preselectedCarValues}
								/>
							)}
						/>
						{/* <select
							{...form.register('carId')}
							className={formInputClass(!!form.formState.errors.carId)}
							disabled={!!preselectedCarValues}
						>
							<option value=''>
								{preselectedCarValues
									? preselectedCarValues.carName
									: 'Выберите машину'}
							</option>
							{cars.map((car) => (
								<option key={car.id} value={car.id}>
									{car.make} {car.model} {car.year} {car.licensePlate || ''}
								</option>
							))}
						</select> */}
					</FormField>
				)}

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
							'resize-none font-mono text-sm',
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
								: 'Создать расход'}
					</Button>
				</div>
			</form>
		</Modal>
	)
}
