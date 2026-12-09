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
import type { ActionType } from '@/shared/types'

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
	PAYMENT: 'Платёж',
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
	LOGIN: 'bg-wash text-muted',
	LOGOUT: 'bg-wash text-muted',
}

export const getActionTitle = (
	action: ActionType,
	entityType: EntityType,
	entityTitle?: string,
): string => {
	const actions: Record<string, string> = {
		CREATE: 'Создание',
		UPDATE: 'Обновление',
		DELETE: 'Удаление',
		LOGIN: 'Вход в систему',
		LOGOUT: 'Выход из системы',
	}

	const actionText = actions[action] || 'Действие'

	if (entityTitle && entityTitle !== 'Не указано') {
		return `${actionText}: ${entityTitle}`
	}

	if ((entityType === 'USER' && action === 'LOGIN') || action === 'LOGOUT') {
		return `${actionText}`
	}

	return `${actionText}: ${ENTITY_MAP[entityType]}`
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
