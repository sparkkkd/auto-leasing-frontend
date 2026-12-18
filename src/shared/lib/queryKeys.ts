import type { AuditLogQueryParams } from '@/entities/audit-log'
import type { CarQueryParams } from '@/entities/car'
import type { ClientsQueryParams } from '@/entities/client'
import type { DealQueryParams } from '@/entities/deal'
import type { DocumentQueryParams } from '@/entities/document'
import type { ExpensesQueryParams } from '@/entities/expense'
import type { InvestorQueryParams } from '@/entities/investor'
import type { PaymentQueryParams } from '@/entities/payment'
import type { UserQueryParams } from '@/entities/user'

export const queryKeys = {
	clients: {
		all: ['clients'] as const,
		lists: () => [...queryKeys.clients.all] as const,
		list: (params?: ClientsQueryParams) =>
			[...queryKeys.clients.lists(), params] as const,
		details: () => [...queryKeys.clients.all, 'detail'] as const,
		detail: (id: string) => [...queryKeys.clients.details(), id] as const,
		paymentSchedule: (id: string) =>
			[...queryKeys.clients.all, 'payment-schedule', id] as const,
	},
	investors: {
		all: ['investors'] as const,
		lists: () => [...queryKeys.investors.all] as const,
		list: (params?: InvestorQueryParams) =>
			[...queryKeys.investors.lists(), params] as const,
		details: () => [...queryKeys.investors.all, 'detail'] as const,
		detail: (id: string) => [...queryKeys.investors.details(), id] as const,
		paymentSchedule: (id: string) =>
			[...queryKeys.investors.all, 'payment-schedule', id] as const,
	},
	cars: {
		all: ['cars'] as const,
		lists: () => [...queryKeys.cars.all] as const,
		list: (params?: CarQueryParams) =>
			[...queryKeys.cars.lists(), params] as const,
		details: () => [...queryKeys.cars.all, 'detail'] as const,
		detail: (id: string) => [...queryKeys.cars.details(), id] as const,
	},
	deals: {
		all: ['deals'] as const,
		lists: () => [...queryKeys.deals.all] as const,
		list: (params?: DealQueryParams) =>
			[...queryKeys.deals.lists(), params] as const,
		details: () => [...queryKeys.deals.all, 'detail'] as const,
		detail: (id: string) => [...queryKeys.deals.details(), id] as const,
		activeParties: () => [...queryKeys.deals.all, 'active-parties'] as const,
		investorSchedules: (dealId: string) => [
			'deals',
			dealId,
			'investor-schedules',
		],
	},
	payments: {
		all: ['payments'] as const,
		lists: () => [...queryKeys.payments.all] as const,
		list: (params?: PaymentQueryParams) =>
			[...queryKeys.payments.lists(), params] as const,
		details: () => [...queryKeys.payments.all, 'detail'] as const,
		detail: (id: string) => [...queryKeys.payments.details(), id] as const,
	},
	expenses: {
		all: ['expenses'] as const,
		lists: () => [...queryKeys.expenses.all] as const,
		list: (params?: ExpensesQueryParams) =>
			[...queryKeys.expenses.lists(), params] as const,
		details: () => [...queryKeys.expenses.all, 'detail'] as const,
		detail: (id: string) => [...queryKeys.expenses.details(), id] as const,
	},
	documents: {
		all: ['documents'] as const,
		lists: () => [...queryKeys.documents.all] as const,
		list: (params?: DocumentQueryParams) =>
			[...queryKeys.documents.lists(), params] as const,
		details: () => [...queryKeys.documents.all, 'detail'] as const,
		detail: (id: string) => [...queryKeys.documents.details(), id] as const,
		expiringInsurance: (days?: number) =>
			[...queryKeys.documents.all, 'expiring-insurance', days] as const,
	},
	users: {
		all: ['users'] as const,
		lists: () => [...queryKeys.users.all] as const,
		list: (params?: UserQueryParams) =>
			[...queryKeys.users.lists(), params] as const,
		details: () => [...queryKeys.users.all, 'detail'] as const,
		detail: (id: string) => [...queryKeys.users.details(), id] as const,
	},
	auditLogs: {
		all: ['audit-logs'] as const,
		lists: () => [...queryKeys.auditLogs.all] as const,
		list: (params?: AuditLogQueryParams) =>
			[...queryKeys.auditLogs.lists(), params] as const,
		details: () => [...queryKeys.auditLogs.all, 'detail'] as const,
		detail: (id: string) => [...queryKeys.auditLogs.details(), id] as const,
	},
	overduePayments: {
		all: ['overdue-payments'] as const,
	},

	investorOverduePayments: {
		all: ['overdue-investor-payments'] as const,
	},
} as const
