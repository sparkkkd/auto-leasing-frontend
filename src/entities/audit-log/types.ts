import type { User } from '@/entities/user/types'

export type AuditAction =
	| 'CREATE'
	| 'UPDATE'
	| 'DELETE'
	| 'LOGIN'
	| 'LOGOUT'
	| 'ACTIVATE'
	| 'DEACTIVATE'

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

export interface AuditLogListItem {
	id: string
	action: AuditAction
	entityType: EntityType
	entityId: string
	summary: AuditSnapshot | null
	entityDisplayName: string
	user: Pick<User, 'id' | 'name' | 'role'> | null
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
	entityDisplayName: string
	previousState: AuditSnapshot | null
	user: Omit<User, 'createdAt' | 'updatedAt'> | null
	ipAddress: string | null
	userAgent: string | null
	createdAt: string
}

export interface RecentActivity {
	id: string
	action: AuditAction
	entityType: EntityType
	entityId: string
	summary: AuditSnapshot | null
	entityDisplayName: string
	user: {
		id: string
		name: string
		login: string
		role: string
	} | null
	createdAt: string
}

export interface AuditLogChanges {
	created?: Record<string, unknown>
	updated?: Record<string, { old: unknown; new: unknown }>
	deleted?: Record<string, unknown>
	login?: { userId: string; login: string }
	logout?: { userId: string; login: string }
	activation?: { isActive: boolean }
}

export type InvestorChange = {
	investorId: string
	investorName: string
	type: 'updated' | 'added' | 'removed'
	changes?: Record<string, { old: string | number; new: string | number }>
	data?: Record<string, string | number>
}

export interface ChangeField {
	name: string
	before: unknown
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
