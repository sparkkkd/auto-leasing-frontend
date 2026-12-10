export type ExpenseType = 'CAR' | 'RENT' | 'OTHER'

export interface ExpenseCar {
	id: string
	make: string
	model: string
	year: number
	vin: string | null
	licensePlate: string | null
	color: string | null
	status: string
}

export interface ExpenseAuthor {
	id: string
	name: string
	role: string
}

export interface ExpenseListItem {
	id: string
	type: ExpenseType
	amount: string | number
	comments: string | null
	notes: string[]
	createdAt: string
	updatedAt: string
	car: ExpenseCar | null
	author: ExpenseAuthor
}

export type ExpenseDetails = ExpenseListItem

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
