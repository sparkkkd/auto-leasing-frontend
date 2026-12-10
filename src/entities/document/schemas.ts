import { z } from 'zod'

export const documentFormSchema = z
	.object({
		type: z.enum(
			[
				'CLIENT_DOCUMENT',
				'INVESTOR_DOCUMENT',
				'CONTRACT_SCAN',
				'PAYMENT_RECEIPT',
				'PTS',
				'STS',
				'INSURANCE',
				'INVESTMENT_CONTRACT',
				'DCP',
				'OTHER',
			],
			{
				error: () => ({ message: 'Выберите тип документа' }),
			},
		),
		clientId: z.string().optional().or(z.literal('')),
		investorId: z.string().optional().or(z.literal('')),
		dealId: z.string().optional().or(z.literal('')),
		paymentId: z.string().optional().or(z.literal('')),
		carId: z.string().optional().or(z.literal('')),
		expiresAt: z.string().optional().or(z.literal('')),
		comments: z
			.string()
			.max(2000, 'Максимум 2000 символов')
			.optional()
			.or(z.literal('')),
		notes: z.string().optional().or(z.literal('')),
	})
	.superRefine((data, ctx) => {
		const hasRelation =
			data.clientId ||
			data.investorId ||
			data.dealId ||
			data.paymentId ||
			data.carId
		if (!hasRelation) {
			ctx.addIssue({
				code: 'custom',
				message: 'Документ должен быть привязан хотя бы к одной сущности',
				path: ['carId'],
			})
		}
	})

export type DocumentFormValues = z.infer<typeof documentFormSchema>
