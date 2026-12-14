import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import toast from 'react-hot-toast'

import { useCreateInvestor, useUpdateInvestor } from '@/entities/investor/hooks'
import {
	investorFormSchema,
	type InvestorFormValues,
} from '@/entities/investor/schemas'
import { cn, formatPhoneInput, formInputClass } from '@/shared/utils'

import { Button, FormField, Modal } from '@/components/ui'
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
			name: '',
			type: 'INDIVIDUAL',
			contactPerson: '',
			phone: '',
			email: '',
			bankDetails: '',
			comments: '',
			notes: '',
		},
	})

	const phoneValue = useWatch({ control: form.control, name: 'phone' })

	useEffect(() => {
		if (!isOpen) return

		if (investor) {
			form.reset({
				name: investor.name,
				type: investor.type,
				contactPerson: investor.contactPerson || '',
				phone: investor.phone ? formatPhoneInput(investor.phone) : '',
				email: investor.email || '',
				bankDetails: investor.bankDetails || '',
				comments: investor.comments || '',
				notes: (investor.notes || []).join('\n'),
			})
		} else {
			form.reset({
				name: '',
				type: 'INDIVIDUAL',
				contactPerson: '',
				phone: '',
				email: '',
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
				<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
					<FormField
						label='Название / ФИО'
						required
						error={form.formState.errors.name?.message}
					>
						<input
							type='text'
							{...form.register('name')}
							className={formInputClass(!!form.formState.errors.name)}
							placeholder='Компания, банк или ФИО'
						/>
					</FormField>

					<FormField
						label='Тип инвестора'
						required
						error={form.formState.errors.type?.message}
					>
						{!isMobile ? (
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
										isClearable
										isSearchable={false}
									/>
								)}
							/>
						) : (
							<select
								{...form.register('type')}
								className={formInputClass(!!form.formState.errors.type)}
							>
								{INVESTOR_TYPE_OPTIONS.map((opt) => (
									<option key={opt.value} value={opt.value}>
										{opt.label}
									</option>
								))}
							</select>
						)}
					</FormField>
				</div>

				<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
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

					<FormField
						label='Телефон'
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
				</div>

				<FormField label='Email' error={form.formState.errors.email?.message}>
					<input
						type='email'
						{...form.register('email')}
						className={formInputClass(!!form.formState.errors.email)}
						placeholder='investor@example.com'
					/>
				</FormField>

				<FormField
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
