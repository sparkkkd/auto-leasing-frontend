import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import type { User } from '@/entities/user/types'

interface AuthState {
	user: User | null
	accessToken: string | null
	isAuthenticated: boolean

	setAuth: (user: User, accessToken: string) => void
	setAccessToken: (accessToken: string) => void
	setUser: (user: User) => void
	logout: () => void
}

export const useAuthStore = create<AuthState>()(
	persist(
		(set) => ({
			user: null,
			accessToken: null,
			isAuthenticated: false,

			setAuth: (user, accessToken) =>
				set({ user, accessToken, isAuthenticated: true }),

			setAccessToken: (accessToken) => set({ accessToken }),

			setUser: (user) => set({ user }),

			logout: () =>
				set({ user: null, accessToken: null, isAuthenticated: false }),
		}),
		{
			name: 'auth-storage',
			partialize: (state) => ({
				accessToken: state.accessToken,
				user: state.user,
				isAuthenticated: state.isAuthenticated,
			}),
		},
	),
)
