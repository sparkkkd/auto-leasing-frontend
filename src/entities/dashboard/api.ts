import type { RecentActivity } from '@/entities/audit-log'
import api from '@/shared/api/axios'
import type { DashboardRecentDeal, DashboardStats } from './types'

export const dashboardApi = {
	getStats: () =>
		api.get<DashboardStats>('/dashboard/stats').then((r) => r.data),

	getRecentDeals: () =>
		api
			.get<DashboardRecentDeal[]>('/dashboard/recent-deals')
			.then((r) => r.data),

	getRecentActivity: () =>
		api.get<RecentActivity[]>('/dashboard/recent-activity').then((r) => r.data),
}
