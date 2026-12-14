import { normalizePassport, normalizePhone } from '@/shared/utils'
import { z } from 'zod'

export const phoneRegex =
	/^\+?[78][\s-]?\(?[0-9]{3}\)?[\s-]?[0-9]{3}[\s-]?[0-9]{2}[\s-]?[0-9]{2}$/

export const clientFormSchema = z.object({
	firstName: z
		.string()
		.min(1, 'Имя обязательно')
		.max(100, 'Максимум 100 символов'),
	lastName: z
		.string()
		.min(1, 'Фамилия обязательна')
		.max(100, 'Максимум 100 символов'),
	middleName: z
		.string()
		.min(1, 'Фамилия обязательна')
		.max(100, 'Максимум 100 символов')
		.optional()
		.or(z.literal('')),
	phone: z
		.string()
		.min(1, 'Телефон обязателен')
		.refine(
			(val) => val.replace(/\D/g, '').length >= 11,
			'Номер телефона неполный',
		)
		.refine(
			(val) => /^\+7\d{10}$/.test(normalizePhone(val)),
			'Некорректный формат телефона',
		),
	email: z.email('Некорректный email').optional().or(z.literal('')),
	passportData: z
		.string()
		.min(1, 'Паспортные данные обязательны')
		.refine(
			(val) => val.replace(/\D/g, '').length === 10,
			'Паспорт должен содержать 10 цифр',
		)
		.refine(
			(val) => /^\d{4}\s\d{6}$/.test(normalizePassport(val)),
			'Некорректный формат паспорта',
		)
		.max(11, 'Максимум 10 символов'),
	address: z
		.string()
		.min(1, 'Адрес обязателен')
		.max(500, 'Максимум 500 символов'),
	comments: z
		.string()
		.max(2000, 'Максимум 2000 символов')
		.optional()
		.or(z.literal('')),
	notes: z.string().optional().or(z.literal('')),
})

export type ClientFormValues = z.infer<typeof clientFormSchema>
