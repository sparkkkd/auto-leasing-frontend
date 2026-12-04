import api from '@/shared/api/axios'

import type { AuditLogDetails, AuditLogListItem, RecentActivity } from './types'

import type { PaginatedResponse } from '@/shared/types'

export const getAuditLogsApi = (params?: {
	page?: number
	limit?: number
	userId?: string
	entityType?: string
	action?: string
	dateFrom?: string
	dateTo?: string
}) => api.get<PaginatedResponse<AuditLogListItem>>('/audit-logs', { params })

export const getAuditLogByIdApi = (id: string) =>
	api.get<AuditLogDetails>(`/audit-logs/${id}`)

export const getRecentAuditLogApi = () =>
	api.get<RecentActivity[]>('/audit-logs/recent')

export const resolveEntityNamesApi = (idsByField: Record<string, string[]>) =>
	api.post<Record<string, Record<string, string>>>(
		'/audit-logs/resolve-entities',
		{ idsByField },
	)
