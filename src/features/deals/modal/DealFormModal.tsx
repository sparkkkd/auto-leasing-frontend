import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useMemo, useRef } from 'react'
import { Controller, useFieldArray, useForm, useWatch } from 'react-hook-form'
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
import { useMediaQuery } from '@/shared/hooks'
import {
	cn,
	formatCurrency,
	formatFullName,
	formatInputDate,
	formInputClass,
} from '@/shared/utils'

import { Button, DateInput, FormField, Modal } from '@/components/ui'
import { Select } from '@/components/ui/Select'

import { CurrencyInput } from '@/components/ui/CurrencyInput'
import type { DealDetails } from '@/entities/deal/types'
import { DeleteIcon, PlusIcon } from '@/shared/icons'
import { getDefaultMarkupPercent } from '@/shared/utils/getDefaultMarkupPercent'

interface DealFormModalProps {
	isOpen: boolean
	onClose: () => void
	deal?: DealDetails | null
	onSuccess?: () => void
}

export const DealFormModal = ({
	isOpen,
	onClose,
	deal,
	onSuccess,
}: DealFormModalProps) => {
	const isEdit = !!deal
	const title = isEdit ? 'Редактировать сделку' : 'Новая сделка'

	const isMobile = useMediaQuery('(max-width: 768px)')

	const createMutation = useCreateDeal()
	const updateMutation = useUpdateDeal()

	const { data: clientsData } = useClients({ limit: 1000 })
	const { data: investorsData } = useInvestors({ limit: 1000 })
	const { data: carsData } = useCars({ limit: 1000 })

	const clientOptions = useMemo(
		() =>
			(clientsData?.data ?? []).map((c) => ({
				value: c.id,
				label: `${c.lastName} ${c.firstName} ${c.middleName || ''}`.trim(),
			})),
		[clientsData],
	)

	const investorsOptions = useMemo(
		() =>
			(investorsData?.data ?? []).map((i) => ({
				value: i.id,
				label: formatFullName(i.lastName, i.firstName, i.middleName),
			})),
		[investorsData],
	)

	const carsOptions = useMemo(
		() =>
			(carsData?.data ?? []).map((c) => ({
				value: c.id,
				label: `${c.make} ${c.model} ${c.year} ${c.licensePlate || ''}`.trim(),
			})),
		[carsData],
	)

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
			status: 'DRAFT',
			clientId: '',
			carId: '',
			contractScanId: '',
			investorContractScanId: '',
			comments: '',
			notes: '',
			investors: [],
		},
	})

	const { fields, append, remove } = useFieldArray({
		control: form.control,
		name: 'investors',
	})

	const isUpdatingEndDate = useRef(false)
	const isUpdatingTerm = useRef(false)

	const startDate = useWatch({ control: form.control, name: 'startDate' })
	const endDate = useWatch({ control: form.control, name: 'endDate' })
	const firstPayment = useWatch({ control: form.control, name: 'firstPayment' })
	const carId = useWatch({ control: form.control, name: 'carId' })

	const finalCarPrice = useWatch({
		control: form.control,
		name: 'finalCarPrice',
	})
	const clientTotalAmount = useWatch({
		control: form.control,
		name: 'clientTotalAmount',
	})
	const term = useWatch({ control: form.control, name: 'term' })
	const investors = useWatch({ control: form.control, name: 'investors' })

	const carSellingPriceHint = useMemo(() => {
		if (!carId || !carsData?.data) return undefined

		const selectedCar = carsData.data.find((c) => c.id === carId)
		if (selectedCar?.sellingPrice) {
			return `Цена машины в базе: ${formatCurrency(selectedCar.sellingPrice)}`
		}

		return undefined
	}, [carId, carsData])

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
		const cp = parseFloat(finalCarPrice || '0')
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

	const prevEditableValues = useRef<
		Map<string, { totalAmount: string; percent: string; term: number }>
	>(new Map())

	useEffect(() => {
		const currentTerm = parseInt(term || '0', 10)
		if (!currentTerm || currentTerm <= 0) return
		if (!investors || investors.length === 0) return

		fields.forEach((_, index) => {
			const inv = investors[index]
			if (!inv) return

			const totalAmount = inv.investorTotalAmount || '0'
			const currentPercent = inv.investorMarkupPercent ?? ''
			const prev = prevEditableValues.current.get(String(index))

			const isTermChanged = !prev || prev.term !== currentTerm
			const isAmountChanged = !prev || prev.totalAmount !== totalAmount
			const isPercentChanged = !prev || prev.percent !== currentPercent

			if (!isTermChanged && !isAmountChanged && !isPercentChanged) return

			const defaultPercent = getDefaultMarkupPercent(currentTerm)

			let percentToUse: number

			if (isTermChanged) {
				percentToUse = defaultPercent
				form.setValue(
					`investors.${index}.investorMarkupPercent`,
					String(defaultPercent),
					{ shouldValidate: true },
				)
			} else if (currentPercent === '' || currentPercent === '0') {
				percentToUse = defaultPercent
			} else {
				percentToUse = parseFloat(currentPercent)
			}

			const totalAmountNum = parseFloat(totalAmount)
			const markup = totalAmountNum * (percentToUse / 100)
			const totalReturn = totalAmountNum + markup
			const monthlyPayment = totalReturn / currentTerm

			const currentMarkup = form.getValues(`investors.${index}.investorMarkup`)
			const currentTotalReturn = form.getValues(
				`investors.${index}.investorTotalReturn`,
			)
			const currentMonthlyPayment = form.getValues(
				`investors.${index}.investorMonthlyPayment`,
			)

			if (String(markup) !== currentMarkup) {
				form.setValue(`investors.${index}.investorMarkup`, String(markup), {
					shouldValidate: true,
				})
			}
			if (String(totalReturn) !== currentTotalReturn) {
				form.setValue(
					`investors.${index}.investorTotalReturn`,
					String(totalReturn),
					{ shouldValidate: true },
				)
			}
			if (String(monthlyPayment) !== currentMonthlyPayment) {
				form.setValue(
					`investors.${index}.investorMonthlyPayment`,
					String(monthlyPayment),
					{ shouldValidate: true },
				)
			}

			prevEditableValues.current.set(String(index), {
				totalAmount,
				percent: currentPercent,
				term: currentTerm,
			})
		})

		if (fields.length < prevEditableValues.current.size) {
			const newMap = new Map<
				string,
				{ totalAmount: string; percent: string; term: number }
			>()
			fields.forEach((_, index) => {
				const prev = prevEditableValues.current.get(String(index))
				if (prev) newMap.set(String(index), prev)
			})
			prevEditableValues.current = newMap
		}
	}, [term, investors, fields, form])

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
				status: deal.status || 'DRAFT',
				clientId: deal.client.id,
				carId: deal.car.id,
				contractScanId: deal.contractScanId || '',
				investorContractScanId: deal.investorContractScanId || '',
				comments: deal.comments || '',
				notes: (deal.notes || []).join('\n'),
				investors: deal.dealInvestors.map((di) => ({
					investorId: di.investor.id,
					investorTotalAmount: String(di.investorTotalAmount),
					investorFirstPaymentDate: di.investorFirstPaymentDate
						? formatInputDate(di.investorFirstPaymentDate)
						: '',
					investorMarkupPercent: String(di.investorMarkupPercent),
					investorMarkup: String(di.investorMarkup),
					investorTotalReturn: String(di.investorTotalReturn),
					investorMonthlyPayment: String(di.investorMonthlyPayment),
				})),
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
				status: 'DRAFT',
				clientId: '',
				carId: '',
				contractScanId: '',
				investorContractScanId: '',
				comments: '',
				notes: '',
				investors: [],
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

		promise
			.then(() => {
				onSuccess?.()
				onClose()
			})
			.catch(() => {})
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
							<Controller
								control={form.control}
								name='startDate'
								render={({ field }) => (
									<DateInput
										className='w-full'
										inputClassName={cn(
											formInputClass(
												!!form.formState.errors.startDate?.message,
											),
											'py-2',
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
							className='min-w-0'
							label='Дата окончания'
							required
							error={form.formState.errors.endDate?.message}
						>
							<Controller
								control={form.control}
								name='endDate'
								render={({ field }) => (
									<DateInput
										className='w-full'
										inputClassName={cn(
											formInputClass(!!form.formState.errors.endDate?.message),
											'py-2',
										)}
										value={field.value}
										onChange={field.onChange}
										onBlur={field.onBlur}
										name={field.name}
									/>
								)}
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
							<Controller
								name='status'
								control={form.control}
								render={({ field }) => (
									<Select
										options={DEAL_STATUS_OPTIONS}
										value={field.value}
										onChange={field.onChange}
										isError={!!form.formState.errors.status?.message}
										placeholder='Статус сделки'
										isClearable
										isSearchable={false}
										className='py-2 md:py-0'
										useNative={isMobile}
									/>
								)}
							/>
						</FormField>
					</div>
				</div>

				<div className='pt-4 border-t border-edge'>
					<h3 className='font-semibold mb-3'>Связи</h3>
					<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
						<FormField
							label='Клиент'
							required
							error={form.formState.errors.clientId?.message}
							hint={
								isEdit
									? 'Менять клиента после создания сделки нельзя'
									: undefined
							}
							hintClassName='text-red'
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
										isDisabled={isEdit}
										isMobile={isMobile}
									/>
								)}
							/>
						</FormField>

						<FormField
							label='Машина'
							required
							error={form.formState.errors.carId?.message}
							hint={
								isEdit
									? 'Менять машину после создания сделки нельзя'
									: undefined
							}
							hintClassName='text-red'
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
										isDisabled={isEdit}
									/>
								)}
							/>
						</FormField>
					</div>
				</div>

				<div className='pt-4 border-t border-edge'>
					<div className='flex items-center justify-between mb-3'>
						<h3 className='text-sm font-semibold'>Инвесторы в сделке</h3>
						<Button
							type='button'
							variant='outline'
							size='sm'
							onClick={() =>
								append({
									investorId: '',
									investorTotalAmount: '',
									investorFirstPaymentDate: '',
									investorMarkup: '',
									investorMarkupPercent: '',
									investorMonthlyPayment: '',
									investorTotalReturn: '',
								})
							}
							className='flex items-center gap-1'
						>
							<PlusIcon className='w-4 h-4' />
						</Button>
					</div>

					{form.formState.errors.investors?.message && (
						<p className='text-sm text-red-500 mb-2'>
							{form.formState.errors.investors.message}
						</p>
					)}

					<div className='space-y-3 relative'>
						{fields.map((field, index) => (
							<div
								key={field.id}
								className='grid grid-cols-3 md:grid-cols-3 gap-4 items-start p-4 border border-edge rounded-lg bg-wash/30 relative group'
							>
								<div className='col-span-3 sm:col-span-2'>
									<FormField
										label='Инвестор'
										required
										error={
											form.formState.errors.investors?.[index]?.investorId
												?.message
										}
									>
										<Controller
											name={`investors.${index}.investorId`}
											control={form.control}
											render={({ field }) => (
												<Select
													options={investorsOptions}
													value={field.value}
													onChange={field.onChange}
													isError={
														!!form.formState.errors.investors?.[index]
															?.investorId?.message
													}
													placeholder='Выберите...'
													isClearable
													isSearchable
													isMobile={isMobile}
												/>
											)}
										/>
									</FormField>
								</div>

								<div className='col-span-3 sm:col-span-1'>
									<FormField
										label='Сумма'
										required
										error={
											form.formState.errors.investors?.[index]
												?.investorTotalAmount?.message
										}
									>
										<Controller
											name={`investors.${index}.investorTotalAmount`}
											control={form.control}
											render={({ field }) => (
												<CurrencyInput
													{...field}
													className={formInputClass(
														!!form.formState.errors.investors?.[index]
															?.investorTotalAmount?.message,
													)}
													placeholder='0'
												/>
											)}
										/>
									</FormField>
								</div>

								<div className='col-span-3 sm:col-span-1'>
									<FormField
										label='% наценки'
										required
										error={
											form.formState.errors.investors?.[index]
												?.investorMarkupPercent?.message
										}
									>
										<Controller
											name={`investors.${index}.investorMarkupPercent`}
											control={form.control}
											render={({ field }) => (
												<input
													type='text'
													inputMode='decimal'
													{...field}
													className={formInputClass(
														!!form.formState.errors.investors?.[index]
															?.investorMarkupPercent?.message,
													)}
													placeholder='30'
													min={0}
													max={100}
													step={0.1}
												/>
											)}
										/>
									</FormField>
								</div>

								<div className='col-span-3 sm:col-span-2'>
									<FormField
										label='Дата первого платежа'
										error={
											form.formState.errors.investors?.[index]
												?.investorFirstPaymentDate?.message
										}
									>
										<Controller
											name={`investors.${index}.investorFirstPaymentDate`}
											control={form.control}
											render={({ field }) => (
												<DateInput
													className='w-full'
													inputClassName={cn(
														formInputClass(
															!!form.formState.errors.investors?.[index]
																?.investorFirstPaymentDate?.message,
														),
														'py-1.5',
													)}
													value={field.value || ''}
													onChange={field.onChange}
													onBlur={field.onBlur}
													name={field.name}
												/>
											)}
										/>
									</FormField>
								</div>

								<div className='col-span-3 sm:col-span-1'>
									<FormField
										label='Наценка'
										required
										error={
											form.formState.errors.investors?.[index]?.investorMarkup
												?.message
										}
									>
										<Controller
											name={`investors.${index}.investorMarkup`}
											control={form.control}
											render={({ field }) => (
												<CurrencyInput
													{...field}
													readOnly
													tabIndex={-1}
													className={cn(
														formInputClass(
															!!form.formState.errors.investors?.[index]
																?.investorMarkup?.message,
														),
														'bg-wash/60 text-muted cursor-not-allowed',
													)}
													placeholder='0'
												/>
											)}
										/>
									</FormField>
								</div>

								<div className='col-span-3 sm:col-span-1'>
									<FormField
										label='Итого к возврату'
										required
										error={
											form.formState.errors.investors?.[index]
												?.investorTotalReturn?.message
										}
									>
										<Controller
											name={`investors.${index}.investorTotalReturn`}
											control={form.control}
											render={({ field }) => (
												<CurrencyInput
													{...field}
													readOnly
													tabIndex={-1}
													className={cn(
														formInputClass(
															!!form.formState.errors.investors?.[index]
																?.investorTotalReturn?.message,
														),
														'bg-wash/60 text-muted cursor-not-allowed font-semibold',
													)}
													placeholder='0'
												/>
											)}
										/>
									</FormField>
								</div>

								<div className='col-span-3 sm:col-span-1'>
									<FormField
										label='Ежемесячный платеж'
										required
										error={
											form.formState.errors.investors?.[index]
												?.investorMonthlyPayment?.message
										}
									>
										<Controller
											name={`investors.${index}.investorMonthlyPayment`}
											control={form.control}
											render={({ field }) => (
												<CurrencyInput
													{...field}
													readOnly
													tabIndex={-1}
													className={cn(
														formInputClass(
															!!form.formState.errors.investors?.[index]
																?.investorMonthlyPayment?.message,
														),
														'bg-wash/60 text-muted cursor-not-allowed',
													)}
													placeholder='0'
												/>
											)}
										/>
									</FormField>
								</div>

								<div className='w-full col-span-3 flex justify-end'>
									<Button
										type='button'
										variant='ghost'
										size='sm'
										className='w-fit text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-300'
										onClick={() => remove(index)}
										disabled={fields.length === 1}
										title='Удалить инвестора'
									>
										<DeleteIcon className='w-4.5 h-4.5' />
									</Button>
								</div>
							</div>
						))}
					</div>
				</div>

				<div className='pt-4 border-t border-edge'>
					<h3 className='text-sm font-semibold mb-3'>
						Финансы (Клиентская часть)
					</h3>
					<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
						<FormField
							label='Первый взнос'
							required
							error={form.formState.errors.firstPayment?.message}
						>
							<Controller
								name='firstPayment'
								control={form.control}
								render={({ field }) => (
									<CurrencyInput
										{...field}
										className={formInputClass(
											!!form.formState.errors.firstPayment,
										)}
										placeholder='500 000'
									/>
								)}
							/>
						</FormField>

						<FormField
							label='Ежемесячный платеж'
							required
							error={form.formState.errors.monthlyPayment?.message}
						>
							<Controller
								name='monthlyPayment'
								control={form.control}
								render={({ field }) => (
									<CurrencyInput
										{...field}
										readOnly
										tabIndex={-1}
										className={cn(
											formInputClass(!!form.formState.errors.monthlyPayment),
											'bg-wash/60 text-muted cursor-not-allowed',
										)}
										placeholder='Рассчитывается автоматически'
									/>
								)}
							/>
						</FormField>

						<FormField
							label='Итоговая цена машины'
							required
							error={form.formState.errors.finalCarPrice?.message}
							hint={carSellingPriceHint}
						>
							<Controller
								name='finalCarPrice'
								control={form.control}
								render={({ field }) => (
									<CurrencyInput
										{...field}
										className={formInputClass(
											!!form.formState.errors.finalCarPrice,
										)}
										placeholder='2 800 000'
									/>
								)}
							/>
						</FormField>

						<FormField
							label='Итоговая сумма клиента (остаток)'
							required
							error={form.formState.errors.clientTotalAmount?.message}
						>
							<Controller
								name='clientTotalAmount'
								control={form.control}
								render={({ field }) => (
									<CurrencyInput
										{...field}
										readOnly
										tabIndex={-1}
										className={cn(
											formInputClass(!!form.formState.errors.clientTotalAmount),
											'bg-wash/60 text-muted cursor-not-allowed font-semibold',
										)}
										placeholder='Рассчитывается автоматически'
									/>
								)}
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
								'resize-none font-mono text-base md:text-sm',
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
