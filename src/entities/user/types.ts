export type UserRole = 'ADMIN' | 'MANAGER' | 'VIEWER'

export interface User {
	id: string
	email: string
	name: string
	role: UserRole
	isActive: boolean
	createdAt: string
	updatedAt: string
}

export type CreateUserInput = {
	email: string
	password: string
	name: string
	role: UserRole
}

export type UpdateUserInput = {
	email?: string
	password?: string
	name?: string
	role?: UserRole
}

export interface AuthResponse {
	user: User
	accessToken: string
}

export interface LoginRequest {
	email: string
	password: string
}

export type UserFormValues = {
	email: string
	password: string
	name: string
	role: UserRole
}

export interface UserQueryParams {
	page?: number
	limit?: number
	search?: string
}
