import { CAR_STATUS_VALUES } from '@/entities/car/constants'
import type { CarDetails } from '@/entities/car/types'
import {
	licensePlateSchema,
	notesSchema,
	optionalString,
	requiredString,
	vinSchema,
} from '@/shared/utils/validation/schemas'
import { z } from 'zod'

export const carFormSchema = z.object({
	make: requiredString('Укажите марку'),
	model: requiredString('Укажите модел'),
	year: z
		.number({ error: 'Должно быть числом' })
		.min(1900, { error: 'Минимальный год: 1900' })
		.max(new Date().getFullYear() + 1, { error: 'Некорректный год' }),
	vin: vinSchema,
	licensePlate: licensePlateSchema,
	color: optionalString(),
	equipment: optionalString(),
	showroom: optionalString(),
	purchasePrice: z
		.number({ error: 'Должно быть числом' })
		.min(0, { error: 'Цена не может быть отрицательной' }),
	sellingPrice: z
		.number({ error: 'Должно быть числом' })
		.min(0, { error: 'Цена не может быть отрицательной' }),
	status: z.enum(CAR_STATUS_VALUES),
	comments: optionalString(),
	notes: notesSchema,
})

export type CarFormValues = z.infer<typeof carFormSchema>

export const mapCarToFormValues = (car: CarDetails): CarFormValues => ({
	make: car.make,
	model: car.model,
	year: car.year,
	vin: car.vin ?? '',
	licensePlate: car.licensePlate ?? '',
	color: car.color ?? '',
	equipment: car.equipment ?? '',
	showroom: car.showroom ?? '',
	purchasePrice: Number(car.purchasePrice),
	sellingPrice: Number(car.sellingPrice),
	status: car.status,
	comments: car.comments ?? '',
	notes: car.notes,
})
