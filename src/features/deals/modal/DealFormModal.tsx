import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useRef } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import toast from 'react-hot-toast'

import { useCars } from '@/entities/car/hooks'
import { useClients } from '@/entities/client/hooks'
import { calculateTermInMonths, DEAL_STATUS_OPTIONS } from '@/entities/deal'
import { useCreateDeal, useUpdateDeal } from '@/entities/deal/hooks'
import { calculateEndDate } from '@/entities/deal/lib/calculateEndDate'
import { calculateMonthlyPayment } from '@/entities/deal/lib/calculateMonthlyPayment'
import { dealFormSchema, type DealFormValues } from '@/entities/deal/schemas'
import { useInvestors } from '@/entities/investor/hooks'
import { getApiErrorMessage } from '@/shared/api/api-error'
import { cn, formatInputDate, formInputClass } from '@/shared/utils'

import { Button, FormField, Modal } from '@/components/ui'

import type { DealDetails } from '@/entities/deal/types'

interface DealFormModalProps {
	isOpen: boolean
	onClose: () => void
	deal?: DealDetails | null
}

export const DealFormModal = ({
	isOpen,
	onClose,
	deal,
}: DealFormModalProps) => {
	const isEdit = !!deal
	const title = isEdit ? 'Редактировать сделку' : 'Новая сделка'

	const createMutation = useCreateDeal()
	const updateMutation = useUpdateDeal()

	const { data: clientsData } = useClients({ limit: 1000 })
	const clients = clientsData?.data ?? []

	const { data: investorsData } = useInvestors({ limit: 1000 })
	const investors = investorsData?.data ?? []

	const { data: carsData } = useCars({ limit: 1000 })
	const cars = carsData?.data ?? []

	const form = useForm<DealFormValues>({
		resolver: zodResolver(dealFormSchema),
		defaultValues: {
			contractNumber: '',
			startDate: '',
			endDate: '',
			term: '',
			firstPayment: '',
			monthlyPayment: '',
			finalCarPrice: '',
			clientTotalAmount: '',
			investorTotalAmount: '',
			status: 'DRAFT',
			clientId: '',
			investorId: '',
			carId: '',
			contractScanId: '',
			investorContractScanId: '',
			comments: '',
			notes: '',
		},
	})

	const isUpdatingEndDate = useRef(false)
	const isUpdatingTerm = useRef(false)

	const startDate = useWatch({ control: form.control, name: 'startDate' })
	const endDate = useWatch({ control: form.control, name: 'endDate' })
	const firstPayment = useWatch({ control: form.control, name: 'firstPayment' })
	const finalCarPrice = useWatch({
		control: form.control,
		name: 'finalCarPrice',
	})
	const clientTotalAmount = useWatch({
		control: form.control,
		name: 'clientTotalAmount',
	})
	const term = useWatch({ control: form.control, name: 'term' })

	useEffect(() => {
		if (isUpdatingEndDate.current) {
			isUpdatingEndDate.current = false
			return
		}

		if (startDate && endDate) {
			const calculatedTerm = calculateTermInMonths(startDate, endDate)
			if (calculatedTerm > 0 && String(calculatedTerm) !== term) {
				isUpdatingTerm.current = true
				form.setValue('term', String(calculatedTerm), { shouldValidate: true })
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [startDate, endDate])

	useEffect(() => {
		if (isUpdatingTerm.current) {
			isUpdatingTerm.current = false
			return
		}

		if (startDate && term) {
			const t = parseInt(term, 10)
			if (t > 0) {
				const calculatedEndDate = calculateEndDate(startDate, t)

				if (calculatedEndDate !== endDate) {
					isUpdatingEndDate.current = true
					form.setValue('endDate', calculatedEndDate, { shouldValidate: true })
				}
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [startDate, term])

	useEffect(() => {
		const fcp = parseFloat(finalCarPrice || '0')
		const fp = parseFloat(firstPayment || '0')

		if (!isNaN(fcp) && !isNaN(fp)) {
			const remaining = Math.max(0, fcp - fp)
			const remainingStr = String(remaining)

			if (form.getValues('clientTotalAmount') !== remainingStr) {
				form.setValue('clientTotalAmount', remainingStr, {
					shouldValidate: true,
				})
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [finalCarPrice, firstPayment])

	useEffect(() => {
		const cp = parseFloat(clientTotalAmount || '0')
		const fp = parseFloat(firstPayment || '0')
		const t = parseInt(term || '0', 10)

		if (!isNaN(cp) && !isNaN(fp) && !isNaN(t) && t > 0) {
			const monthly = calculateMonthlyPayment(cp, fp, t)
			const monthlyStr = monthly > 0 ? String(monthly) : '0'

			if (form.getValues('monthlyPayment') !== monthlyStr) {
				form.setValue('monthlyPayment', monthlyStr, { shouldValidate: true })
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [clientTotalAmount, firstPayment, term])

	useEffect(() => {
		if (!isOpen) return

		if (deal) {
			form.reset({
				contractNumber: deal.contractNumber,
				startDate: formatInputDate(deal.startDate),
				endDate: formatInputDate(deal.endDate),
				term: String(deal.term),
				firstPayment: String(deal.firstPayment),
				monthlyPayment: String(deal.monthlyPayment),
				finalCarPrice: String(deal.finalCarPrice),
				clientTotalAmount: String(deal.clientTotalAmount),
				investorTotalAmount: String(deal.investorTotalAmount),
				status: deal.status || 'DRAFT',
				clientId: deal.client.id,
				investorId: deal.investor.id,
				carId: deal.car.id,
				contractScanId: deal.contractScanId || '',
				investorContractScanId: deal.investorContractScanId || '',
				comments: deal.comments || '',
				notes: (deal.notes || []).join('\n'),
			})
		} else {
			form.reset({
				contractNumber: '',
				startDate: '',
				endDate: '',
				term: '',
				firstPayment: '',
				monthlyPayment: '',
				finalCarPrice: '',
				clientTotalAmount: '',
				investorTotalAmount: '',
				status: 'DRAFT',
				clientId: '',
				investorId: '',
				carId: '',
				contractScanId: '',
				investorContractScanId: '',
				comments: '',
				notes: '',
			})
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isOpen, deal])

	const isSubmitting = createMutation.isPending || updateMutation.isPending

	const onSubmit = async (values: DealFormValues) => {
		const promise =
			isEdit && deal
				? updateMutation.mutateAsync({ id: deal.id, values })
				: createMutation.mutateAsync(values)

		toast.promise(
			promise,
			{
				loading: 'Сохранение...',
				success: isEdit ? 'Сделка обновлена' : 'Сделка создана',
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
				className='space-y-6'
			>
				<div>
					<h3 className='text-sm font-semibold mb-3'>Основная информация</h3>
					<div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
						<FormField
							label='Номер договора'
							required
							error={form.formState.errors.contractNumber?.message}
						>
							<input
								type='text'
								{...form.register('contractNumber')}
								className={formInputClass(
									!!form.formState.errors.contractNumber,
								)}
								placeholder='Д-2026-001'
							/>
						</FormField>

						<FormField
							label='Дата начала'
							required
							error={form.formState.errors.startDate?.message}
						>
							<input
								type='date'
								{...form.register('startDate')}
								className={cn(
									formInputClass(!!form.formState.errors.startDate),
									'cursor-pointer',
								)}
							/>
						</FormField>

						<FormField
							label='Дата окончания'
							required
							error={form.formState.errors.endDate?.message}
						>
							<input
								type='date'
								{...form.register('endDate')}
								className={cn(formInputClass(!!form.formState.errors.endDate))}
							/>
						</FormField>
					</div>

					<div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4'>
						<FormField
							label='Срок (месяцев)'
							required
							error={form.formState.errors.term?.message}
						>
							<input
								type='number'
								{...form.register('term')}
								className={cn(formInputClass(!!form.formState.errors.term))}
								placeholder='Кол-во месяцев'
							/>
						</FormField>

						<FormField
							label='Статус'
							error={form.formState.errors.status?.message}
						>
							<select
								{...form.register('status')}
								className={cn(
									formInputClass(!!form.formState.errors.status),
									'cursor-pointer',
								)}
							>
								{DEAL_STATUS_OPTIONS.map(({ label, value }) => (
									<option key={value} value={value}>
										{label}
									</option>
								))}
							</select>
						</FormField>
					</div>
				</div>

				<div className='pt-4 border-t border-edge'>
					<h3 className='font-semibold mb-3'>Связи</h3>
					<div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
						<FormField
							label='Клиент'
							required={!isEdit}
							error={form.formState.errors.clientId?.message}
						>
							<select
								{...form.register('clientId')}
								className={formInputClass(!!form.formState.errors.clientId)}
								disabled={isEdit}
							>
								<option value=''>Выберите клиента</option>
								{clients.map((client) => (
									<option key={client.id} value={client.id}>
										{client.lastName} {client.firstName}{' '}
										{client.middleName || ''}
									</option>
								))}
							</select>
						</FormField>

						<FormField
							label='Инвестор'
							required={!isEdit}
							error={form.formState.errors.investorId?.message}
						>
							<select
								{...form.register('investorId')}
								className={formInputClass(!!form.formState.errors.investorId)}
								disabled={isEdit}
							>
								<option value=''>Выберите инвестора</option>
								{investors.map((investor) => (
									<option key={investor.id} value={investor.id}>
										{investor.name}
									</option>
								))}
							</select>
						</FormField>

						<FormField
							label='Машина'
							required={!isEdit}
							error={form.formState.errors.carId?.message}
						>
							<select
								{...form.register('carId')}
								className={formInputClass(!!form.formState.errors.carId)}
								disabled={isEdit}
							>
								<option value=''>Выберите машину</option>
								{cars.map((car) => (
									<option key={car.id} value={car.id}>
										{car.make} {car.model} {car.licensePlate || ''}
									</option>
								))}
							</select>
						</FormField>
					</div>
				</div>

				<div className='pt-4 border-t border-edge'>
					<h3 className='text-sm font-semibold mb-3'>Финансы</h3>
					<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
						<FormField
							label='Первый взнос'
							required
							error={form.formState.errors.firstPayment?.message}
						>
							<input
								type='number'
								{...form.register('firstPayment')}
								className={formInputClass(!!form.formState.errors.firstPayment)}
								placeholder='500000'
								min={0}
								step={1000}
							/>
						</FormField>

						<FormField
							label='Ежемесячный платеж'
							required
							error={form.formState.errors.monthlyPayment?.message}
						>
							<input
								type='number'
								{...form.register('monthlyPayment')}
								readOnly
								tabIndex={-1}
								className={cn(
									formInputClass(!!form.formState.errors.monthlyPayment),
									'bg-wash/60 text-muted cursor-not-allowed',
								)}
								placeholder='Рассчитывается автоматически'
							/>
						</FormField>

						<FormField
							label='Итоговая цена машины'
							required
							error={form.formState.errors.finalCarPrice?.message}
						>
							<input
								type='number'
								{...form.register('finalCarPrice')}
								className={formInputClass(
									!!form.formState.errors.finalCarPrice,
								)}
								placeholder='2800000'
								min={0}
								step={1000}
							/>
						</FormField>

						<FormField
							label='Итоговая сумма клиента (остаток)'
							required
							error={form.formState.errors.clientTotalAmount?.message}
						>
							<input
								type='number'
								{...form.register('clientTotalAmount')}
								readOnly
								tabIndex={-1}
								className={cn(
									formInputClass(!!form.formState.errors.clientTotalAmount),
									'bg-wash/60 text-muted cursor-not-allowed font-semibold',
								)}
								placeholder='Рассчитывается автоматически'
							/>
						</FormField>

						<FormField
							label='Итоговая сумма инвестора'
							required
							error={form.formState.errors.investorTotalAmount?.message}
						>
							<input
								type='number'
								{...form.register('investorTotalAmount')}
								className={formInputClass(
									!!form.formState.errors.investorTotalAmount,
								)}
								placeholder='2900000'
								min={0}
								step={1000}
							/>
						</FormField>
					</div>
				</div>

				<div className='pt-4 border-t border-edge'>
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
				</div>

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
								: 'Создать сделку'}
					</Button>
				</div>
			</form>
		</Modal>
	)
}
