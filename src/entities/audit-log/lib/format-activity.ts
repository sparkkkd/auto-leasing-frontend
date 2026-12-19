import {
	formatCurrency,
	formatDateTime,
	formatDateValue,
	formatPhone,
	isIsoDateString,
} from '@/shared/utils'

import type { AuditAction, EntityType, RecentActivity } from '../types'

const ACTION_TEXT: Record<AuditAction, string> = {
	CREATE: 'Создал',
	UPDATE: 'Изменил',
	DELETE: 'Удалил',
	LOGIN: 'Вошел в систему',
	LOGOUT: 'Вышел из системы',
	ACTIVATE: 'Активировал',
	DEACTIVATE: 'Деактивировал',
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

	if (log.action === 'ACTIVATE' || log.action === 'DEACTIVATE') {
		return ACTION_TEXT[log.action]
	}

	const action = ACTION_TEXT[log.action] ?? 'Действие'
	const entity = ENTITY_TEXT[log.entityType] ?? ''

	return entity ? `${action} ${entity}` : action
}

export const getActivitySubtitle = (log: RecentActivity): string => {
	const userName = log.user?.name || 'Пользователь удален'

	const entityDetails = log.entityDisplayName

	return entityDetails ? `${entityDetails} · ${userName}` : userName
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
	birthDate: formatDateValue,
	passportIssueDate: formatDateValue,
	investorFirstPaymentDate: formatDateValue,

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
			DRAFT: 'Черновик',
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
			// Документы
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

			// Расходы
			CAR: 'Автомобиль',
			RENT: 'Аренда',

			// Инвесторы
			INDIVIDUAL: 'Физ. лицо',
			LEGAL: 'Юр. лицо',
		}
		return typeMap[String(v)] || String(v)
	},

	role: (v) => {
		const roleMap: Record<string, string> = {
			ADMIN: 'Администратор',
			MANAGER: 'Менеджер',
			VIEWER: 'Наблюдатель',
		}
		return roleMap[String(v)] || String(v)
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

export const FIELD_LABELS: Record<string, string> = {
	// Сделки
	contractNumber: 'Номер договора',
	startDate: 'Дата начала',
	endDate: 'Дата окончания',
	term: 'Срок (мес.)',
	firstPayment: 'Первый взнос',
	monthlyPayment: 'Ежемесячный платеж',
	finalCarPrice: 'Итоговая цена авто',
	clientTotalAmount: 'Сумма клиента',
	status: 'Статус',
	comments: 'Комментарии',
	notes: 'Заметки',
	investors: 'Инвесторы',
	clientId: 'Клиент',
	carId: 'Автомобиль',
	contractScanId: 'Скан договора (клиент)',
	investorContractScanId: 'Скан договора (инвестор)',

	// Клиенты/Инвесторы
	firstName: 'Имя',
	lastName: 'Фамилия',
	middleName: 'Отчество',
	phone: 'Телефон',
	email: 'Email',
	passportData: 'Серия и номер паспорта',
	passportIssuer: 'Кем выдан',
	passportIssueDate: 'Дата выдачи',
	passportCode: 'Код подразделения',
	birthDate: 'Дата рождения',
	address: 'Адрес',
	contactPerson: 'Контактное лицо',
	bankDetails: 'Банковские реквизиты',

	// Автомобили
	make: 'Марка',
	model: 'Модель',
	year: 'Год',
	color: 'Цвет',
	vin: 'VIN',
	licensePlate: 'Гос. номер',
	equipment: 'Комплектация',
	purchasePrice: 'Цена покупки',
	sellingPrice: 'Цена продажи',
	showroom: 'Автосалон',

	// Платежи
	amount: 'Сумма',
	paymentDate: 'Дата платежа',
	direction: 'Направление',
	dealId: 'Сделка',
	investorId: 'Инвестор',

	// Документы
	originalName: 'Имя файла',
	type: 'Тип',
	expiresAt: 'Действителен до',

	// Расходы
	expenseType: 'Тип расхода',

	// Пользователи
	login: 'Логин',
	name: 'Имя',
	role: 'Роль',
	isActive: 'Статус',
	password: 'Пароль',
}

export const getFieldLabel = (fieldName: string): string => {
	return FIELD_LABELS[fieldName] || fieldName
}
