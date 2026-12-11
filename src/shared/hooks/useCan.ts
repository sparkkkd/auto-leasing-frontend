import { useAuth } from '@/features/auth/useAuth'

import type { UserRole } from '@/entities/user/types'

export const useCan = () => {
	const { user } = useAuth()

	const can = (allowedRoles: UserRole[]): boolean => {
		if (!user) return false
		return allowedRoles.includes(user.role)
	}

	return { can, user }
}
