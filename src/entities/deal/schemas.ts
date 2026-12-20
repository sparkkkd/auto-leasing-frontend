import { z } from 'zod'

export const dealFormSchema = z
	.object({
		contractNumber: z
			.string()
			.min(1, 'Номер договора обязателен')
			.max(50, 'Максимум 50 символов'),
		startDate: z
			.string()
			.min(1, 'Дата начала обязательна')
			.refine((val) => !isNaN(Date.parse(val)), 'Некорректная дата'),
		endDate: z
			.string()
			.min(1, 'Дата окончания обязательна')
			.refine((val) => !isNaN(Date.parse(val)), 'Некорректная дата'),
		term: z
			.string()
			.min(1, 'Укажите даты начала и окончания сделки')
			.refine(
				(val) => Number.isInteger(Number(val)) && Number(val) >= 1,
				'Срок должен быть целым числом >= 1',
			),
		firstPayment: z
			.string()
			.min(1, 'Первый взнос обязателен')
			.refine(
				(val) => !isNaN(Number(val)) && Number(val) >= 0,
				'Должно быть >= 0',
			),
		monthlyPayment: z
			.string()
			.min(1, 'Ежемесячный платеж обязателен')
			.refine(
				(val) => !isNaN(Number(val)) && Number(val) >= 0,
				'Должно быть >= 0',
			),
		finalCarPrice: z
			.string()
			.min(1, 'Итоговая цена машины обязательна')
			.refine(
				(val) => !isNaN(Number(val)) && Number(val) >= 0,
				'Должно быть >= 0',
			),
		clientTotalAmount: z
			.string()
			.min(1, 'Итоговая сумма клиента обязательна')
			.refine(
				(val) => !isNaN(Number(val)) && Number(val) >= 0,
				'Должно быть >= 0',
			),
		status: z
			.enum(['DRAFT', 'ACTIVE', 'COMPLETED', 'CANCELLED', 'TERMINATED'], {
				error: () => ({ message: 'Выберите статус' }),
			})
			.optional()
			.or(z.literal('')),
		clientId: z.string().min(1, 'Выберите клиента'),
		carId: z.string().min(1, 'Выберите машину'),

		investors: z
			.array(
				z.object({
					investorId: z.string().min(1, 'Выберите инвестора'),
					investorTotalAmount: z
						.string()
						.min(1, 'Сумма обязательна')
						.refine(
							(val) => !isNaN(Number(val)) && Number(val) >= 0,
							'Должно быть >= 0',
						),
					investorFirstPaymentDate: z
						.string()
						.optional()
						.or(z.literal(''))
						.refine(
							(val) => !val || !isNaN(Date.parse(val)),
							'Некорректная дата',
						),
					investorMarkupPercent: z
						.string()
						.min(1, 'Процент обязателен')
						.refine(
							(val) =>
								!isNaN(Number(val)) && Number(val) >= 0 && Number(val) <= 100,
							'Процент должен быть от 0 до 100',
						),
					investorMarkup: z
						.string()
						.min(1, 'Наценка обязательна')
						.refine(
							(val) => !isNaN(Number(val)) && Number(val) >= 0,
							'Должно быть >= 0',
						),
					investorTotalReturn: z
						.string()
						.min(1, 'Итоговая сумма обязательна')
						.refine(
							(val) => !isNaN(Number(val)) && Number(val) >= 0,
							'Должно быть >= 0',
						),
					investorMonthlyPayment: z
						.string()
						.min(1, 'Ежемесячный платеж обязателен')
						.refine(
							(val) => !isNaN(Number(val)) && Number(val) >= 0,
							'Должно быть >= 0',
						),
				}),
			)
			.min(1, 'Добавьте хотя бы одного инвестора'),

		contractScanId: z.string().optional().or(z.literal('')),
		investorContractScanId: z.string().optional().or(z.literal('')),
		comments: z
			.string()
			.max(2000, 'Максимум 2000 символов')
			.optional()
			.or(z.literal('')),
		notes: z.string().optional().or(z.literal('')),
	})
	.superRefine((data, ctx) => {
		if (data.startDate && data.endDate) {
			const start = new Date(data.startDate)
			const end = new Date(data.endDate)
			if (end <= start) {
				ctx.addIssue({
					code: 'custom',
					message: 'Дата окончания должна быть позже даты начала',
					path: ['endDate'],
				})
			}
		}
	})

export type DealFormValues = z.infer<typeof dealFormSchema>
