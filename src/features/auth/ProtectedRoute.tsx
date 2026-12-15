import { useEffect, useState } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'

import { refreshApi } from '@/entities/user/api'
import { useAuth } from '@/features/auth/useAuth'
import { routes } from '@/shared/routes'

import { Spinner } from '@/components/ui'

export const ProtectedRoute = () => {
	const location = useLocation()

	const { isAuthenticated, setAuth, logout } = useAuth()

	const [isCheckingAuth, setIsCheckingAuth] = useState(!isAuthenticated)

	useEffect(() => {
		if (isAuthenticated) {
			return
		}

		const restoreSession = async () => {
			try {
				const { data } = await refreshApi()
				setAuth(data.user, data.accessToken)
			} catch {
				logout()
			} finally {
				setIsCheckingAuth(false)
			}
		}

		restoreSession()
	}, [isAuthenticated, setAuth, logout])

	if (isCheckingAuth) {
		return (
			<div className='min-h-screen flex items-center justify-center'>
				<Spinner size='lg' />
			</div>
		)
	}

	if (!isAuthenticated) {
		return (
			<Navigate to={routes.login} state={{ from: location.pathname }} replace />
		)
	}

	return <Outlet />
}
