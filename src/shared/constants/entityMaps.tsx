import {
	CarsIcon,
	ClientsIcon,
	DealsIcon,
	InvestorsIcon,
	KeyIcon,
	PaymentsIcon,
	PlusIcon,
} from '@/shared/icons'

import type { BadgeVariant } from '@/components/ui'
import type { AuditAction, EntityType } from '@/entities/audit-log'
import type { DocumentType } from '@/entities/document'

export const ENTITY_ICON_MAP: Record<EntityType, React.ReactNode> = {
	CAR: <CarsIcon />,
	CLIENT: <ClientsIcon />,
	INVESTOR: <InvestorsIcon />,
	DEAL: <DealsIcon />,
	PAYMENT: <PaymentsIcon />,
	EXPENSE: <PaymentsIcon />,
	DOCUMENT: <PlusIcon />,
	USER: <KeyIcon />,
}

export const ENTITY_TYPE_MAP: Record<EntityType, string> = {
	USER: 'Пользователь',
	CLIENT: 'Клиент',
	INVESTOR: 'Инвестор',
	CAR: 'Автомобиль',
	DEAL: 'Сделка',
	PAYMENT: 'Платеж',
	DOCUMENT: 'Документ',
	EXPENSE: 'Расход',
}

export const ENTITY_MAP: Record<EntityType, string> = {
	CLIENT: 'Клиента',
	INVESTOR: 'Инвестора',
	DEAL: 'Сделки',
	CAR: 'Машины',
	PAYMENT: 'Платежа',
	EXPENSE: 'Расхода',
	DOCUMENT: 'Документа',
	USER: 'Пользователя',
}

export const ACTION_COLOR_MAP: Record<AuditAction, string> = {
	CREATE: 'bg-green-bg text-green',
	UPDATE: 'bg-blue-bg text-[#375F83]',
	DELETE: 'bg-red-bg text-red',
	LOGIN: 'bg-wash text-muted dark:text-[#fff]/50',
	LOGOUT: 'bg-wash text-muted dark:text-[#fff]/50',
}

const ACTION_TITLES: Record<AuditAction, string> = {
	CREATE: 'Создание',
	UPDATE: 'Обновление',
	DELETE: 'Удаление',
	LOGIN: 'Вход в систему',
	LOGOUT: 'Выход из системы',
}

export const getActionTitle = (
	action: AuditAction,
	entityType: EntityType,
	changes?: {
		updated?: Record<string, unknown>
		created?: Record<string, unknown>
		deleted?: Record<string, unknown>
	} | null,
	onlyAction?: boolean,
): string => {
	const actionText = ACTION_TITLES[action] || 'Действие'
	const entityText = ENTITY_TYPE_MAP[entityType] || 'сущности'

	if (action === 'LOGIN' || action === 'LOGOUT') {
		return actionText
	}

	if (action === 'UPDATE' && entityType === 'USER' && changes?.updated) {
		const changedKeys = Object.keys(changes.updated)

		if (changedKeys.length === 1 && changedKeys[0] === 'isActive') {
			const isActiveValue = changes.updated.isActive

			if (isActiveValue === false) {
				return onlyAction ? 'Деактивация' : `Деактивация: ${entityText}`
			}
			if (isActiveValue === true) {
				return onlyAction ? 'Активация' : `Активация: ${entityText}`
			}
		}
	}

	if (onlyAction) return actionText

	return `${actionText}: ${entityText}`
}

export const DOCUMENT_TYPE_MAP: Record<
	DocumentType,
	{ label: string; variant: BadgeVariant }
> = {
	CLIENT_DOCUMENT: { label: 'Документ клиента', variant: 'default' },
	INVESTOR_DOCUMENT: { label: 'Документ инвестора', variant: 'default' },
	CONTRACT_SCAN: { label: 'Скан договора', variant: 'info' },
	PAYMENT_RECEIPT: { label: 'Квитанция', variant: 'success' },
	PTS: { label: 'ПТС', variant: 'info' },
	STS: { label: 'СТС', variant: 'info' },
	INSURANCE: { label: 'Страховка', variant: 'info' },
	INVESTMENT_CONTRACT: { label: 'Инвест. договор', variant: 'info' },
	DCP: { label: 'ДКП', variant: 'info' },
	OTHER: { label: 'Другое', variant: 'default' },
}
