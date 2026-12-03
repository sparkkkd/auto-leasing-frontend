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
	PAYMENT: 'платёж',
	DOCUMENT: 'документ',
	EXPENSE: 'расход',
	USER: 'пользователя',
}

export const getActivityTitle = (log: RecentActivity): string => {
	if (log.action === 'CREATE' && log.entityType === 'PAYMENT') {
		return 'Добавил платёж'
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
	summary: AuditSnapshot | null,
): string => {
	if (!summary || Object.keys(summary).length === 0) {
		return 'Не указано'
	}

	switch (entityType) {
		case 'CAR': {
			return [summary.make, summary.model, summary.year]
				.filter(Boolean)
				.join(' ')
		}

		case 'DEAL':
			return summary.contractNumber || 'Не указано'

		case 'CLIENT': {
			return [summary.lastName, summary.firstName].filter(Boolean).join(' ')
		}

		case 'INVESTOR':
			return summary.name || 'Не указано'

		case 'PAYMENT': {
			const parts: string[] = []
			if (summary.contractNumber) parts.push(summary.contractNumber)
			if (summary.amount) parts.push(`${summary.amount} ₽`)
			return parts.length > 0 ? parts.join(' · ') : 'Не указано'
		}

		case 'EXPENSE': {
			const parts: string[] = []
			if (summary.amount) parts.push(`${summary.amount} ₽`)
			if (summary.carInfo) parts.push(summary.carInfo)
			if (summary.expenseType) parts.push(summary.expenseType)
			return parts.length > 0 ? parts.join(' · ') : 'Не указано'
		}

		case 'DOCUMENT':
			return summary.originalName || 'Не указано'

		case 'USER':
			return summary.name || summary.email || 'Не указано'

		default:
			return 'Не указано'
	}
}

export const formatAuditValue = (value: unknown): string => {
	if (value === null || value === undefined) return '—'

	if (Array.isArray(value)) {
		return value.length > 0 ? value.map(String).join(', ') : 'Пусто'
	}

	if (typeof value === 'string') {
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
