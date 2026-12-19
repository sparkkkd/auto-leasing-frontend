import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import toast from 'react-hot-toast'

import { useCreateClient, useUpdateClient } from '@/entities/client/hooks'
import {
	clientFormSchema,
	type ClientFormValues,
} from '@/entities/client/schemas'
import { getApiErrorMessage } from '@/shared/api/api-error'
import {
	cn,
	formatPassportInput,
	formatPhoneInput,
	formInputClass,
} from '@/shared/utils'

import { Button, FormField, Modal } from '@/components/ui'
import type { ClientDetails } from '@/entities/client/types'

interface ClientFormModalProps {
	isOpen: boolean
	onClose: () => void
	client?: ClientDetails | null
}

export const ClientFormModal = ({
	isOpen,
	onClose,
	client,
}: ClientFormModalProps) => {
	const isEdit = !!client
	const title = isEdit ? 'Редактировать клиента' : 'Новый клиент'

	const createMutation = useCreateClient()
	const updateMutation = useUpdateClient()

	const form = useForm<ClientFormValues>({
		resolver: zodResolver(clientFormSchema),
		defaultValues: {
			firstName: '',
			lastName: '',
			middleName: '',
			phone: '',
			email: '',
			passportData: '',
			address: '',
			comments: '',
			notes: '',
		},
	})

	const phoneValue = useWatch({ control: form.control, name: 'phone' })
	const passportDataValue = useWatch({
		control: form.control,
		name: 'passportData',
	})

	useEffect(() => {
		if (!isOpen) return

		if (client) {
			form.reset({
				firstName: client.firstName,
				lastName: client.lastName,
				middleName: client.middleName || '',
				phone: formatPhoneInput(client.phone),
				email: client.email || '',
				passportData: formatPassportInput(client.passportData || ''),
				address: client.address || '',
				comments: client.comments || '',
				notes: (client.notes || []).join('\n'),
			})
		} else {
			form.reset({
				firstName: '',
				lastName: '',
				middleName: '',
				phone: '',
				email: '',
				passportData: '',
				address: '',
				comments: '',
				notes: '',
			})
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isOpen, client])

	const isSubmitting = createMutation.isPending || updateMutation.isPending

	const onSubmit = async (values: ClientFormValues) => {
		const promise =
			isEdit && client
				? updateMutation.mutateAsync({ id: client.id, values })
				: createMutation.mutateAsync(values)

		toast.promise(
			promise,
			{
				loading: 'Сохранение...',
				success: isEdit ? 'Клиент обновлён' : 'Клиент создан',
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
				className='space-y-4'
				noValidate
			>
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
							placeholder='Магомедов'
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
							placeholder='Магомед'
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
							placeholder='Магомедович'
						/>
					</FormField>
				</div>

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
							placeholder='example@mail.com'
						/>
					</FormField>
				</div>

				<div className='space-y-4'>
					<FormField
						label='Паспортные данные'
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
						label='Адрес'
						required
						error={form.formState.errors.address?.message}
					>
						<input
							type='text'
							{...form.register('address')}
							className={formInputClass(!!form.formState.errors.address)}
							placeholder='г. Махачкала, ул. Ленина, д. 1'
						/>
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
						placeholder='Дополнительная информация о клиенте'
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
						placeholder='Заметка 1&#10;Заметка 2&#10;Заметка 3'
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
								: 'Создать клиента'}
					</Button>
				</div>
			</form>
		</Modal>
	)
}
