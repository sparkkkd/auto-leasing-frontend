import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { z } from 'zod'

import { useLogin, useResetAll } from '@/entities/user'
import { getApiErrorMessage } from '@/shared/api/api-error'
import { cn } from '@/shared/utils'

import { Card, Spinner } from '@/components/ui'
import { useAuth } from '@/features/auth/useAuth'
import { DangerResetModal } from '@/features/login/DangerResetModal'
import { routes } from '@/shared/routes'
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const loginSchema = z.object({
	login: z
		.string()
		.min(5, 'Логин должен содержать минимум 5 символов')
		.max(20, 'Логин не может быть длиннее 20 символов')
		.regex(/^[a-zA-Z0-9_-]+$/, 'Только латинские буквы, цифры, _ и -')
		.transform((val) => val.replace(/\s+/g, '')),
	password: z.string().min(6, 'Минимум 6 символов'),
})

type LoginFormData = z.infer<typeof loginSchema>

export const LoginPage = () => {
	const { isAuthenticated } = useAuth()
	const navigate = useNavigate()
	const location = useLocation()

	const from = location.state?.from || routes.dashboard

	const [showDangerModal, setShowDangerModal] = useState(false)
	const [pendingDangerToken, setPendingDangerToken] = useState<string | null>(
		null,
	)

	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
		reset: resetForm,
	} = useForm<LoginFormData>({
		resolver: zodResolver(loginSchema),
	})

	const loginMutation = useLogin()
	const resetAllMutation = useResetAll()

	useEffect(() => {
		if (isAuthenticated) {
			navigate(from, { replace: true })
		}
	}, [isAuthenticated, navigate, from])

	const onSubmit = async (data: LoginFormData) => {
		if (loginMutation.isPending) return

		try {
			const response = await loginMutation.mutateAsync(data)

			if (response.data.isDangerAccount && response.data.dangerToken) {
				setPendingDangerToken(response.data.dangerToken)
				setShowDangerModal(true)
				return
			}

			toast.success('Добро пожаловать!')
		} catch (err) {
			toast.error(getApiErrorMessage(err) || 'Ошибка входа')
		}
	}

	const handleConfirmReset = async () => {
		if (!pendingDangerToken || resetAllMutation.isPending) return

		try {
			await resetAllMutation.mutateAsync(pendingDangerToken)
			toast.success('Система полностью очищена. Используйте admin / admin123')
			setShowDangerModal(false)
			setPendingDangerToken(null)
			resetForm()
		} catch (err) {
			toast.error(getApiErrorMessage(err) || 'Ошибка при очистке системы')
		}
	}

	const handleCloseModal = () => {
		setShowDangerModal(false)
		setPendingDangerToken(null)
		resetForm()
	}

	if (isAuthenticated) {
		return (
			<div className='h-screen w-screen flex items-center justify-center'>
				<Spinner size='lg' />
			</div>
		)
	}

	return (
		<div className='min-h-dvh w-full flex flex-col items-center justify-center overflow-y-hidden'>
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
						<label className='mb-1 block text-sm font-medium'>Логин</label>
						<input
							{...register('login')}
							className={cn(
								'w-full p-2 rounded border border-edge focus:border-muted/50 outline-none',
								errors.login && 'border-red',
							)}
							placeholder='Введите логин'
							autoComplete='username'
						/>
						{errors.login && (
							<p className='mt-1 text-red font-medium text-sm'>
								{errors.login.message}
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
							placeholder='••••••'
							autoComplete='current-password'
						/>
						{errors.password && (
							<p className='mt-1 text-red font-medium text-sm '>
								{errors.password.message}
							</p>
						)}
					</div>

					<button
						type='submit'
						disabled={isSubmitting || loginMutation.isPending}
						className='w-full py-2 font-semibold rounded hover:opacity-90 disabled:opacity-50 transition cursor-pointer text-white dark:text-[#fff] bg-accent'
					>
						{isSubmitting ? 'Вход...' : 'Войти'}
					</button>
				</form>
			</Card>

			<DangerResetModal
				isOpen={showDangerModal}
				onClose={handleCloseModal}
				onConfirm={handleConfirmReset}
				isPending={resetAllMutation.isPending}
			/>
		</div>
	)
}
