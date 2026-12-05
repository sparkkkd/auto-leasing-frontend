import { keepPreviousData, useQuery } from '@tanstack/react-query'

import {
	getAuditLogByIdApi,
	getAuditLogsApi,
	resolveEntityNamesApi,
} from './api'
import { auditLogQueryKeys } from './lib/queryKeys'

import type { AuditAction, EntityType } from './types'

export const useAuditLogs = (params?: {
	page?: number
	limit?: number
	userId?: string
	entityType?: EntityType
	action?: AuditAction
	dateFrom?: string
	dateTo?: string
}) => {
	return useQuery({
		queryKey: auditLogQueryKeys.list(params),
		queryFn: () => getAuditLogsApi(params).then((res) => res.data),
		placeholderData: keepPreviousData,
	})
}

export const useAuditLogById = (id: string) => {
	return useQuery({
		queryKey: auditLogQueryKeys.details(id),
		queryFn: () => getAuditLogByIdApi(id).then((res) => res.data),
		enabled: !!id,
	})
}

export const useEntityNamesByIds = (idsByField: Record<string, string[]>) => {
	return useQuery({
		queryKey: ['entity-names', idsByField],
		queryFn: () => resolveEntityNamesApi(idsByField).then((res) => res.data),
		enabled: Object.keys(idsByField).length > 0,
	})
}
