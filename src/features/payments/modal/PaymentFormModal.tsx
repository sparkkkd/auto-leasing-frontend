import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useMemo } from 'react'
import { Controller, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { useDeals } from '@/entities/deal/hooks'
import { useCreatePayment, useUpdatePayment } from '@/entities/payment/hooks'
import {
	paymentFormSchema,
	type PaymentFormValues,
} from '@/entities/payment/schemas'
import { getApiErrorMessage } from '@/shared/api/api-error'
import { cn, formatInputDate, formInputClass } from '@/shared/utils'

import { Button, DateInput, FormField, Modal } from '@/components/ui'
import { PAYMENT_DIRECTION_OPTIONS } from '@/entities/payment'

import { Select } from '@/components/ui/Select'
import type { PaymentDetails, PaymentDirection } from '@/entities/payment/types'
import { useMediaQuery } from '@/shared/hooks'

interface PaymentFormModalProps {
	isOpen: boolean
	onClose: () => void
	payment?: PaymentDetails | null
	dealId?: string | null
	dealContractNumber?: string | null
	initialValues?: {
		paymentDate: string
		amount: string
		direction?: PaymentDirection
	} | null
	onSuccess?: () => void
}

export const PaymentFormModal = ({
	isOpen,
	onClose,
	payment,
	dealId,
	initialValues,
	onSuccess,
}: PaymentFormModalProps) => {
	const isEdit = !!payment
	const title = isEdit ? 'Редактировать платеж' : 'Новый платеж'

	const isMobile = useMediaQuery('(max-width: 768px)')

	const createMutation = useCreatePayment()
	const updateMutation = useUpdatePayment()

	const { data: dealsData } = useDeals({ limit: 1000 })

	const dealsOptions = useMemo(
		() =>
			(dealsData?.data ?? []).map((d) => ({
				value: d.id,
				label: d.contractNumber,
			})),
		[dealsData],
	)

	const isDirectionLocked = !!initialValues?.direction

	const form = useForm<PaymentFormValues>({
		resolver: zodResolver(paymentFormSchema),
		defaultValues: {
			direction: 'CLIENT_TO_COMPANY',
			amount: '',
			paymentDate: '',
			dealId: '',
			comments: '',
			notes: '',
		},
	})

	useEffect(() => {
		if (!isOpen) return

		if (payment) {
			form.reset({
				direction: payment.direction,
				amount: String(payment.amount),
				paymentDate: formatInputDate(payment.paymentDate),
				dealId: payment.deal.id,
				comments: payment.comments || '',
				notes: (payment.notes || []).join('\n'),
			})
		} else if (dealId && initialValues) {
			form.reset({
				direction: initialValues.direction || 'CLIENT_TO_COMPANY',
				amount: initialValues.amount,
				paymentDate: formatInputDate(initialValues.paymentDate),
				dealId: dealId,
				comments: '',
				notes: '',
			})
		} else {
			form.reset({
				direction: 'CLIENT_TO_COMPANY',
				amount: '',
				paymentDate: '',
				dealId: '',
				comments: '',
				notes: '',
			})
		}
	}, [isOpen, payment, dealId, initialValues, form])

	const isSubmitting = createMutation.isPending || updateMutation.isPending

	const onSubmit = async (values: PaymentFormValues) => {
		const promise =
			isEdit && payment
				? updateMutation.mutateAsync({ id: payment.id, values })
				: createMutation.mutateAsync(values)

		toast.promise(
			promise,
			{
				loading: 'Сохранение...',
				success: isEdit ? 'Платеж обновлён' : 'Платеж создан',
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
						label='Направление'
						required
						error={form.formState.errors.direction?.message}
					>
						<Controller
							name='direction'
							control={form.control}
							render={({ field }) => (
								<Select
									options={PAYMENT_DIRECTION_OPTIONS}
									value={field.value}
									onChange={field.onChange}
									isError={!!form.formState.errors.direction?.message}
									placeholder='Направление'
									isClearable={false}
									isSearchable={false}
									useNative={isMobile}
									isDisabled={isDirectionLocked || !!dealId}
									className='py-1.5 md:py-0'
								/>
							)}
						/>
					</FormField>

					<FormField
						label='Сумма'
						required
						error={form.formState.errors.amount?.message}
					>
						<input
							type='number'
							{...form.register('amount')}
							className={cn(
								formInputClass(!!form.formState.errors.amount),
								'py-1.5 md:py-2 ',
							)}
							placeholder='100000'
							min={0.01}
							step={0.01}
						/>
					</FormField>
				</div>

				<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
					<FormField
						label='Дата платежа'
						required
						error={form.formState.errors.paymentDate?.message}
					>
						<Controller
							control={form.control}
							name='paymentDate'
							render={({ field }) => (
								<DateInput
									className='w-full'
									inputClassName={cn(
										formInputClass(!!form.formState.errors.paymentDate),
										'py-1.5 md:py-2 ',
									)}
									value={field.value}
									onChange={field.onChange}
									onBlur={field.onBlur}
									name={field.name}
								/>
							)}
						/>
					</FormField>

					<FormField
						label='Сделка'
						required
						error={form.formState.errors.dealId?.message}
					>
						<Controller
							name='dealId'
							control={form.control}
							render={({ field }) => (
								<Select
									options={dealsOptions}
									value={field.value}
									onChange={field.onChange}
									isError={!!form.formState.errors.dealId?.message}
									placeholder='Сделка...'
									isClearable
									isSearchable
									isMobile={isMobile}
									isDisabled={isDirectionLocked || !!dealId}
								/>
							)}
						/>

						{/* <select
							{...form.register('dealId')}
							className={formInputClass(!!form.formState.errors.dealId)}
							disabled={!!dealId}
						>
							<option value=''>
								{dealContractNumber ? dealContractNumber : 'Выберите сделку'}
							</option>
							{deals.map((deal) => (
								<option key={deal.id} value={deal.id}>
									{deal.contractNumber}
								</option>
							))}
						</select> */}
					</FormField>
				</div>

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
								: 'Создать платеж'}
					</Button>
				</div>
			</form>
		</Modal>
	)
}
