import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { z } from 'zod'

import { Card } from '@/components/ui'
import { useLogin } from '@/entities/user'
import { getApiErrorMessage } from '@/shared/api/api-error'
import { cn } from '@/shared/utils'

const loginSchema = z.object({
	email: z.string().email('Введите корректный email'),
	password: z.string().min(6, 'Минимум 6 символов'),
})

type LoginFormData = z.infer<typeof loginSchema>

export const LoginPage = () => {
	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<LoginFormData>({
		resolver: zodResolver(loginSchema),
	})

	const loginMutation = useLogin()

	const onSubmit = (data: LoginFormData) => {
		toast.promise(
			loginMutation.mutateAsync(data),
			{
				loading: 'Входим в систему...',
				success: 'Добро пожаловать!',
				error: (err) => getApiErrorMessage(err) || 'Ошибка входа',
			},
			{ position: 'top-center' },
		)
	}

	return (
		<div className='min-h-screen flex items-center justify-center'>
			<Card className={cn('w-full max-w-[350px]', 'lg:max-w-md')}>
				<h1
					className={cn(
						'mb-4 text-2xl font-bold text-center leading-none',
						'lg:mb-6',
					)}
				>
					Вход в систему
				</h1>

				<form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
					<div>
						<label className='mb-1 block text-sm font-medium'>Email</label>
						<input
							{...register('email')}
							className={cn(
								'w-full p-2 rounded border border-edge focus:border-muted/50 outline-none',
								errors.email && 'border-red',
							)}
							placeholder='admin@example.com'
						/>
						{errors.email && (
							<p className='mt-1 text-red font-medium text-sm'>
								{errors.email.message}
							</p>
						)}
					</div>

					<div>
						<label className='mb-1 block text-sm font-medium'>Пароль</label>
						<input
							{...register('password')}
							type='password'
							className={cn(
								'w-full p-2 rounded border border-edge focus:border-muted/50 outline-none',
								errors.password && 'border-red',
							)}
							placeholder='admin123'
						/>
						{errors.password && (
							<p className='mt-1 text-red font-medium text-sm '>
								{errors.password.message}
							</p>
						)}
					</div>

					<button
						type='submit'
						disabled={isSubmitting}
						className='w-full py-2 font-semibold rounded hover:opacity-90 disabled:opacity-50 transition cursor-pointer text-white bg-accent'
					>
						{isSubmitting ? 'Вход...' : 'Войти'}
					</button>
				</form>
			</Card>
		</div>
	)
}
