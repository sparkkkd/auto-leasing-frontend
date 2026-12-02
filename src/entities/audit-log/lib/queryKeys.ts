export const auditLogQueryKeys = {
	all: ['audit-logs'] as const,
	list: (params?: {
		page?: number
		limit?: number
		userId?: string
		entityType?: string
		action?: string
		dateFrom?: string
		dateTo?: string
	}) => [...auditLogQueryKeys.all, 'list', params] as const,
	details: (id: string) => [...auditLogQueryKeys.all, 'details', id] as const,
	recent: () => [...auditLogQueryKeys.all, 'recent'] as const,
}
