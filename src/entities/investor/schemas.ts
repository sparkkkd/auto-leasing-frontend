import { normalizePhone } from '@/shared/utils'
import { z } from 'zod'

export const investorFormSchema = z.object({
	name: z
		.string()
		.min(1, 'Название инвестора обязательно')
		.max(200, 'Максимум 200 символов'),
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
	email: z.string().email('Некорректный email').optional().or(z.literal('')),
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
