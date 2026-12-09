import type { Meta } from '@/shared/types'
import type { ExpenseType } from './types'

export const EXPENSE_TYPE_MAP: Record<ExpenseType, Meta> = {
	CAR: { label: 'Машина', variant: 'info' },
	RENT: { label: 'Аренда', variant: 'info' },
	OTHER: { label: 'Другое', variant: 'default' },
}

/** Select options */
export const EXPENSE_TYPE_OPTIONS = Object.entries(EXPENSE_TYPE_MAP).map(
	([value, meta]) => ({ value: value as ExpenseType, label: meta.label }),
)
