import { useAuth } from '@/features/auth/useAuth'
import { routes } from '@/shared/routes'
import { Navigate, Outlet } from 'react-router-dom'

import type { UserRole } from '@/entities/user/types'
interface RoleGuardProps {
	allowedRoles: UserRole[]
}

export const RoleGuard = ({ allowedRoles }: RoleGuardProps) => {
	const { user, isAuthenticated } = useAuth()

	if (!isAuthenticated || !user) {
		return <Navigate to={routes.login} replace />
	}

	if (!allowedRoles.includes(user.role)) {
		return <Navigate to={routes.dashboard} replace />
	}

	return <Outlet />
}
