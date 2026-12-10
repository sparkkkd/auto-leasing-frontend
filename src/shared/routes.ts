export const routes = {
	login: '/login',

	dashboard: '/dashboard',

	clients: {
		list: '/clients',
		details: (id: string) => `/clients/${id}`,
	},

	investors: {
		list: '/investors',
		details: (id: string) => `/investors/${id}`,
	},

	cars: {
		list: '/cars',
		details: (id: string) => `/cars/${id}`,
	},

	deals: {
		list: '/deals',
		details: (id: string) => `/deals/${id}`,
	},

	payments: {
		list: '/payments',
		details: (id: string) => `/payments/${id}`,
	},

	documents: {
		list: '/documents',
		details: (id: string) => `/documents/${id}`,
	},

	auditLogs: {
		list: '/audit-logs',
		details: (id: string) => `/audit-logs/${id}`,
	},

	expenses: {
		list: '/expenses',
		details: (id: string) => `/expenses/${id}`,
	},

	overdue: '/overdue',

	employees: '/employees',
} as const
