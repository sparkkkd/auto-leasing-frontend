import { useAuth } from '@/features/auth/useAuth'
import { Navigate, Outlet } from 'react-router-dom'

import type { UserRole } from '@/entities/user/types'

interface RoleGuardProps {
	allowedRoles: UserRole[]
}

export const RoleGuard = ({ allowedRoles }: RoleGuardProps) => {
	const { user } = useAuth()

	if (!user || !allowedRoles.includes(user.role)) {
		return <Navigate to='/dashboard' replace />
	}

	return <Outlet />
}
