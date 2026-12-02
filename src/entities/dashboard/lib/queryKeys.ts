export const dashboardQueryKeys = {
	all: ['dashboard'] as const,
	stats: () => [...dashboardQueryKeys.all, 'stats'] as const,
	recentDeals: () => [...dashboardQueryKeys.all, 'recent-deals'] as const,
	recentActivity: () => [...dashboardQueryKeys.all, 'recent-activity'] as const,
}
