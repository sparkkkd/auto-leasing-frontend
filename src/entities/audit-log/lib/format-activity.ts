import {
	formatCurrency,
	formatDateTime,
	formatDateValue,
	formatPhone,
	isIsoDateString,
} from '@/shared/utils'
import type {
	AuditAction,
	AuditSnapshot,
	EntityType,
	RecentActivity,
} from '../types'

const ACTION_TEXT: Record<AuditAction, string> = {
	CREATE: 'Создал',
	UPDATE: 'Изменил',
	DELETE: 'Удалил',
	LOGIN: 'Вошел в систему',
	LOGOUT: 'Вышел из системы',
}

const ENTITY_TEXT: Record<EntityType, string> = {
	CAR: 'машину',
	DEAL: 'сделку',
	CLIENT: 'клиента',
	INVESTOR: 'инвестора',
	PAYMENT: 'платеж',
	DOCUMENT: 'документ',
	EXPENSE: 'расход',
	USER: 'пользователя',
}

export const getActivityTitle = (log: RecentActivity): string => {
	if (log.action === 'CREATE' && log.entityType === 'PAYMENT') {
		return 'Добавил платеж'
	}

	if (log.action === 'LOGIN' || log.action === 'LOGOUT') {
		return ACTION_TEXT[log.action]
	}

	const action = ACTION_TEXT[log.action] ?? 'Действие'
	const entity = ENTITY_TEXT[log.entityType] ?? ''

	return entity ? `${action} ${entity}` : action
}

export const getActivitySubtitle = (log: RecentActivity): string => {
	const { summary, userName } = log

	if (!summary) {
		return userName
	}

	const details = formatEntityDetails(log.entityType, summary)

	return details ? `${details} · ${userName}` : userName
}

const formatEntityDetails = (
	entityType: EntityType,
	info: AuditSnapshot,
): string => {
	switch (entityType) {
		case 'CAR': {
			return [info.make, info.model, info.year].filter(Boolean).join(' ')
		}

		case 'DEAL':
			return info.contractNumber ?? ''

		case 'CLIENT': {
			return [info.firstName, info.lastName].filter(Boolean).join(' ')
		}

		case 'INVESTOR':
			return info.name ?? ''

		case 'PAYMENT': {
			const parts: string[] = []
			if (info.contractNumber) parts.push(info.contractNumber)
			if (info.amount) parts.push(`${info.amount} ₽`)
			return parts.join(' · ')
		}

		case 'EXPENSE': {
			const parts: string[] = []
			if (info.amount) parts.push(`${info.amount} ₽`)
			if (info.carInfo) parts.push(info.carInfo)
			if (info.expenseType) parts.push(info.expenseType)
			return parts.join(' · ')
		}

		case 'DOCUMENT':
			return info.originalName ?? ''

		case 'USER': {
			return info.name || info.email || ''
		}

		default:
			return ''
	}
}

export const formatEntitySummary = (
	entityType: EntityType,
	summary: Record<string, string> | null | undefined,
): string => {
	if (!summary || Object.keys(summary).length === 0) return 'Не указано'

	switch (entityType) {
		case 'CAR': {
			const parts = [
				summary.make,
				summary.model,
				summary.year,
				summary.licensePlate ? `(${summary.licensePlate})` : '',
			].filter(Boolean)
			return parts.join(' ') || 'Автомобиль'
		}
		case 'CLIENT': {
			const parts = [
				summary.lastName,
				summary.firstName,
				summary.middleName,
			].filter(Boolean)
			return parts.join(' ') || 'Клиент'
		}
		case 'INVESTOR':
			return summary.name || 'Инвестор'
		case 'DEAL':
			return summary.contractNumber
				? `Договор ${summary.contractNumber}`
				: 'Сделка'
		case 'PAYMENT': {
			const amount = summary.amount ? `${summary.amount} ₽` : ''
			const deal = summary.contractNumber ? `(${summary.contractNumber})` : ''
			return `Платеж ${amount} ${deal}`.trim() || 'Платеж'
		}
		case 'EXPENSE': {
			const amount = summary.amount ? `${summary.amount} ₽` : ''
			const car = summary.carInfo
				? summary.carInfo
				: summary.expenseType
					? `(${summary.expenseType})`
					: ''
			return `Расход ${amount} ${car}`.trim() || 'Расход'
		}
		case 'USER':
			return summary.name || summary.email || 'Пользователь'
		case 'DOCUMENT':
			return summary.originalName || 'Документ'
		default:
			return 'Сущность'
	}
}

const FIELD_FORMATTERS: Record<string, (value: unknown) => string> = {
	amount: (v) => formatCurrency(v as number | string | null | undefined),
	firstPayment: (v) => formatCurrency(v as number | string | null | undefined),
	clientTotalAmount: (v) =>
		formatCurrency(v as number | string | null | undefined),
	investorTotalAmount: (v) =>
		formatCurrency(v as number | string | null | undefined),
	monthlyPayment: (v) =>
		formatCurrency(v as number | string | null | undefined),
	finalCarPrice: (v) => formatCurrency(v as number | string | null | undefined),
	purchasePrice: (v) => formatCurrency(v as number | string | null | undefined),
	sellingPrice: (v) => formatCurrency(v as number | string | null | undefined),

	contractDate: formatDateValue,
	createdAt: formatDateValue,
	updatedAt: formatDateValue,
	paymentDate: formatDateValue,
	startDate: formatDateValue,
	endDate: formatDateValue,
	dueDate: formatDateValue,
	paidAt: formatDateValue,
	expiresAt: formatDateValue,

	isActive: (v) => (v === true || v === 'true' ? 'Активен' : 'Неактивен'),

	phone: (v) => formatPhone(String(v)),

	direction: (v) => {
		const directionMap: Record<string, string> = {
			CLIENT_TO_COMPANY: 'Оплата клиента',
			COMPANY_TO_INVESTOR: 'Оплата инвестору',
		}

		return directionMap[String(v)] || String(v)
	},

	status: (v) => {
		const statusMap: Record<string, string> = {
			ACTIVE: 'Активна',
			COMPLETED: 'Завершена',
			CANCELLED: 'Отменена',
			TERMINATED: 'Расторгнута',

			IN_STOCK: 'На складе',
			IN_WORK: 'В работе',
			RESERVED: 'Зарезервирована',
			SOLD: 'Продана',
			REPAIR: 'На ремонте',
			IN_PURCHASE: 'В процессе покупки',
			FOR_ISSUE: 'Готова к выдаче',
			SEIZED: 'Изъята',
		}
		return statusMap[String(v)] || String(v)
	},

	type: (v) => {
		const typeMap: Record<string, string> = {
			CLIENT_DOCUMENT: 'Документ клиента',
			INVESTOR_DOCUMENT: 'Документ инвестора',
			CONTRACT_SCAN: 'Скан договора',
			PAYMENT_RECEIPT: 'Чек платежа',
			PTS: 'ПТС',
			STS: 'СТС',
			INSURANCE: 'Страховка',
			INVESTMENT_CONTRACT: 'Договор инвестирования',
			DCP: 'Договор купли-продажи',
			OTHER: 'Другое',
		}
		return typeMap[String(v)] || String(v)
	},
}

export const formatAuditValue = (
	value: unknown,
	fieldName?: string,
): string => {
	if (value === null || value === undefined) return '—'

	if (fieldName && FIELD_FORMATTERS[fieldName]) {
		return FIELD_FORMATTERS[fieldName](value)
	}

	if (Array.isArray(value)) {
		return value.length > 0 ? value.map(String).join(', ') : 'Пусто'
	}

	if (typeof value === 'string') {
		if (isIsoDateString(value)) {
			return formatDateTime(value)
		}

		try {
			const parsed = JSON.parse(value)

			if (Array.isArray(parsed)) {
				return parsed.length > 0 ? parsed.join(', ') : 'Пусто'
			}
			if (typeof parsed === 'object' && parsed !== null) {
				return JSON.stringify(parsed, null, 2)
			}
			return String(parsed)
		} catch {
			return value || '—'
		}
	}

	return String(value)
}
