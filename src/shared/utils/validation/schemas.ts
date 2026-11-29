import { z } from 'zod'

export const requiredString = (message = 'Обязательное поле') =>
	z.string().trim().min(1, { message })

export const optionalString = () =>
	z
		.string()
		.trim()
		.nullable()
		.or(z.literal(''))
		.transform((val) => val || null)

export const positiveNumber = (
	message = 'Значение должно быть положительным',
) => z.coerce.number({ error: 'Должно быть числом' }).min(0, { error: message })

export const requiredPositiveNumber = (message = 'Обязательное поле') =>
	z.coerce.number({ error: 'Должно быть числом' }).min(1, { error: message })

export const priceSchema = positiveNumber('Цена не может быть отрицательной')

export const emailSchema = z.email({ error: 'Некорректный формат email' })

export const requiredEmailSchema = z
	.email({ error: 'Некорректный формат email' })
	.min(1, { error: 'Укажите email' })

export const phoneSchema = requiredString('Укажите телефон')
	.regex(/^[0-9+()\s-]{10,20}$/, { error: 'Некорректный формат телефона' })
	.transform((val) => {
		const digits = val.replace(/\D/g, '')
		if (digits.length === 11 && digits.startsWith('8')) {
			return `+7${digits.slice(1)}`
		}
		if (digits.length === 11 && digits.startsWith('7')) {
			return `+7${digits.slice(1)}`
		}
		return val
	})

export const vinSchema = z
	.string()
	.trim()
	.nullable()
	.or(z.literal(''))
	.refine((val) => !val || /^[A-HJ-NPR-Z0-9]{17}$/i.test(val), {
		error: 'VIN должен содержать ровно 17 символов (без I, O, Q)',
	})
	.transform((val) => val || null)

export const licensePlateSchema = z
	.string()
	.trim()
	.nullable()
	.or(z.literal(''))
	.refine((val) => !val || val.length <= 20, { error: 'Номер слишком длинный' })
	.refine((val) => !val || /^[A-ZА-Я0-9\s-]+$/i.test(val), {
		error: 'Номер может содержать только буквы, цифры, пробелы и дефисы',
	})
	.transform((val) => (val ? val.toUpperCase() : null))

export const dateString = (message = 'Выберите дату') =>
	requiredString(message).refine(
		(val) => !Number.isNaN(new Date(val).getTime()),
		{ message: 'Некорректная дата' },
	)

export const notesSchema = z.array(z.string().trim())

export const fileSchema = (options?: {
	maxSizeMB?: number
	allowedTypes?: string[]
}) => {
	const {
		maxSizeMB = 10,
		allowedTypes = ['application/pdf', 'image/jpeg', 'image/png'],
	} = options || {}

	return z
		.custom<File>((val) => val instanceof File, { message: 'Выберите файл' })
		.refine((file) => file.size <= maxSizeMB * 1024 * 1024, {
			message: `Размер файла не должен превышать ${maxSizeMB} МБ`,
		})
		.refine((file) => allowedTypes.includes(file.type), {
			message: `Неподдерживаемый формат. Разрешены: ${allowedTypes.join(', ')}`,
		})
}
