import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'

import {
	createUserApi,
	deactivateUserApi,
	deleteUserPermanentlyApi,
	getUsersApi,
	loginApi,
	logoutApi,
	updateUserApi,
} from './api'

import { useAuth } from '@/features/auth/useAuth'
import { routes } from '@/shared/routes'

import type { User } from './types'

export const useLogin = () => {
	const { setAuth } = useAuth()
	const navigate = useNavigate()
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: loginApi,
		onSuccess: (response) => {
			const { user, accessToken } = response.data
			setAuth(user, accessToken)
			queryClient.clear()
			navigate(routes.dashboard)
		},
	})
}

export const useLogout = () => {
	const queryClient = useQueryClient()
	const navigate = useNavigate()
	const { logout } = useAuth()

	return useMutation({
		mutationFn: logoutApi,
		onSuccess: () => {
			logout()
			queryClient.clear()
			navigate(routes.login)
		},
		onError: () => {
			logout()
			queryClient.clear()
			navigate(routes.login)
		},
	})
}

export const useUsers = (params?: { page?: number; limit?: number }) => {
	return useQuery({
		queryKey: ['users', params],
		queryFn: () => getUsersApi(params).then((res) => res.data),
	})
}

export const useCreateUser = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: createUserApi,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['users'] })
		},
	})
}

export const useUpdateUser = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ id, data }: { id: string; data: Partial<User> }) =>
			updateUserApi(id, data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['users'] })
		},
	})
}

export const useDeactivateUser = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: deactivateUserApi,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['users'] })
		},
	})
}

export const useDeleteUserPermanently = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: deleteUserPermanentlyApi,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['users'] })
		},
	})
}
