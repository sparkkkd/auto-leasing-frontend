// src/features/investors/modal/InvestorFormModal.tsx
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import toast from 'react-hot-toast'

import { useCreateInvestor, useUpdateInvestor } from '@/entities/investor/hooks'
import {
	investorFormSchema,
	type InvestorFormValues,
} from '@/entities/investor/schemas'
import {
	cn,
	formatDepartmentCodeInput,
	formatInputDate,
	formatPassportInput,
	formatPhoneInput,
	formInputClass,
} from '@/shared/utils'

import { Button, DateInput, FormField, Modal } from '@/components/ui'
import { Select } from '@/components/ui/Select'
import type { InvestorDetails } from '@/entities/investor/types'
import { getApiErrorMessage } from '@/shared/api/api-error'
import { useMediaQuery } from '@/shared/hooks'

interface InvestorFormModalProps {
	isOpen: boolean
	onClose: () => void
	investor?: InvestorDetails | null
}

const INVESTOR_TYPE_OPTIONS = [
	{ value: 'INDIVIDUAL', label: 'Физическое лицо' },
	{ value: 'COMPANY', label: 'Компания' },
	{ value: 'BANK', label: 'Банк' },
]

export const InvestorFormModal = ({
	isOpen,
	onClose,
	investor,
}: InvestorFormModalProps) => {
	const isEdit = !!investor
	const title = isEdit ? 'Редактировать инвестора' : 'Новый инвестор'

	const isMobile = useMediaQuery('(max-width: 768px)')

	const createMutation = useCreateInvestor()
	const updateMutation = useUpdateInvestor()

	const form = useForm<InvestorFormValues>({
		resolver: zodResolver(investorFormSchema),
		defaultValues: {
			lastName: '',
			firstName: '',
			middleName: '',
			type: 'INDIVIDUAL',
			contactPerson: '',
			phone: '',
			email: '',
			birthDate: '',
			address: '',
			passportData: '',
			passportIssuer: '',
			passportIssueDate: '',
			passportCode: '',
			bankDetails: '',
			comments: '',
			notes: '',
		},
	})

	const phoneValue = useWatch({ control: form.control, name: 'phone' })
	const passportCodeValue = useWatch({
		control: form.control,
		name: 'passportCode',
	})
	const passportDataValue = useWatch({
		control: form.control,
		name: 'passportData',
	})

	useEffect(() => {
		if (!isOpen) return

		if (investor) {
			form.reset({
				lastName: investor.lastName || '',
				firstName: investor.firstName || '',
				middleName: investor.middleName || '',
				type: investor.type,
				contactPerson: investor.contactPerson || '',
				phone: investor.phone ? formatPhoneInput(investor.phone) : '',
				email: investor.email || '',
				birthDate: investor.birthDate
					? formatInputDate(investor.birthDate)
					: '',
				address: investor.address || '',
				passportData: formatPassportInput(investor.passportData) || '',
				passportIssuer: investor.passportIssuer || '',
				passportIssueDate: investor.passportIssueDate
					? formatInputDate(investor.passportIssueDate)
					: '',
				passportCode: investor.passportCode || '',
				bankDetails: investor.bankDetails || '',
				comments: investor.comments || '',
				notes: (investor.notes || []).join('\n'),
			})
		} else {
			form.reset({
				lastName: '',
				firstName: '',
				middleName: '',
				type: 'INDIVIDUAL',
				contactPerson: '',
				phone: '',
				email: '',
				birthDate: '',
				address: '',
				passportData: '',
				passportIssuer: '',
				passportIssueDate: '',
				passportCode: '',
				bankDetails: '',
				comments: '',
				notes: '',
			})
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isOpen, investor])

	const isSubmitting = createMutation.isPending || updateMutation.isPending

	const onSubmit = async (values: InvestorFormValues) => {
		const promise =
			isEdit && investor
				? updateMutation.mutateAsync({ id: investor.id, values })
				: createMutation.mutateAsync(values)

		toast.promise(
			promise,
			{
				loading: 'Сохранение...',
				success: isEdit ? 'Инвестор обновлён' : 'Инвестор создан',
				error: (err) => getApiErrorMessage(err) || 'Ошибка сохранения',
			},
			{ position: 'top-center' },
		)

		promise.then(() => onClose()).catch(() => {})
	}

	return (
		<Modal isOpen={isOpen} onClose={onClose} title={title} size='2xl'>
			<form
				onSubmit={form.handleSubmit(onSubmit)}
				noValidate
				className='space-y-4'
			>
				{/* Блок 1: ФИО и Тип */}
				<div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
					<FormField
						label='Фамилия'
						required
						error={form.formState.errors.lastName?.message}
					>
						<input
							type='text'
							{...form.register('lastName')}
							className={formInputClass(!!form.formState.errors.lastName)}
							placeholder='Иванов'
						/>
					</FormField>

					<FormField
						label='Имя'
						required
						error={form.formState.errors.firstName?.message}
					>
						<input
							type='text'
							{...form.register('firstName')}
							className={formInputClass(!!form.formState.errors.firstName)}
							placeholder='Иван'
						/>
					</FormField>

					<FormField
						label='Отчество'
						required
						error={form.formState.errors.middleName?.message}
					>
						<input
							type='text'
							{...form.register('middleName')}
							className={formInputClass(!!form.formState.errors.middleName)}
							placeholder='Иванович'
						/>
					</FormField>
				</div>

				<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
					<FormField
						label='Тип инвестора'
						required
						error={form.formState.errors.type?.message}
					>
						<Controller
							name='type'
							control={form.control}
							render={({ field }) => (
								<Select
									options={INVESTOR_TYPE_OPTIONS}
									value={field.value}
									onChange={field.onChange}
									isError={!!form.formState.errors.type?.message}
									placeholder='Физ. лицо'
									isClearable={false}
									className='py-2 md:py-0'
									isSearchable={false}
									useNative={isMobile}
								/>
							)}
						/>
					</FormField>

					<FormField
						label='Контактное лицо'
						error={form.formState.errors.contactPerson?.message}
					>
						<input
							type='text'
							{...form.register('contactPerson')}
							className={formInputClass(!!form.formState.errors.contactPerson)}
							placeholder='Петр Петров'
						/>
					</FormField>
				</div>

				{/* Блок 2: Контакты и Дата рождения */}
				<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
					<FormField
						label='Телефон'
						required
						error={form.formState.errors.phone?.message}
					>
						<input
							type='tel'
							value={phoneValue}
							onChange={(e) => {
								const formatted = formatPhoneInput(e.target.value)
								form.setValue('phone', formatted, {
									shouldDirty: true,
									shouldValidate: true,
								})
							}}
							className={formInputClass(!!form.formState.errors.phone)}
							placeholder='+7 (999) 123-45-67'
							maxLength={18}
						/>
					</FormField>

					<FormField label='Email' error={form.formState.errors.email?.message}>
						<input
							type='email'
							{...form.register('email')}
							className={formInputClass(!!form.formState.errors.email)}
							placeholder='investor@example.com'
						/>
					</FormField>
				</div>

				{/* Блок 3: Паспортные данные */}
				<div className='pt-2 border-t border-edge'>
					<h3 className='text-sm font-semibold text-muted tracking-wider mb-3'>
						Паспортные данные
					</h3>
					<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
						<FormField
							label='Дата рождения'
							error={form.formState.errors.birthDate?.message}
						>
							<Controller
								control={form.control}
								name='birthDate'
								render={({ field }) => (
									<DateInput
										className='w-full'
										inputClassName={cn(
											formInputClass(!!form.formState.errors.birthDate),
											'py-1.5 md:py-2',
										)}
										value={field.value || ''}
										onChange={field.onChange}
										onBlur={field.onBlur}
										name={field.name}
									/>
								)}
							/>
						</FormField>

						<FormField
							label='Адрес регистрации'
							required
							error={form.formState.errors.address?.message}
						>
							<input
								type='text'
								{...form.register('address')}
								className={formInputClass(!!form.formState.errors.address)}
								placeholder='г. Москва, ул. Примерная, д. 1'
							/>
						</FormField>

						<FormField
							label='Серия и номер паспорта'
							required
							error={form.formState.errors.passportData?.message}
						>
							<input
								type='text'
								value={passportDataValue}
								onChange={(e) => {
									const formatted = formatPassportInput(e.target.value)
									form.setValue('passportData', formatted, {
										shouldDirty: true,
										shouldValidate: true,
									})
								}}
								className={formInputClass(!!form.formState.errors.passportData)}
								placeholder='4510 123456'
								maxLength={11}
							/>
						</FormField>

						<FormField
							label='Код подразделения'
							required
							error={form.formState.errors.passportCode?.message}
						>
							<input
								type='text'
								value={passportCodeValue}
								onChange={(e) => {
									const formatted = formatDepartmentCodeInput(e.target.value)
									form.setValue('passportCode', formatted, {
										shouldDirty: true,
										shouldValidate: true,
									})
								}}
								className={formInputClass(!!form.formState.errors.passportCode)}
								placeholder='123-456'
								maxLength={7}
							/>
						</FormField>

						<FormField
							label='Дата выдачи'
							required
							error={form.formState.errors.passportIssueDate?.message}
							className='sm:col-span-1'
						>
							<Controller
								control={form.control}
								name='passportIssueDate'
								render={({ field }) => (
									<DateInput
										className='w-full'
										inputClassName={cn(
											formInputClass(!!form.formState.errors.passportIssueDate),
											'py-1.5 md:py-2',
										)}
										value={field.value || ''}
										onChange={field.onChange}
										onBlur={field.onBlur}
										name={field.name}
									/>
								)}
							/>
						</FormField>

						<FormField
							label='Кем выдан'
							required
							error={form.formState.errors.passportIssuer?.message}
							className='sm:col-span-1'
						>
							<input
								type='text'
								{...form.register('passportIssuer')}
								className={formInputClass(
									!!form.formState.errors.passportIssuer,
								)}
								placeholder='УФМС России по г. Москве'
							/>
						</FormField>
					</div>
				</div>

				{/* Блок 4: Дополнительно */}
				<FormField
					className='pt-2 border-t border-edge/50'
					label='Банковские реквизиты'
					error={form.formState.errors.bankDetails?.message}
				>
					<textarea
						{...form.register('bankDetails')}
						rows={3}
						className={cn(
							formInputClass(!!form.formState.errors.bankDetails),
							'resize-none',
						)}
						placeholder='Банк, номер счета, БИК и т.д.'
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
							'resize-none font-mono text-base md:text-sm',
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
								: 'Создать инвестора'}
					</Button>
				</div>
			</form>
		</Modal>
	)
}
