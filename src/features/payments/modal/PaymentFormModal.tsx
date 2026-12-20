import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useMemo } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import toast from 'react-hot-toast'

import { useDeals } from '@/entities/deal/hooks'
import { useCreatePayment, useUpdatePayment } from '@/entities/payment/hooks'
import {
	paymentFormSchema,
	type PaymentFormValues,
} from '@/entities/payment/schemas'
import { getApiErrorMessage } from '@/shared/api/api-error'
import {
	cn,
	formatFullName,
	formatInputDate,
	formInputClass,
} from '@/shared/utils'

import { Button, DateInput, FormField, Modal } from '@/components/ui'
import { PAYMENT_DIRECTION_OPTIONS } from '@/entities/payment'

import { CurrencyInput } from '@/components/ui/CurrencyInput'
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
		investorId?: string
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
			investorId: '',
			comments: '',
			notes: '',
		},
	})

	const watchedDirection = useWatch({
		control: form.control,
		name: 'direction',
	})
	const watchedDealId = useWatch({ control: form.control, name: 'dealId' })

	const selectedDeal = useMemo(() => {
		return dealsData?.data?.find((d) => d.id === watchedDealId)
	}, [dealsData, watchedDealId])

	const investorOptions = useMemo(() => {
		if (!selectedDeal?.dealInvestors) return []
		return selectedDeal.dealInvestors.map((di) => ({
			value: di.investor.id,
			label: formatFullName(
				di.investor.lastName,
				di.investor.firstName,
				di.investor.middleName,
			),
		}))
	}, [selectedDeal])

	const showInvestorSelect = watchedDirection === 'COMPANY_TO_INVESTOR'

	useEffect(() => {
		if (!isOpen) return

		if (payment) {
			form.reset({
				direction: payment.direction,
				amount: String(payment.amount),
				paymentDate: formatInputDate(payment.paymentDate),
				dealId: payment.deal.id,
				investorId: payment.investorId || '',
				comments: payment.comments || '',
				notes: (payment.notes || []).join('\n'),
			})
		} else if (dealId && initialValues) {
			form.reset({
				direction: initialValues.direction || 'CLIENT_TO_COMPANY',
				amount: initialValues.amount,
				paymentDate: formatInputDate(initialValues.paymentDate),
				dealId: dealId,
				investorId: initialValues.investorId || '',
				comments: '',
				notes: '',
			})
		} else {
			form.reset({
				direction: 'CLIENT_TO_COMPANY',
				amount: '',
				paymentDate: '',
				dealId: '',
				investorId: '',
				comments: '',
				notes: '',
			})
		}
	}, [isOpen, payment, dealId, initialValues, form])

	useEffect(() => {
		if (watchedDirection === 'CLIENT_TO_COMPANY') {
			form.setValue('investorId', '')
		}
	}, [watchedDirection, form])

	const isSubmitting = createMutation.isPending || updateMutation.isPending

	const onSubmit = async (values: PaymentFormValues) => {
		const payload = {
			...values,
			investorId:
				values.direction === 'COMPANY_TO_INVESTOR'
					? values.investorId
					: undefined,
		}

		const promise =
			isEdit && payment
				? updateMutation.mutateAsync({ id: payment.id, values: payload })
				: createMutation.mutateAsync(payload)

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
						<Controller
							name='amount'
							control={form.control}
							render={({ field }) => (
								<CurrencyInput
									{...field}
									className={cn(
										formInputClass(!!form.formState.errors.amount),
										'py-1.5 md:py-2 ',
									)}
									placeholder='100 000'
								/>
							)}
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
					</FormField>
				</div>

				{showInvestorSelect && (
					<FormField
						label='Инвестор'
						required
						error={form.formState.errors.investorId?.message}
					>
						<Controller
							name='investorId'
							control={form.control}
							render={({ field }) => (
								<Select
									options={investorOptions}
									value={field.value}
									onChange={field.onChange}
									isError={!!form.formState.errors.investorId?.message}
									placeholder='Выберите инвестора...'
									isClearable={false}
									isSearchable
									isMobile={isMobile}
									isDisabled={!watchedDealId || !!initialValues?.investorId}
								/>
							)}
						/>
						{!watchedDealId && (
							<p className='text-xs text-muted mt-1'>Сначала выберите сделку</p>
						)}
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
