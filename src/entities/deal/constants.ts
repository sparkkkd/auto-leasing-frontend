import type { BadgeVariant } from '@/components/ui'
import type { PaymentStatus } from '@/entities/client'
import type {
	DealStatus,
	OverdueStatusConfigMeta,
	OverdueVariant,
	PaymentStatusVariant,
} from './types'

interface StatusMeta {
	label: string
	variant: BadgeVariant
}

export const DEAL_STATUS_MAP: Record<DealStatus, StatusMeta> = {
	DRAFT: { label: 'Черновик', variant: 'default' },
	ACTIVE: { label: 'Активна', variant: 'success' },
	COMPLETED: { label: 'Завершена', variant: 'info' },
	CANCELLED: { label: 'Отменена', variant: 'danger' },
	TERMINATED: { label: 'Расторгнута', variant: 'warning' },
}

/** Select options */
export const DEAL_STATUS_OPTIONS = Object.entries(DEAL_STATUS_MAP).map(
	([value, { label }]) => ({ value: value as DealStatus, label }),
)

export const OVERDUE_STATUS_CONFIG: Record<
	OverdueVariant,
	OverdueStatusConfigMeta
> = {
	overdue: {
		label: 'Просрочено',
		variant: 'danger',
		desc: (days: number) => `Просрочка: ${Math.abs(days)} дн.`,
	},
	critical: {
		label: 'Критично',
		variant: 'warning',
		desc: () => 'Оплата сегодня/завтра',
	},
	warning: {
		label: 'Внимание',
		variant: 'default',
		desc: (days: number) => `Оплата через ${days} дн.`,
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
