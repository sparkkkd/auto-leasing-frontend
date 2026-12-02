import { useQuery } from '@tanstack/react-query'

import { dashboardApi } from './api'
import { DASHBOARD_STALE_TIME } from './constants'
import { dashboardQueryKeys } from './lib/queryKeys'

export const useDashboardStats = () =>
	useQuery({
		queryKey: dashboardQueryKeys.stats(),
		queryFn: dashboardApi.getStats,
		staleTime: DASHBOARD_STALE_TIME.stats,
	})

export const useRecentDeals = () =>
	useQuery({
		queryKey: dashboardQueryKeys.recentDeals(),
		queryFn: dashboardApi.getRecentDeals,
		staleTime: DASHBOARD_STALE_TIME.recentDeals,
	})

export const useRecentActivity = () =>
	useQuery({
		queryKey: dashboardQueryKeys.recentActivity(),
		queryFn: dashboardApi.getRecentActivity,
		staleTime: DASHBOARD_STALE_TIME.recentActivity,
	})
