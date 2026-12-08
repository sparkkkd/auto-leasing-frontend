import type { BadgeVariant } from '@/components/ui'

export interface PaginatedResponse<T> {
	data: T[]
	total: number
	page: number
	limit: number
	totalPages: number
}

export interface ApiError {
	statusCode: number
	message: string | string[]
	error: string
}

export type ActionType = 'CREATE' | 'UPDATE' | 'DELETE' | 'LOGIN' | 'LOGOUT'

export type OverdueVariant = 'warning' | 'critical' | 'overdue'

export interface OverdueStatusConfigMeta {
	label: 'Внимание' | 'Критично' | 'Просрочено'
	variant: BadgeVariant
	desc: (days: number) => string
	priority: number
}

export type PaymentStatusVariant = 'success' | 'default' | 'danger'

export interface PaymentDirectionMeta {
	label: string
	variant: BadgeVariant
}
