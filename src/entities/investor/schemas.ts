// src/entities/investor/schemas.ts
import { normalizePassport, normalizePhone } from '@/shared/utils'
import { z } from 'zod'

export const investorFormSchema = z.object({
	lastName: z
		.string()
		.min(1, 'Фамилия обязательна')
		.max(100, 'Максимум 100 символов'),
	firstName: z
		.string()
		.min(1, 'Имя обязательно')
		.max(100, 'Максимум 100 символов'),
	middleName: z
		.string()
		.min(1, 'Отчество обязательно')
		.max(100, 'Максимум 100 символов'),

	type: z.enum(['INDIVIDUAL', 'COMPANY', 'BANK'], {
		error: () => ({ message: 'Выберите тип инвестора' }),
	}),
	contactPerson: z
		.string()
		.max(100, 'Максимум 100 символов')
		.optional()
		.or(z.literal('')),
	phone: z
		.string()
		.optional()
		.or(z.literal(''))
		.refine(
			(val) => !val || val.replace(/\D/g, '').length >= 11,
			'Номер телефона неполный',
		)
		.refine(
			(val) => !val || /^\+7\d{10}$/.test(normalizePhone(val)),
			'Некорректный формат телефона',
		),
	email: z.email('Некорректный email').optional().or(z.literal('')),

	birthDate: z.string().min(1, 'Дата рождения обязательна'),

	address: z
		.string()
		.min(1, 'Адрес регистрации обязателен')
		.max(500, 'Максимум 500 символов'),

	passportData: z
		.string()
		.min(1, 'Серия и номер паспорта обязательны')
		.refine(
			(val) => val.replace(/\D/g, '').length === 10,
			'Паспорт должен содержать 10 цифр',
		)
		.refine(
			(val) => /^\d{4}\s\d{6}$/.test(normalizePassport(val)),
			'Некорректный формат паспорта',
		),

	passportIssuer: z
		.string()
		.min(1, 'Укажите, кем выдан паспорт')
		.max(255, 'Максимум 255 символов'),

	passportIssueDate: z.string().min(1, 'Дата выдачи обязательна'),

	passportCode: z
		.string()
		.min(1, 'Код подразделения обязателен')
		.refine(
			(val) => /^\d{3}-\d{3}$/.test(val),
			'Некорректный формат (должен быть вида 123-456)',
		),

	bankDetails: z
		.string()
		.max(1000, 'Максимум 1000 символов')
		.optional()
		.or(z.literal('')),
	comments: z
		.string()
		.max(2000, 'Максимум 2000 символов')
		.optional()
		.or(z.literal('')),
	notes: z.string().optional().or(z.literal('')),
})

export type InvestorFormValues = z.infer<typeof investorFormSchema>
