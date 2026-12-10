import { z } from 'zod'

const baseUserSchema = z.object({
	email: z.email('Некорректный email'),
	name: z.string().min(1, 'Имя обязательно').max(100, 'Максимум 100 символов'),
	role: z.enum(['ADMIN', 'MANAGER', 'VIEWER'], {
		error: () => ({ message: 'Выберите роль' }),
	}),
})

export const createUserSchema = baseUserSchema.extend({
	password: z.string().min(6, 'Пароль должен быть минимум 6 символов'),
})

export const updateUserSchema = baseUserSchema.extend({
	password: z
		.string()
		.min(6, 'Пароль должен быть минимум 6 символов')
		.optional()
		.or(z.literal('')),
})

export type CreateUserFormValues = z.infer<typeof createUserSchema>
export type UpdateUserFormValues = z.infer<typeof updateUserSchema>
