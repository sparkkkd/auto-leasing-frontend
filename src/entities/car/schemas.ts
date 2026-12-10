import { z } from 'zod'

export const carFormSchema = z.object({
	make: z
		.string()
		.min(1, 'Марка обязательна')
		.max(100, 'Максимум 100 символов'),
	model: z
		.string()
		.min(1, 'Модель обязательна')
		.max(100, 'Максимум 100 символов'),
	year: z
		.string()
		.min(1, 'Год обязателен')
		.refine((val) => /^\d{4}$/.test(val), 'Год должен содержать 4 цифры')
		.refine((val) => {
			const num = Number(val)
			return num >= 1900 && num <= 2100
		}, 'Год должен быть от 1900 до 2100'),
	vin: z
		.string()
		.optional()
		.or(z.literal(''))
		.refine(
			(val) => !val || /^[A-HJ-NPR-Z0-9]{17}$/i.test(val),
			'VIN должен содержать ровно 17 символов (без I, O, Q)',
		),
	licensePlate: z
		.string()
		.max(20, 'Максимум 20 символов')
		.optional()
		.or(z.literal('')),
	color: z
		.string()
		.max(50, 'Максимум 50 символов')
		.optional()
		.or(z.literal('')),
	equipment: z
		.string()
		.max(500, 'Максимум 500 символов')
		.optional()
		.or(z.literal('')),
	showroom: z
		.string()
		.max(200, 'Максимум 200 символов')
		.optional()
		.or(z.literal('')),
	comments: z
		.string()
		.max(2000, 'Максимум 2000 символов')
		.optional()
		.or(z.literal('')),
	notes: z.string().optional().or(z.literal('')),
	clientId: z.string().optional().or(z.literal('')),
	status: z
		.enum(
			[
				'IN_STOCK',
				'IN_WORK',
				'RESERVED',
				'SOLD',
				'REPAIR',
				'IN_PURCHASE',
				'FOR_ISSUE',
				'SEIZED',
			],
			{ error: () => ({ message: 'Выберите статус' }) },
		)
		.optional()
		.or(z.literal('')),
	purchasePrice: z
		.string()
		.min(1, 'Цена покупки обязательна')
		.refine(
			(val) => !isNaN(Number(val)) && Number(val) >= 0,
			'Цена должна быть >= 0',
		),
	sellingPrice: z
		.string()
		.min(1, 'Цена продажи обязательна')
		.refine(
			(val) => !isNaN(Number(val)) && Number(val) >= 0,
			'Цена должна быть >= 0',
		),
})

export type CarFormValues = z.infer<typeof carFormSchema>
