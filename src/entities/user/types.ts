export type UserRole = 'ADMIN' | 'MANAGER' | 'VIEWER'

export interface User {
	id: string
	login: string
	name: string
	role: UserRole
	isActive: boolean
	createdAt: string
	updatedAt: string
}

export type CreateUserInput = {
	login: string
	password: string
	name: string
	role: UserRole
}

export type UpdateUserInput = {
	login?: string
	password?: string
	name?: string
	role?: UserRole
}

export interface AuthResponse {
	user: User
	accessToken: string
	isDangerAccount?: boolean
	dangerToken?: string
}

export interface DangerAuthResponse {
	user?: {
		id: string
		login: string
		name: string
		role: string
	}
	accessToken?: string
	isDangerAccount?: boolean
	dangerToken?: string
}

export interface LoginRequest {
	login: string
	password: string
}

export type UserFormValues = {
	login: string
	password: string
	name: string
	role: UserRole
}

export interface UserQueryParams {
	page?: number
	limit?: number
	search?: string
}
