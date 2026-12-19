export type ExpenseType = 'CAR' | 'RENT' | 'OTHER'
export interface ExpenseListItem {
	id: string
	type: ExpenseType
	amount: string | number
	comments: string | null
	createdAt: string
	car: {
		make: string
		model: string
		year: number
		licensePlate: string | null
		vin: string | null
	} | null
	author: {
		name: string
	} | null
}

export interface ExpenseDetails {
	id: string
	type: ExpenseType
	amount: string | number
	comments: string | null
	notes: string[]
	createdAt: string
	updatedAt: string

	car: {
		id: string
		make: string
		model: string
		year: number
		licensePlate: string | null
		vin: string | null
		color: string | null
	} | null

	author: {
		name: string
	}
}

export type CreateExpenseInput = {
	type: 'CAR' | 'RENT' | 'OTHER'
	amount: number
	comments?: string
	notes?: string[]
	carId?: string
}

export type UpdateExpenseInput = Partial<CreateExpenseInput>

export interface ExpensesQueryParams {
	page?: number
	limit?: number
	carId?: string
	type?: ExpenseType
}
