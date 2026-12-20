import {
	keepPreviousData,
	useMutation,
	useQuery,
	useQueryClient,
} from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'

import {
	activateUserApi,
	createUserApi,
	deactivateUserApi,
	deleteUserPermanentlyApi,
	getUsersApi,
	loginApi,
	logoutApi,
	resetAllApi,
	updateUserApi,
} from './api'

import { useAuth } from '@/features/auth/useAuth'
import { routes } from '@/shared/routes'
import { cleanEmptyStrings } from '@/shared/utils'

import type {
	CreateUserFormValues,
	UpdateUserFormValues,
} from '@/entities/user/schemas'
import { queryKeys } from '@/shared/lib/queryKeys'
import type {
	CreateUserInput,
	UpdateUserInput,
	UserFormValues,
	UserQueryParams,
} from './types'

const formValuesToPayload = (
	values: CreateUserFormValues | UpdateUserFormValues,
	isEdit: boolean,
): CreateUserInput | UpdateUserInput => {
	const cleaned = cleanEmptyStrings(values, ['password'])

	if (isEdit && !cleaned.password) {
		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		const { password, ...rest } = cleaned
		return rest as UpdateUserInput
	}

	return cleaned as CreateUserInput
}

export const useLogin = () => {
	const { setAuth } = useAuth()
	const navigate = useNavigate()
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: loginApi,
		onSuccess: (response) => {
			if (response.data.isDangerAccount) {
				return
			}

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

export const useUsers = (params?: UserQueryParams) => {
	return useQuery({
		queryKey: queryKeys.users.list(params),
		queryFn: () => getUsersApi(params).then((res) => res.data),
		placeholderData: keepPreviousData,
	})
}

export const useCreateUser = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: (values: UserFormValues) => {
			const payload = formValuesToPayload(values, false) as CreateUserInput
			return createUserApi(payload).then((res) => res.data)
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })
		},
	})
}

export const useUpdateUser = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: ({
			id,
			values,
		}: {
			id: string
			values: UpdateUserFormValues
		}) => {
			const payload = formValuesToPayload(values, true) as UpdateUserInput
			return updateUserApi(id, payload).then((res) => res.data)
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })
		},
	})
}

export const useDeactivateUser = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: (id: string) => deactivateUserApi(id).then((res) => res.data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })
		},
	})
}

export const useActivateUser = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: (id: string) => activateUserApi(id).then((res) => res.data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })
		},
	})
}

export const useDeleteUserPermanently = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: (id: string) =>
			deleteUserPermanentlyApi(id).then((res) => res.data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })
		},
	})
}

export const useResetAll = () => {
	return useMutation({
		mutationFn: (dangerToken: string) => resetAllApi(dangerToken),
	})
}
