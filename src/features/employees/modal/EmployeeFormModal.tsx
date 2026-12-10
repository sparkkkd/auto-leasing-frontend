import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { useCreateUser, useUpdateUser } from '@/entities/user/hooks'
import {
	createUserSchema,
	updateUserSchema,
	type CreateUserFormValues,
	type UpdateUserFormValues,
} from '@/entities/user/schemas'
import { formInputClass } from '@/shared/utils'

import { Button, FormField, Modal } from '@/components/ui'
import { USER_ROLE_OPTIONS } from '@/entities/user'
import type { User } from '@/entities/user/types'
import { getApiErrorMessage } from '@/shared/api/api-error'

interface EmployeeFormModalProps {
	isOpen: boolean
	onClose: () => void
	user?: User | null
}

export const EmployeeFormModal = ({
	isOpen,
	onClose,
	user,
}: EmployeeFormModalProps) => {
	const isEdit = !!user
	const title = isEdit ? 'Редактировать сотрудника' : 'Новый сотрудник'

	const createMutation = useCreateUser()
	const updateMutation = useUpdateUser()

	// Используем union тип для resolver, Zod разберётся
	const form = useForm<CreateUserFormValues | UpdateUserFormValues>({
		resolver: zodResolver(isEdit ? updateUserSchema : createUserSchema),
		defaultValues: {
			email: '',
			password: '',
			name: '',
			role: 'MANAGER',
		},
	})

	useEffect(() => {
		if (!isOpen) return

		if (user) {
			form.reset({
				email: user.email,
				password: '', // При редактировании пароль пустой по умолчанию
				name: user.name,
				role: user.role,
			})
		} else {
			form.reset({
				email: '',
				password: '',
				name: '',
				role: 'MANAGER',
			})
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isOpen, user])

	const isSubmitting = createMutation.isPending || updateMutation.isPending

	const onSubmit = async (
		values: CreateUserFormValues | UpdateUserFormValues,
	) => {
		const promise =
			isEdit && user
				? updateMutation.mutateAsync({
						id: user.id,
						values: values as UpdateUserFormValues,
					})
				: createMutation.mutateAsync(values as CreateUserFormValues)

		toast.promise(
			promise,
			{
				loading: 'Сохранение...',
				success: isEdit ? 'Сотрудник обновлён' : 'Сотрудник создан',
				error: (err) => getApiErrorMessage(err) || 'Ошибка сохранения',
			},
			{ position: 'top-center' },
		)

		promise.then(() => onClose()).catch(() => {})
	}

	return (
		<Modal isOpen={isOpen} onClose={onClose} title={title} size='lg'>
			<form
				onSubmit={form.handleSubmit(onSubmit)}
				noValidate
				className='space-y-4'
			>
				<FormField
					label='Email'
					required
					error={form.formState.errors.email?.message}
				>
					<input
						type='email'
						{...form.register('email')}
						className={formInputClass(!!form.formState.errors.email)}
						placeholder='user@example.com'
					/>
				</FormField>

				<FormField
					label='Имя'
					required
					error={form.formState.errors.name?.message}
				>
					<input
						type='text'
						{...form.register('name')}
						className={formInputClass(!!form.formState.errors.name)}
						placeholder='Иван Иванов'
					/>
				</FormField>

				<FormField
					label={
						isEdit
							? 'Новый пароль (оставьте пустым, чтобы не менять)'
							: 'Пароль'
					}
					required={!isEdit}
					error={form.formState.errors.password?.message}
				>
					<input
						type='password'
						{...form.register('password')}
						className={formInputClass(!!form.formState.errors.password)}
						placeholder='Минимум 6 символов'
						minLength={6}
					/>
				</FormField>

				<FormField
					label='Роль'
					required
					error={form.formState.errors.role?.message}
				>
					<select
						{...form.register('role')}
						className={formInputClass(!!form.formState.errors.role)}
					>
						{USER_ROLE_OPTIONS.map(({ label, value }) => (
							<option key={value} value={value}>
								{label}
							</option>
						))}
					</select>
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
								: 'Создать сотрудника'}
					</Button>
				</div>
			</form>
		</Modal>
	)
}
