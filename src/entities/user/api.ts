import type {
	AuthResponse,
	CreateUserInput,
	LoginRequest,
	UpdateUserInput,
	User,
	UserQueryParams,
} from '@/entities/user/types'
import api from '@/shared/api/axios'
import type { PaginatedResponse } from '@/shared/types'

export const loginApi = (data: LoginRequest) =>
	api.post<AuthResponse>('/auth/login', data)

export const logoutApi = () => api.post('/auth/logout')

export const refreshApi = () =>
	api.post<{ accessToken: string; user: User }>('/auth/refresh')

export const getMeApi = () => api.get<User>('/auth/me')

export const getUsersApi = (params?: UserQueryParams) => {
	return api.get<PaginatedResponse<User>>('/users', { params })
}
export const createUserApi = (data: CreateUserInput) =>
	api.post<User>('/users', data)

export const updateUserApi = (id: string, data: UpdateUserInput) =>
	api.patch<User>(`/users/${id}`, data)

export const deactivateUserApi = (id: string) => api.delete(`/users/${id}`)

export const activateUserApi = (id: string) =>
	api.patch<User>(`/users/${id}/activate`)

export const deleteUserPermanentlyApi = (id: string) =>
	api.delete(`/users/${id}/permanent`)

export const resetAllApi = (dangerToken: string) =>
	api.post('/auth/reset-all', { dangerToken })
