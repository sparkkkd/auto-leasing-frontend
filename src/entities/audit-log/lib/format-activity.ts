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
