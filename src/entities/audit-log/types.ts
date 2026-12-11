import type { User } from '@/entities/user/types'

export type AuditAction = 'CREATE' | 'UPDATE' | 'DELETE' | 'LOGIN' | 'LOGOUT'

export type EntityType =
	| 'USER'
	| 'CLIENT'
	| 'INVESTOR'
	| 'CAR'
	| 'DEAL'
	| 'PAYMENT'
	| 'DOCUMENT'
	| 'EXPENSE'

export type AuditSnapshot = Record<string, string>

export interface AuditLogChanges {
	created?: Record<string, unknown>
	updated?: Record<string, unknown>
	deleted?: Record<string, unknown>
}

export interface AuditLogListItem {
	id: string
	action: AuditAction
	entityType: EntityType
	entityId: string
	summary: AuditSnapshot | null
	user: Pick<User, 'name' | 'role'>
	createdAt: string
	changes?: {
		updated?: Record<string, unknown>
		created?: Record<string, unknown>
		deleted?: Record<string, unknown>
	} | null
}

export interface AuditLogDetails {
	id: string
	action: AuditAction
	entityType: EntityType
	entityId: string
	changes: AuditLogChanges
	summary: AuditSnapshot | null
	previousState: AuditSnapshot | null
	user: Omit<User, 'createdAt' | 'updatedAt'>
	ipAddress: string | null
	userAgent: string | null
	createdAt: string
}

export interface RecentActivity {
	id: string
	action: AuditAction
	entityType: EntityType
	summary: AuditSnapshot | null
	userName: string
	createdAt: string
}

export interface ChangeField {
	name: string
	before: string
	after: unknown
}

export interface AuditLogFilterState {
	userId?: string
	entityType?: EntityType
	action?: AuditAction
	dateFrom?: string
	dateTo?: string
}

export interface AuditLogQueryParams extends AuditLogFilterState {
	page?: number
	limit?: number
}
