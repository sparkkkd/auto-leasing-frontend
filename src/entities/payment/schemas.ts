import { z } from 'zod'

export const paymentFormSchema = z.object({
	direction: z.enum(['CLIENT_TO_COMPANY', 'COMPANY_TO_INVESTOR'], {
		error: () => ({ message: 'Выберите направление платежа' }),
	}),
	amount: z
		.string()
		.min(1, 'Сумма обязательна')
		.refine(
			(val) => !isNaN(Number(val)) && Number(val) > 0,
			'Сумма должна быть > 0',
		),
	paymentDate: z
		.string()
		.min(1, 'Дата платежа обязательна')
		.refine((val) => !isNaN(Date.parse(val)), 'Некорректная дата'),
	dealId: z.string().min(1, 'Выберите сделку'),
	investorId: z.string().optional(),
	comments: z
		.string()
		.max(2000, 'Максимум 2000 символов')
		.optional()
		.or(z.literal('')),
	notes: z.string().optional().or(z.literal('')),
})

export type PaymentFormValues = z.infer<typeof paymentFormSchema>
