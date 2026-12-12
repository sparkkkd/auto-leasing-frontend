import type { BadgeVariant } from '@/components/ui'
import type { Meta } from '@/shared/types'
import type { PaymentDirection } from './types'

interface DirectionMeta {
	label: string
	shortLabel: string
	variant: BadgeVariant
}

export const PAYMENT_DIRECTION_MAP: Record<PaymentDirection, DirectionMeta> = {
	CLIENT_TO_COMPANY: {
		label: 'От клиента компании',
		shortLabel: 'Прибыль',
		variant: 'success',
	},
	COMPANY_TO_INVESTOR: {
		label: 'От компании инвестору',
		shortLabel: 'Расход',
		variant: 'warning',
	},
}

type PaymentStatus = 'paid' | 'pending' | 'overdue'

export const PAYMENTS_STATUS_MAP: Record<PaymentStatus, Meta> = {
	paid: { label: 'Оплачено', variant: 'success' },
	pending: { label: 'Ожидается', variant: 'default' },
	overdue: { label: 'Просрочено', variant: 'danger' },
}

/** Select options */
export const PAYMENT_DIRECTION_OPTIONS = Object.entries(
	PAYMENT_DIRECTION_MAP,
).map(([value, { label }]) => ({ value: value as PaymentDirection, label }))
