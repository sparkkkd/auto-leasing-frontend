import type { DealStatus } from '@/entities/deal'
import type { DocumentInfo } from '@/entities/document/types'

type CarStatus =
	| 'IN_STOCK'
	| 'IN_WORK'
	| 'RESERVED'
	| 'SOLD'
	| 'REPAIR'
	| 'IN_PURCHASE'
	| 'FOR_ISSUE'
	| 'SEIZED'

export interface CarClient {
	id: string
	firstName: string
	lastName: string
	middleName: string | null
}

export interface CarExpense {
	id: string
	amount: string
	comments: string | null
	createdAt: string
	author: {
		name: string
	} | null
}

export interface CarListItem {
	id: string
	make: string
	model: string
	year: number
	color: string | null
	licensePlate: string | null
	vin: string | null
	sellingPrice: string | number
	status: CarStatus
	client: CarClient | null
}

export interface CarDealDetails {
	id: string
	contractNumber: string
	status: DealStatus
	startDate: string
	endDate: string
	monthlyPayment: string | number
	clientTotalAmount: string | number
}

export interface CarDetails extends CarListItem {
	showroom: string | null
	comments: string | null
	equipment: string | null
	notes: string[]
	purchasePrice: string | number
	clientId: string | null
	createdAt: string
	updatedAt: string
	deals: CarDealDetails[]
	expenses: CarExpense[]
	documents: DocumentInfo[]
}

export type CreateCarInput = {
	make: string
	model: string
	year: number
	purchasePrice: number
	sellingPrice: number
	notes?: string[]
	vin?: string | null
	licensePlate?: string
	color?: string
	equipment?: string
	showroom?: string
	comments?: string
	clientId?: string
	status?: CarStatus
}

export type UpdateCarInput = Partial<CreateCarInput>

export interface CarQueryParams {
	page?: number
	limit?: number
	search?: string
	status?: CarStatus
}
