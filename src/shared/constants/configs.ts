import type { PaymentStatus } from '@/entities/client'
import type { InsuranceExpiryStatus } from '@/entities/document'
import type { PaymentDirection } from '@/entities/payment'
import type {
	Meta,
	OverdueStatusConfigMeta,
	OverdueVariant,
	PaymentStatusVariant,
} from '@/shared/types'

export const OVERDUE_STATUS_CONFIG: Record<
	OverdueVariant,
	OverdueStatusConfigMeta
> = {
	overdue: {
		label: 'Просрочено',
		variant: 'danger',
		desc: (days: number) => `Просрочка: ${Math.abs(days)} дн.`,
		priority: 1,
	},
	critical: {
		label: 'Критично',
		variant: 'warning',
		desc: () => 'Оплата сегодня/завтра',
		priority: 2,
	},
	warning: {
		label: 'Внимание',
		variant: 'default',
		desc: (days: number) => `Оплата через ${days} дн.`,
		priority: 3,
	},
}

export const SCHEDULE_STATUS_CONFIG: Record<
	PaymentStatus,
	{ label: string; variant: PaymentStatusVariant }
> = {
	paid: { label: 'Оплачено', variant: 'success' },
	pending: { label: 'Ожидается', variant: 'default' },
	overdue: { label: 'Просрочено', variant: 'danger' },
}

export const DIRECTION_MAP: Record<PaymentDirection, Meta> = {
	CLIENT_TO_COMPANY: { label: 'От клиента', variant: 'success' },
	COMPANY_TO_INVESTOR: { label: 'Инвестору', variant: 'info' },
}

export const INSURANCE_STATUS_CONFIG: Record<InsuranceExpiryStatus, Meta> = {
	expired: { label: 'Истекла', variant: 'danger' },
	critical: { label: 'Критично', variant: 'danger' },
	expiring: { label: 'Истекает', variant: 'warning' },
}
