import api from '@/shared/api/axios'

import type { RecentActivity } from '@/entities/audit-log'
import type { DashboardStats, RecentDeal } from './types'

export const dashboardApi = {
	getStats: () =>
		api.get<DashboardStats>('/dashboard/stats').then((r) => r.data),

	getRecentDeals: () =>
		api.get<RecentDeal[]>('/dashboard/recent-deals').then((r) => r.data),

	getRecentActivity: () =>
		api.get<RecentActivity[]>('/dashboard/recent-activity').then((r) => r.data),
}
