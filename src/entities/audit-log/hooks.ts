import { keepPreviousData, useQuery } from '@tanstack/react-query'

import {
	getAuditLogByIdApi,
	getAuditLogsApi,
	resolveEntityNamesApi,
} from './api'

import { queryKeys } from '@/shared/lib/queryKeys'
import type { AuditLogQueryParams } from './types'

export const useAuditLogs = (params?: AuditLogQueryParams) => {
	return useQuery({
		queryKey: queryKeys.auditLogs.list(params),
		queryFn: () => getAuditLogsApi(params).then((res) => res.data),
		placeholderData: keepPreviousData,
		refetchInterval: 30 * 1000,
		refetchIntervalInBackground: false,
	})
}

export const useAuditLogById = (id: string) => {
	return useQuery({
		queryKey: queryKeys.auditLogs.detail(id),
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
