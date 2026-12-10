import { z } from 'zod'

export const expenseFormSchema = z
	.object({
		type: z.enum(['CAR', 'RENT', 'OTHER'], {
			error: () => ({ message: 'Выберите тип расхода' }),
		}),
		amount: z
			.string()
			.min(1, 'Сумма обязательна')
			.refine(
				(val) => !isNaN(Number(val)) && Number(val) > 0,
				'Сумма должна быть > 0',
			),
		carId: z.string().optional().or(z.literal('')),
		comments: z
			.string()
			.max(2000, 'Максимум 2000 символов')
			.optional()
			.or(z.literal('')),
		notes: z.string().optional().or(z.literal('')),
	})
	.superRefine((data, ctx) => {
		if (data.type === 'CAR' && (!data.carId || data.carId === '')) {
			ctx.addIssue({
				code: 'custom',
				message: 'Для расхода по машине необходимо выбрать машину',
				path: ['carId'],
			})
		}
	})

export type ExpenseFormValues = z.infer<typeof expenseFormSchema>
